// Reel 95 v2 Clawd track (2026-12-09) for custom/95/browser.tsx over seq_pw3 (the cursor-free real Playwright run).
// Every segment is tied to the real run under him: positions are page source px (1280 x 800 CSS) of the real targets
// (boxes in caps/95/real/pw3_run/log.json) or "card" px for the window floor. MOUSE is the real Playwright mouse under each
// output frame (built by reels/95/capture_pw2/build_seq_pw3.py); he follows it on "drive" (he IS the pointer).
import { Seg } from "../_shared/clawd";
export const MOUSE_AT = 16.96;
export const MOUSE: [number, number][] = [[640,470],[640,470],[640,470],[640,470],[640,470],[640,470],[640,470],[640,470],[640,470],[640,470],[640,470],[640,470],[640,470],[640,470],[640,470],[642,468],[649,462],[663,450],[688,429],[742,384],[780,351],[826,312],[919,234],[967,193],[1001,165],[1022,147],[1033,137],[1038,133],[1039,132],[1039,132],[1039,132],[1039,132],[1039,132],[1039,132],[1039,132],[1039,132],[1039,132],[1039,132],[1039,132],[958,168],[493,375],[493,375],[493,375],[493,375],[493,375],[493,375],[493,375],[493,375],[493,375],[493,375],[493,375],[706,375],[763,375],[763,375],[763,375],[763,375],[763,375],[763,375],[763,375],[763,375],[763,375],[763,375],[658,442],[628,461],[628,461],[628,461],[628,461],[628,461],[628,461],[628,539],[628,547],[628,547],[628,547],[628,547],[628,547],[628,547],[628,547],[628,547],[628,547],[628,547],[628,547],[628,547],[628,547],[628,546],[628,289],[628,289],[628,289],[628,289],[628,289],[499,502],[499,502],[499,502],[499,502],[499,502],[499,502],[499,502],[499,502],[499,502],[499,502],[499,502],[499,502],[499,502],[499,502],[499,502],[499,502],[499,502],[499,502],[499,502],[499,502],[499,502],[499,502],[499,502],[499,502],[499,502],[499,502],[499,502],[499,502],[499,502],[499,502],[499,502],[499,502],[499,502],[499,500],[500,495],[502,486],[505,472],[506,462],[509,450],[515,420],[522,384],[525,370],[527,361],[528,356],[528,355],[528,354],[528,354],[528,354],[528,354],[528,354],[528,354],[528,354],[528,354],[528,354],[528,354],[528,400],[528,400],[528,400],[740,413],[901,423],[901,423],[901,423],[901,423],[901,423],[901,423],[901,423],[901,423],[901,423],[900,423],[719,463],[459,520],[429,527],[429,527],[429,527],[429,527],[429,527],[429,527],[429,527],[429,527],[429,527],[429,527],[429,527],[429,527],[429,527],[429,527],[429,527],[429,527],[429,527],[429,527],[429,527],[429,527],[429,527],[429,527],[429,527],[429,527],[429,527],[429,527],[429,527],[429,527],[429,527],[429,527],[429,527],[429,527]];
export const TRACK: Seg[] = [
  // "browser": hops in over the window's left edge and lands where the real mouse starts
  { t0: 17.04, t1: 17.3, kind: "jump", from: [-70, 300, "card"], to: [640, 470, "page"], h: 150 },
  { t0: 17.3, t1: 17.42, kind: "hold", to: [640, 470, "page"] },
  // "drive": he runs the real mouse path to the Contact link
  { t0: 17.42, t1: 17.93, kind: "follow" },
  // "It clicks": a stomp on Contact; his landing makes the ripple (drawn by browser.tsx)
  { t0: 17.93, t1: 18.01, kind: "jump", from: [1039, 132, "page"], to: [1039, 128, "page"], h: 34, stomp: true, ant: 0.06 },
  { t0: 18.01, t1: 18.09, kind: "hold", pose: "press", to: [1039, 128, "page"] },
  // "types into forms": onto the First name field's edge, tapping in the letters
  { t0: 18.09, t1: 18.33, kind: "jump", from: [1039, 128, "page"], to: [585, 356, "page"], h: 45 },
  { t0: 18.33, t1: 18.62, kind: "hold", pose: "type", to: [585, 356, "page"], taps: [18.39, 18.455, 18.52, 18.585] },
  { t0: 18.62, t1: 18.71, kind: "jump", from: [585, 356, "page"], to: [820, 356, "page"], h: 46 },
  { t0: 18.71, t1: 18.99, kind: "hold", pose: "type", to: [820, 356, "page"], taps: [18.73, 18.795, 18.86, 18.925] },
  { t0: 18.99, t1: 19.065, kind: "jump", from: [820, 356, "page"], to: [820, 442, "page"], h: 30 },
  { t0: 19.065, t1: 19.2, kind: "hold", pose: "type", to: [820, 442, "page"], taps: [19.07, 19.13, 19.19] },
  // "scrolls pages": hops onto the Message box and runs on it as the real page scrolls it up under him (treadmill)
  { t0: 19.2, t1: 19.34, kind: "jump", from: [820, 442, "page"], to: [865, 614, "page"], h: 36 },
  { t0: 19.34, t1: 19.36, kind: "hold", to: [865, 614, "page"] },
  { t0: 19.36, t1: 19.6, kind: "run", from: [865, 614, "page"], to: [865, 222, "page"], dir: -1 },
  { t0: 19.6, t1: 19.9, kind: "hold", to: [865, 222, "page"] },
  // "hops between sites": crouch on "and", one big arc right to left across the window; the second site slides in
  // from the left under him and he lands on its Your name field as it settles
  { t0: 19.9, t1: 20.3, kind: "jump", from: [865, 222, "page"], to: [575, 345, "page"], h: 100, ant: 0.14 },
  { t0: 20.3, t1: 21.46, kind: "hold", to: [575, 345, "page"] },
  // second site: types the name and email, the enquiry, then stomps Submit
  { t0: 21.46, t1: 21.72, kind: "hold", pose: "type", to: [575, 345, "page"], taps: [21.5, 21.58, 21.66] },
  { t0: 21.72, t1: 21.8, kind: "jump", from: [575, 345, "page"], to: [600, 390, "page"], h: 28 },
  { t0: 21.8, t1: 21.86, kind: "hold", pose: "type", to: [600, 390, "page"], taps: [21.82] },
  { t0: 21.86, t1: 21.96, kind: "jump", from: [600, 390, "page"], to: [990, 345, "page"], h: 60 },
  { t0: 21.96, t1: 22.16, kind: "hold", pose: "type", to: [990, 345, "page"], taps: [21.98, 22.06, 22.14] },
  // "take that": stomps Submit (the ripple), then hops up beside the sent message and cheers on "off your plate"
  { t0: 22.16, t1: 22.29, kind: "jump", from: [990, 345, "page"], to: [429, 516, "page"], h: 90, stomp: true, ant: 0.05 },
  { t0: 22.29, t1: 22.36, kind: "hold", pose: "press", to: [429, 516, "page"] },
  { t0: 22.36, t1: 22.62, kind: "jump", from: [429, 516, "page"], to: [795, 345, "page"], h: 190 },
  { t0: 22.62, t1: 22.68, kind: "hold", to: [795, 345, "page"] },
  { t0: 22.68, t1: 23.4, kind: "hold", pose: "cheer", to: [795, 345, "page"] },
];
// the press ripples his stomps make, in page px
export const RIPPLES: { at: number; x: number; y: number }[] = [{ at: 18.01, x: 1039, y: 132 }, { at: 22.29, x: 429, y: 527 }];
