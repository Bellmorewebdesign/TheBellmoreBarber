# The Bellmore Barber - Website

A simple, fast, frontend only website for The Bellmore Barber in Bellmore, NY.
No frameworks, no build step, no API keys. It is just HTML, CSS and a little bit
of JavaScript, so it can be hosted for free on GitHub Pages.

## What is on the site

- Big hero with the shop sign and a live "open now / closed" status
- The Shop (about) section with the interior photo
- Services (classic barber services for men and kids)
- Gallery of 10 photos with a click to enlarge lightbox
- Reviews pulled from the Google listing (4.9 stars)
- Visit section with hours, contact info and a Google Map (no API key)
- Nighttime storefront photo strip
- Fully responsive, works great on phones and computers

## Files

```
index.html                     the whole page
css/styles.css                 all the styling and the brand colors
js/main.js                     mobile menu, gallery, open/closed status
gallery/                       put your 10 gallery photos here (see its README)
BellmoreBarber-logo.png        the full sign with border
BellmoreBarber-lo_transgo.png  the sign with a see through background (used as logo)
Interior_bellmoreBarber.png    inside the shop
Exterior_bellmore-barber.png   storefront at night
Happy_customer_kid.png         happy kid after a haircut
Haircute_backside.png          close up of a finished cut
```

## Add your gallery photos

Read `gallery/README.md`. Short version: put 10 photos in the `gallery`
folder named `gallery-1.jpg` through `gallery-10.jpg`. Until you add them,
each empty spot shows a "Photo coming soon" placeholder.

## How to put it online (GitHub Pages)

1. Push this repo to GitHub (this branch or `main`).
2. On GitHub go to **Settings → Pages**.
3. Under "Build and deployment" pick **Deploy from a branch**.
4. Choose the branch and the `/ (root)` folder, then Save.
5. Wait a minute and your site is live at
   `https://YOURUSERNAME.github.io/REPONAME/`.

If you hook up your real domain (barbershopbellmore.com) you can add it under
Settings → Pages → Custom domain.

## Easy things to edit later

- **Phone number:** search the code for `5164309067` and `(516) 430-9067`.
- **Hours:** edit the list in `index.html` (search for `hours-list`) AND the
  `hours` object in `js/main.js` so the "open now" status stays correct.
- **Prices:** in `index.html` each service has an empty
  `<span class="svc-price"></span>`. Put a price inside it, like
  `<span class="svc-price">$30</span>`.
- **Reviews:** they are plain text in `index.html` under the reviews section.
- **Address / map:** search for `2696` to find the address and the map.

## A note on the info

The hours, phone number, address and reviews came from the Google listing you
shared. Double check the hours and phone number before you go live, since
Google listings are not always perfect.
