# China Wok · Edna, Texas

A mobile-friendly website for China Wok, a Chinese restaurant on West Main Street in Edna, Texas. Customers can browse the menu, check hours, call the restaurant, and get directions.

**[Visit the live website on Cloudflare Pages](https://chinawokedna.pages.dev/)**

## The digital menu

The menu follows the numbering on the restaurant’s printed menu, so customers can find a lunch special or combination plate by the same number they use when ordering by phone. Each category lists its prices, including portion sizes and side choices where applicable.

A pepper marks spicy dishes and, for plates with two choices, identifies the spicy option. Customers can open selected dish names to read ingredient details. Both sides of the printed menu are also available in a zoomable photo viewer.

## How the site works

The four pages use HTML, CSS, and vanilla JavaScript. The menu page loads dish data from a single JSON file. The site runs on a static web server with no build step.

| To update | Edit |
| --- | --- |
| Dishes, prices, and shared ingredient lists | [Menu data](data/menu.json) |
| Menu layout and interactions | [Menu page](menu.html), [menu styles](css/menu.css), and [menu script](js/menu.js) |
| Hours, phone number, or directions | [Contact & Hours](contact.html) and the [homepage](index.html) |
| Restaurant introduction | [About page](about.html) |
| Site colors, typography, and responsive layout | [Shared stylesheet](css/styles.css) |

## Run locally

Open the project folder in VS Code. With the Live Server extension installed, right-click `index.html` and select **Open with Live Server**. Follow **Menu** to check that the digital menu loads. Saving a file refreshes the preview.

## Project status

- [x] Build the responsive pages and transcribe the printed menu.
- [x] Add ingredient details, serving options, and the printed-menu viewer.
- [ ] Review menu prices and business hours regularly.
- [ ] Complete the accessibility and performance review.
- [x] Deploy to Cloudflare Pages.
