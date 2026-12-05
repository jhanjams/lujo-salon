# Lujo Salon, Akshayanagar — website

A responsive, six-page website for **Lujo Salon**, a beauty salon on Yelenahalli Main Road, Akshayanagar, Bengaluru.
Built as the final project for the IIMBx *Website Development* course.

## Pages

| File | Purpose |
| --- | --- |
| `index.html` | Home: hero, key numbers, service categories, guest quotes, map |
| `about.html` | About the salon, values, team |
| `services.html` | Full service list with category filter |
| `gallery.html` | Photo gallery |
| `reviews.html` | Excerpts from Google reviews with filter |
| `contact.html` | Address, hours, map, appointment request form |

## Stack

Plain **HTML5, CSS3 and vanilla JavaScript**. No framework and no build step, so it runs on GitHub Pages as-is.
Fonts: Cormorant Garamond and Jost (Google Fonts).

## Features

- Mobile-first responsive layout with a collapsible menu
- Live "open now / closed" status based on salon hours (India time)
- Service and review filters
- Appointment request form with validation that opens WhatsApp with the details filled in
- Click-to-call, Google Maps embed and directions link
- Local business structured data (schema.org `BeautySalon`) for search engines

## Adding photos

Put the salon's own photos in the `images/` folder using the file names listed in `images/README.md`.
Until a photo is added, its slot shows a styled placeholder, so the site never shows a broken image.

## Run locally

Open `index.html` in a browser. No server needed.

## Host on GitHub Pages

1. Create a public repository and upload all files (keep the folder structure).
2. Go to **Settings → Pages**, choose **Deploy from a branch**, branch `main`, folder `/ (root)`, and save.
3. The site goes live at `https://<username>.github.io/<repository>/` within a minute or two.
