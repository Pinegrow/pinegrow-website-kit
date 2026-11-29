# Images

The brief's `Images:` line says where the photos come from: the user's own photos, Unsplash, or generated.

## How images flow

1. Plan every image the pages and blocks need in `source/image-prompts.md`: file name, what it shows, size in pixels
   (about twice the size it is shown at on a desktop screen, so it stays sharp on retina screens) and aspect ratio.
2. In the pages and blocks, use WebP: `<img src="images/hero-studio.webp" width="1600" height="1000" alt="...">`.
   `width` and `height` are the size the file should have.
3. Put the originals, at any size and in any format (PNG, JPG, WebP), in `source/images/` with the same base name
   (`source/images/hero-studio.png`). They stay outside the Pinegrow project, so they are never published.
4. Run `kit.py optimize <kit>`. It writes `website/images/<name>.webp` from each original, scaled to cover the
   `width` and `height` and cropped from the center, at a quality that keeps files small. Run it again after
   replacing an original. When the subject isn't centered, crop the original first.
5. `kit.py images <kit>` makes grey placeholder originals for images that don't have one yet, and optimizes them.
   `kit.py check` lists the placeholders that are left; tell the user which images still need replacing.

`kit.py optimize` uses ImageMagick (`magick`), `ffmpeg`, or `sips` with `cwebp` on macOS (`sips` alone can't write
WebP). If none is installed, ask the user whether to install one; until then use `.jpg` in the `src` and `optimize`
writes JPG with `sips`. `kit.py fit SRC OUT WxH` converts a single image the same way.

Every `<img>` has an `alt` text that describes what the actual photo shows. Keep one look across the kit (similar
light, color and framing) and avoid the clichés in `concept-and-design.md`.

## The user's own photos

Ask for the folder. Copy the photos you use into `source/images/` under the planned names; never change the
originals. Look at them if you can view images and pick what fits each place; otherwise ask the user which photo goes
where.

## Free photos from Unsplash

Unsplash is for good stand-in photos, so the kit doesn't ship with grey boxes. Keep it simple:

- Search the real site in a browser (`https://unsplash.com/s/photos/<words-with-dashes>`). Never write a photo URL,
  id or photographer from memory. A plain page fetch or `curl` gets a bot check; without a browser tool, use
  placeholders and tell the user.
- Use only free photos: skip Unsplash+ ones (their images come from `plus.unsplash.com`).
- Download from the photo's page (its download link, `https://unsplash.com/photos/<id>/download?force=true`) into
  `source/images/`, then run `kit.py optimize`.
- List each photo in `source/image-credits.md`: file name, photographer, page URL.
- Photos of people are strangers, not the user's team: describe them in `alt` without real names, and tell the user to
  replace team and testimonial photos with their own.

## Generated images

Offer this only if you can actually create images. Write the prompts in `source/image-prompts.md` first, with one
shared style line used in every prompt, generate at the planned aspect ratio, save the results in `source/images/`
and run `kit.py optimize`. Look at each result and regenerate garbled text, extra fingers or warped buildings. Note in
`source/image-credits.md` that they are generated.

If you can't generate images but the user wants generated ones, write the prompts and use placeholders. The user
generates the images with their own tool, saves them in `source/images/` under the same names, and runs
`kit.py optimize` (or asks you to).


## Favicon and social sharing (OG)

Every kit should ship with a crisp favicon and Open Graph / Twitter Card metadata so links look finished in browser tabs, bookmarks, messaging apps and social feeds.

### Favicon

Pick the best source for the project:

1. **Existing website or supplied logo:** If redesigning an existing site or the user supplied a logo/SVG in their photo folder, reuse its favicon or derive it from that mark.
2. **Crisp geometric SVG (default for new sites):** Write a minimal `website/images/favicon.svg` using a simple emblem or monogram in the active design's `primary` and `on-primary` colors. Vector marks stay sharp at 16×16 and 32×32.
3. **Generated raster icon:** When an illustrated mark fits better, generate a bold, high-contrast square (`1:1`, no tiny text) icon into `source/images/favicon.png`.

When `source/images/favicon.*` exists, `kit.py optimize` automatically writes `website/images/favicon.png` (32×32) and `website/images/apple-touch-icon.png` (180×180). Link them in every page's `<head>`:

```html
<link rel="icon" href="images/favicon.svg" type="image/svg+xml">
<link rel="icon" href="images/favicon.png" type="image/png" sizes="32x32">
<link rel="apple-touch-icon" href="images/apple-touch-icon.png" sizes="180x180">
```

### Open Graph image and social tags

Social crawlers (LinkedIn, X, WhatsApp, iMessage, Slack) handle **1200×630 JPG** far more reliably than WebP:

1. Put a `1200×630` landscape brand visual in `source/images/og-image.png` (generated, reused from an existing site if high-res, or copied from the homepage hero original).
2. `kit.py optimize` automatically writes `website/images/og-image.jpg` at `1200×630`. (You can also run `kit.py fit source/images/hero.png website/images/og-image.jpg 1200x630`.)
3. Add per-page metadata in `<head>` on every content page (`og:type` is `website` on normal pages, `article` on blog/journal posts; set `og:locale` to match the brief's `Language:`):

```html
<meta name="description" content="...">
<meta property="og:type" content="website">
<meta property="og:site_name" content="Business Name">
<meta property="og:title" content="Page Title · Business Name">
<meta property="og:description" content="...">
<meta property="og:image" content="images/og-image.jpg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="...">
<meta name="twitter:card" content="summary_large_image">
```

Social platforms require absolute `https://...` URLs for `og:image`, `og:url` and `canonical`. If the brief includes a live domain, run `python3 <skill folder>/scripts/kit.py domain <kit> https://example.com` after writing the pages to stamp absolute URLs across every page. If the domain isn't decided yet, leave `images/og-image.jpg` relative and remind the user in `README.md` to run `kit.py domain` before publishing.
