# Rugumayo Hotel website

The website for **Rugumayo Hotel**, Kyenjojo Town (off Kampala Road), Uganda.
*A touch of class in every stay.*

It is a plain HTML/CSS/JavaScript site with no build step, so any static host can serve it, GitHub Pages included.

## Pages

| File | Page |
|---|---|
| `index.html` | Home: hero with a quick availability search, highlights, rooms preview, dining and events, video tour and gallery preview |
| `rooms.html` | Rooms: Standard, Deluxe and Executive rooms with a photo switcher, what's in every room, and room questions |
| `dining-events.html` | Dining & Events: restaurant, bar, events hall and how event planning works |
| `menu.html` | Menu: meals and drinks by category, with a Meals/Drinks switch, search, and an order list guests can send to the restaurant on WhatsApp |
| `gallery.html` | Gallery: every photo with category filters, a full-screen viewer and the video tour |
| `contact.html` | Reservations & Contact: the reservation form, contact details, map and questions |

Every page shares the header, footer, back-to-top button (with a scroll-progress ring), the mobile action bar (Call, WhatsApp, Book now), the page transitions and the scroll animations.

## Folder layout

```
css/styles.css        all styles (brand colours are at the top)
js/main.js            all behaviour, plus room, gallery and amenity content (see "Settings" at the top)
images/               logo, favicon and hotel photos
video/                web-sized video tour used on the site (1280×720)
marketing/            full-quality marketing videos (vertical 9:16 and widescreen 16:9)
```

## How the reservation form works

The form on `contact.html` handles room bookings, event enquiries, table bookings and general questions. A guest can send it in two ways:

1. **Send reservation request** emails the request to **rugumayohotel@gmail.com** through [FormSubmit](https://formsubmit.co), a free service that needs no server or account. The guest then sees a confirmation screen.
2. **Send on WhatsApp instead** opens WhatsApp to 0750 808535 with the request already written out.

**Activate the email form once (one-time step):** after the site is live, send one test request from the website. FormSubmit then emails **rugumayohotel@gmail.com** asking you to confirm. Click **Activate Form** in that email. From then on, every request arrives in the inbox as a neat table. Until you activate it, guests see a message pointing them to WhatsApp or the phone number instead.

To send requests to a different address, change `HOTEL_EMAIL` at the top of `js/main.js`.

## Editing content

* **Rooms, highlights, amenities and gallery photos:** edit the lists under "Settings" at the top of `js/main.js`.
* **Menu (meals, drinks and prices):** edit the `MENU` list in `js/main.js`. Each item is `[name, description, tags, price]`. Add a price such as `'UGX 15,000'` and it appears next to the dish automatically.
* **Text on the pages:** edit the matching `.html` file.
* **Phone numbers:** search for `0750 808535` and `256750808535` across the files.
* **Colours:** edit the `--red`, `--ink`, `--gold` and related values at the top of `css/styles.css`.

Still placeholders that need the hotel's real details:

* Room names, descriptions and labels ("Great value", "Most popular", "Our finest")
* Room prices (currently "Rates on request")
* The menu: the meals and drinks are typical Ugandan and continental items, so replace them with the restaurant's real menu and prices

## Publish with GitHub Pages

1. In this repository on GitHub, open **Settings → Pages**.
2. Under **Build and deployment**, choose **Deploy from a branch**, pick the `main` branch and the `/ (root)` folder, then click **Save**.
3. After a minute or two the site is live at `https://<your-username>.github.io/rugumayo-hotel/`.

To use your own domain (for example `rugumayohotel.com`), add it on the same Settings → Pages screen.

## Marketing videos

`marketing/` holds two 62-second videos built from the hotel photos and logo:

* `rugumayo-hotel-vertical-9x16.mp4`: for WhatsApp Status, TikTok, Instagram Reels and Facebook Stories
* `rugumayo-hotel-widescreen-16x9.mp4`: for YouTube, Facebook posts, the website or a TV at reception

The background music is a simple generated placeholder. Swap in a licensed track before you run paid ads.

## Accessibility and performance

* Works on phones, tablets and desktops. Every button is at least 44px tall.
* Keyboard friendly, with visible focus outlines and a "Skip to content" link.
* All animation switches off when a visitor's device asks for reduced motion.
* Photos below the first screen load only as the visitor scrolls to them.
