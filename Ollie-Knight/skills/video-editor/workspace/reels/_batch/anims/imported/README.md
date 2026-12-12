# anims/imported

Made by `anims/import.py`. One folder per imported source (`<slug>/`), its assets in `assets/imported/<slug>/`.

- `<slug>/<kind>.py`: a working pack template (`lottie`, `svg`, `css_effect`, `css_component`). It has one enum param that picks the item (`icon`, `effect` or `component`). Rendering is in `_runtime.py`.
- `<slug>/_todo_<name>.py`: a stub for a GSAP/HTML snippet or a React/Remotion component that a person has to port. It is never live, because the registry skips files that start with `_` and `render()` refuses.
- `CREDITS.md` / `credits.json`: source, licence, commit and credit for every import.

**Not live in builds yet.** `registry.discover()` only scans `anims/*/*.py`, so the packs here are checked and previewed by the importer but are not offered to the planner or the build. To turn them on, either the framework owner adds `imported/*/*.py` to discovery (skipping the folder = category rule for that path), or a reviewed pack is copied to `anims/<category>/`. `_runtime.py` is found by searching up for the `anims` folder, so a copied template still works.

```
python3 anims/import.py https://github.com/owner/repo [--slug x] [--match regex] [--max N] [--category shapes] [--dry-run]
python3 anims/import.py file.json --licence "Lottie Simple License" --source https://lottiefiles.com/... --slug x
```
