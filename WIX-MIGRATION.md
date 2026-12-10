# Wix image migration — 8 August 2026

handconsultsa.com used to display all its photographs by linking to Wix's
servers (`static.wixstatic.com`). The site had already been rebuilt, but the
images were still borrowed — so cancelling the Wix account would have made
every picture on the site disappear.

They are now hosted here. **The site no longer depends on Wix in any way.**

## What was done

| | |
|---|---|
| Distinct images pulled off Wix | **249** |
| References rewritten | **852**, across **125** files |
| Wix references remaining | **0** |
| Size before | 125 MB |
| Size after | **20 MB** (84% smaller) |

- Everything capped at 1600px wide — plenty for a website, and these were
  full-size phone photos (up to 4032px).
- **112 PNGs were photographs saved in the wrong format.** PNG is for graphics,
  not photos, and compresses them terribly. Those were converted to JPEG,
  which is where most of the size saving came from. The one PNG that genuinely
  used transparency was left as a PNG.
- EXIF rotation was applied before resizing. Without that step, portrait phone
  photos silently come out sideways.
- The 3 GIFs were copied untouched, in case any were animated.

## Paths used

- Normal images use `/assets/img/...` so they work on any domain and on preview
  deployments.
- Social-share tags (`og:image`, `twitter:image`) and the structured data
  (`"image"`, `"logo"`) use the full `https://www.handconsultsa.com/...` form,
  because Facebook and Google can't resolve a relative path.

## Verified

All 249 images were requested over HTTP and checked for a 200 response and a
real image body. Home, testimonials, the blog index and a blog post were opened
and checked visually.

## One pre-existing problem found (not caused by this migration)

Three of the "images" are **1×1 transparent placeholder pixels**, 43 bytes each.
They are the thumbnail for the *Brachial Plexus Injuries* post, used on
`blog/index.html` and the post itself. Wix was serving the same empty
placeholder, so that post has never had a working thumbnail. To fix it, a real
image needs to be chosen for that post.

## The originals

Full-size originals are in `raw-wix/` (120 MB). **These are the only copies
outside Wix** — keep them until you're confident the site is fine. They are
excluded from deployment via `.vercelignore`.
