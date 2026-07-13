# Gallery Photos

Drop your **10 photos** right in this folder. Name them exactly like this:

```
gallery-1.jpg
gallery-2.jpg
gallery-3.jpg
gallery-4.jpg
gallery-5.jpg
gallery-6.jpg
gallery-7.jpg
gallery-8.jpg
gallery-9.jpg
gallery-10.jpg
```

## Rules so it looks good

- Use the exact names above (all lowercase, with the dash).
- The file type has to be **.jpg**. If your photos are `.png`, either rename
  them to end in `.jpg` or convert them (a `.png` renamed to `.jpg` usually
  still works fine in the browser).
- The photos show up in a square grid, so pictures that are roughly square or
  that have the good stuff in the middle look best.
- Try to keep each photo under about 1 MB so the site loads fast on phones.
  You can shrink them at a free site like tinypng.com.

## What happens if a photo is missing

If any of the 10 files are not here yet, that spot shows a
"Photo coming soon" placeholder instead of a broken image. As soon as you add
the file with the right name, it shows up. No code changes needed.

## Want more or fewer than 10 later?

Open `js/main.js` and change the number `10` in this line near the top:

```js
for (var i = 1; i <= 10; i++) {
```
