# China Wok · Edna, Texas

The website for China Wok, a family-owned Chinese restaurant in Edna, Texas, offering dine-in, takeout, and catering. It gives customers the menu, prices, hours, phone number, and directions on a phone or computer.

**[Visit the website](https://chinawokedna.pages.dev/)**

## Pages

| Page | What’s on it |
| --- | --- |
| [Home](index.html) | Photo header, links to the menu and directions, address, hours, phone number, and map |
| [Menu](menu.html) | Printed menu photos and the digital menu |
| [Contact & Hours](contact.html) | Address, phone number, weekly hours, and map |
| [About](about.html) | A short introduction to the restaurant |

## What has been built

### Digital menu

- 16 categories, from lunch specials and appetizers to chef specials, the health menu, and combination plates.
- Item numbers that follow the printed menu, to make ordering by phone easier.
- Prices, with separate prices for sizes and side choices where they apply.
- A pepper on spicy dishes, including the spicy option in a two-choice plate.
- Ingredient details for many dishes: hover with a mouse, or click or tap to keep them open.
- Allergen notes on certain dishes, and a prompt to contact the restaurant about food allergies.
- Category links and “Back to categories” buttons for moving around the long menu.

### Printed menu viewer

Both sides of the paper menu can be opened in a larger view and zoomed.

### Site-wide

- Layouts that adjust for phones and larger screens.
- A collapsible navigation menu on small screens, plus a Menu shortcut on the home page.
- Tap-to-call phone links and Google Maps directions.
- A holiday banner that can be switched on or off for every page.

## How it’s built

HTML, CSS, and vanilla JavaScript, with no build step. The digital menu is generated from a single JSON file.

The site is hosted on Cloudflare Pages and connected to this GitHub repository. Pushing to `main` publishes the changes.

## Updating the site

| To update | Edit |
| --- | --- |
| Dishes, prices, and ingredients | [Menu data](data/menu.json) |
| Menu behavior and appearance | [Menu script](js/menu.js) and [menu styles](css/menu.css) |
| Holiday banner and navigation | [Main script](js/main.js) |
| Hours, address, or phone number | [Home](index.html) and [Contact & Hours](contact.html) |
| Colors, fonts, and layout | [Shared stylesheet](css/styles.css) |
| Photos, map, and printed menu images | `assets/images/` |

### Holiday banner

In `js/main.js`, edit the `title` and `message` under `holidayNotice`. Set `enabled` to `true` to show the banner or `false` to hide it.

## Running it locally

1. Open the project folder in VS Code.
2. With the Live Server extension installed, right-click `index.html` and choose **Open with Live Server**. The digital menu needs a local server to load.
3. Open **Menu** and check that the dishes appear.
