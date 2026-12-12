"""Offline tests: queue logic and publish flow with fakes. Nothing touches Meta.
Run: python3 -m unittest instagram/test_ig.py -v   (from reels/_batch)"""
import datetime as dt
import json
import sys
import tempfile
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
import ig  # noqa: E402

T0 = dt.datetime(2026, 11, 20, 18, 0).astimezone()


class FakePublisher:
    def __init__(self, fails=0, retriable=True):
        self.calls, self.fails, self.retriable = [], fails, retriable

    def __call__(self, item):
        self.calls.append(item["id"])
        if len(self.calls) <= self.fails:
            raise ig.GraphError("boom", retriable=self.retriable)
        return f"media-{item['id']}"


class QueueTests(unittest.TestCase):
    def setUp(self):
        self.d = tempfile.TemporaryDirectory()
        self.q = ig.Queue(Path(self.d.name) / "queue.json")
        mp4 = Path(self.d.name) / "r.mp4"
        mp4.write_bytes(b"x")
        cap = Path(self.d.name) / "c.txt"
        cap.write_text("hi")
        self.add = lambda at: self.q.add(mp4, cap, at)
        self.quiet = lambda *a: None

    def tearDown(self):
        self.d.cleanup()

    def status(self, i):
        return {x["id"]: x for x in self.q.load()}[i]

    def test_not_due_is_skipped(self):
        it = self.add(T0)
        pub = FakePublisher()
        ig.tick(self.q, pub, now=T0 - dt.timedelta(minutes=1), say=self.quiet)
        self.assertEqual(pub.calls, [])
        self.assertEqual(self.status(it["id"])["status"], "pending")

    def test_due_is_published_once(self):
        it = self.add(T0)
        pub = FakePublisher()
        ig.tick(self.q, pub, now=T0 + dt.timedelta(minutes=2), say=self.quiet)
        ig.tick(self.q, pub, now=T0 + dt.timedelta(minutes=7), say=self.quiet)
        self.assertEqual(pub.calls, [it["id"]])
        s = self.status(it["id"])
        self.assertEqual((s["status"], s["media_id"], s["attempts"]), ("done", f"media-{it['id']}", 1))

    def test_order_by_time(self):
        late, early = self.add(T0), self.add(T0 - dt.timedelta(minutes=30))
        pub = FakePublisher()
        ig.tick(self.q, pub, now=T0 + dt.timedelta(minutes=1), say=self.quiet)
        self.assertEqual(pub.calls, [early["id"], late["id"]])

    def test_retry_backoff_then_success(self):
        it = self.add(T0)
        pub = FakePublisher(fails=2)
        now = T0 + dt.timedelta(minutes=1)
        ig.tick(self.q, pub, now=now, say=self.quiet)          # fail 1 -> wait 5
        s = self.status(it["id"])
        self.assertEqual((s["status"], s["attempts"]), ("pending", 1))
        ig.tick(self.q, pub, now=now + dt.timedelta(minutes=3), say=self.quiet)   # too early
        self.assertEqual(len(pub.calls), 1)
        ig.tick(self.q, pub, now=now + dt.timedelta(minutes=5), say=self.quiet)   # fail 2 -> wait 15
        ig.tick(self.q, pub, now=now + dt.timedelta(minutes=19), say=self.quiet)  # too early
        self.assertEqual(len(pub.calls), 2)
        ig.tick(self.q, pub, now=now + dt.timedelta(minutes=20), say=self.quiet)  # success
        s = self.status(it["id"])
        self.assertEqual((s["status"], s["attempts"], len(pub.calls)), ("done", 3, 3))

    def test_gives_up_after_all_retries(self):
        it = self.add(T0)
        pub = FakePublisher(fails=99)
        now = T0
        for _ in range(10):
            ig.tick(self.q, pub, now=now, say=self.quiet)
            now += dt.timedelta(hours=3)
        s = self.status(it["id"])
        self.assertEqual(s["status"], "failed")
        self.assertEqual(len(pub.calls), len(ig.RETRY_MINUTES) + 1)

    def test_non_retriable_fails_at_once(self):
        it = self.add(T0)
        pub = FakePublisher(fails=1, retriable=False)
        ig.tick(self.q, pub, now=T0, say=self.quiet)
        self.assertEqual(self.status(it["id"])["status"], "failed")

    def test_missed_when_mac_was_asleep(self):
        it = self.add(T0)
        pub = FakePublisher()
        ig.tick(self.q, pub, now=T0 + dt.timedelta(hours=7), say=self.quiet)
        self.assertEqual(pub.calls, [])
        self.assertEqual(self.status(it["id"])["status"], "missed")

    def test_crash_mid_publish_is_not_resent(self):
        it = self.add(T0)
        items = self.q.load()
        items[0]["status"] = "publishing"
        self.q.save(items)
        pub = FakePublisher()
        ig.tick(self.q, pub, now=T0 + dt.timedelta(minutes=1), say=self.quiet)
        self.assertEqual(pub.calls, [])
        self.assertEqual(self.status(it["id"])["status"], "failed")

    def test_lock_blocks_overlapping_tick(self):
        import fcntl
        self.add(T0)
        pub = FakePublisher()
        with open(self.q.lock_path, "w") as lf:
            fcntl.flock(lf, fcntl.LOCK_EX)
            tried = ig.tick(self.q, pub, now=T0 + dt.timedelta(minutes=1), say=self.quiet)
        self.assertEqual((tried, pub.calls), ([], []))


class FakeGraph:
    """Stands in for ig.Graph: records calls, scripted container statuses."""

    def __init__(self, statuses=("IN_PROGRESS", "IN_PROGRESS", "FINISHED"), quota=(3, 100)):
        self.statuses, self.quota, self.calls, self.n = list(statuses), quota, [], 0

    def create_reel_container(self, caption, **kw):
        self.n += 1
        self.calls.append(("create", kw))
        return {"id": f"c{self.n}", "uri": f"https://rupload.facebook.com/ig-api-upload/v27.0/c{self.n}"}

    def upload_file(self, cid, uri, mp4):
        self.calls.append(("upload", cid, uri))
        return {"success": True}

    def container_status(self, cid):
        st = self.statuses.pop(0) if self.statuses else "FINISHED"
        self.calls.append(("status", cid, st))
        return {"status_code": st}

    def publishing_limit(self):
        return self.quota

    def publish(self, cid):
        self.calls.append(("publish", cid))
        return {"id": "m1"}


class PublishFlowTests(unittest.TestCase):
    def run_flow(self, g, **kw):
        return ig.publish_reel(g, Path("/x.mp4"), "cap", sleep=lambda s: None, say=lambda *a: None, **kw)

    def test_resumable_happy_path(self):
        g = FakeGraph()
        self.assertEqual(self.run_flow(g), "m1")
        kinds = [c[0] for c in g.calls]
        self.assertEqual(kinds, ["create", "upload", "status", "status", "status", "publish"])
        self.assertIsNone(g.calls[0][1]["video_url"])  # resumable: no public URL

    def test_local_cover_becomes_thumb_offset(self):
        g = FakeGraph(statuses=["FINISHED"])
        self.run_flow(g, cover="/tmp/cover.jpg")
        kw = g.calls[0][1]
        self.assertEqual((kw["cover_url"], kw["thumb_offset"]), (None, 0))

    def test_cover_url_passed(self):
        g = FakeGraph(statuses=["FINISHED"])
        self.run_flow(g, cover="https://example.com/c.jpg")
        self.assertEqual(g.calls[0][1]["cover_url"], "https://example.com/c.jpg")

    def test_video_url_skips_upload(self):
        g = FakeGraph(statuses=["FINISHED"])
        self.run_flow(g, video_url="https://example.com/v.mp4")
        self.assertNotIn("upload", [c[0] for c in g.calls])

    def test_error_status_raises(self):
        g = FakeGraph(statuses=["ERROR"])
        with self.assertRaises(ig.GraphError):
            self.run_flow(g)
        self.assertNotIn("publish", [c[0] for c in g.calls])

    def test_quota_full_blocks_publish(self):
        g = FakeGraph(statuses=["FINISHED"], quota=(100, 100))
        with self.assertRaises(ig.GraphError) as e:
            self.run_flow(g)
        self.assertTrue(e.exception.retriable)
        self.assertNotIn("publish", [c[0] for c in g.calls])

    def test_retry_reuses_finished_container(self):
        state = {}
        g = FakeGraph(statuses=["FINISHED"], quota=(100, 100))
        with self.assertRaises(ig.GraphError):
            self.run_flow(g, state=state)
        g2 = FakeGraph(statuses=["FINISHED", "FINISHED"])
        self.assertEqual(self.run_flow(g2, state=state), "m1")
        self.assertEqual([c[0] for c in g2.calls], ["status", "status", "publish"])  # no new upload

    def test_poll_timeout(self):
        g = FakeGraph(statuses=["IN_PROGRESS"] * 200)
        with self.assertRaises(ig.GraphError):
            ig.publish_reel(g, Path("/x.mp4"), "c", poll_every=10, poll_max=30,
                            sleep=lambda s: None, say=lambda *a: None)


class TimeTests(unittest.TestCase):
    def test_at_is_uk_time_not_mac_zone(self):
        at = ig.parse_at("2026-11-20 18:00")   # GMT in November
        self.assertEqual(at.utcoffset(), dt.timedelta(0))
        self.assertEqual(ig.parse_at("2026-07-01 18:00").utcoffset(), dt.timedelta(hours=1))  # BST


class EnvTests(unittest.TestCase):
    def test_write_env_upserts_and_keeps_other_lines(self):
        with tempfile.TemporaryDirectory() as d:
            p = Path(d) / "x.env"
            p.write_text("A=1\nMETA_IG_USER_ID=old\n")
            ig.write_env({"META_IG_USER_ID": "new", "META_APP_ID": "9"}, target=p)
            txt = p.read_text()
            self.assertIn("A=1", txt)
            self.assertIn("META_IG_USER_ID=new", txt)
            self.assertIn("META_APP_ID=9", txt)
            self.assertNotIn("old", txt)
            self.assertTrue((Path(d) / "x.env.bak-1118").exists())
            self.assertEqual(oct(p.stat().st_mode)[-3:], "600")


if __name__ == "__main__":
    unittest.main()
