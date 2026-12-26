# China Wok · Edna, Texas

**Project name** — `china-wok-edna`

A customer visiting this family-owned Chinese restaurant's website should be able to read the menu and prices on a phone, check hours, call the restaurant, and get directions. A second goal is for the family’s developer to understand and maintain every part of the site.

## How we will work

Each phase introduces one set of concepts. Read the explanation, make a small edit yourself, save, inspect the result, and record a meaningful local Git commit. Update the checklist as you finish. Move to the next phase when you say **continue**.

At Phase 0 you can open this folder in VS Code, open this file, and press **Ctrl+Shift+V** to preview Markdown. Markdown is plain text with formatting conventions. A leading `#` marks a heading and `- [ ]` makes a checklist item.

Once there is an HTML page, right-click it in VS Code and choose **Open with Live Server**. Live Server serves the files from your computer over HTTP and refreshes the browser when you save an edit. A preview address such as `http://127.0.0.1:5500/` points to your own machine. The port number may vary. If you see a directory listing, check which folder you opened and whether it contains the intended page.

## Requirements

- **Home** — Responsive navigation, photo hero, restaurant name and town, View Menu and Get Directions links, quick business details, introduction, featured photographs, hours and location preview, and footer.
- **Menu** — Readable HTML generated from one JSON source for prices. Support categories and category links, names, descriptions, and confirmed sizes, lunch/dinner, buffet, drinks, and spicy labels as applicable. Include loading and failure messages. Consider search if the menu grows large.
- **About** — Restaurant introduction, available services, menu link, and visitor information.
- **Contact and Hours** — Verified street address, tap-to-call telephone link, weekly hours, holiday announcements, and Google Maps directions. A map embed is optional.
- **Design** — Mobile-first, warm ivory (#FAF7F2), charcoal (#1C1917), deep red (#991B1B), muted gold (#C6A15B), and white. Use CSS custom properties for typography, colors, and spacing. Favor generous whitespace, readable prices, restrained transitions, clear focus indicators, and photography supplied with permission.
- **Responsive behavior** — One site for all screens. Check for overflow, readable type, comfortable touch targets, responsive images, accessible collapsible mobile navigation, and balanced desktop layouts at 320, 375, 390, 430, 768, 1024, 1366, and 1920 pixels.
- **Implementation** — Semantic HTML5, separate CSS3 and vanilla JavaScript files, relative paths, and JSON. Keep the code beginner-friendly, preserve manual edits, and keep business details consistent. Use labeled local placeholders until the family confirms the content. Keep secrets and API keys out of the project.
- **Scope and cost** — Static files, Git locally, GitHub later, eventual free Cloudflare Pages hosting on a pages.dev subdomain upon explicit request. Exclude frameworks, npm/build steps, paid services, databases, application servers, ordering, carts, payments, accounts, reservations, delivery integrations, chatbots, and contact forms.

## Planned project layout

Create each entry when its lesson needs it. The repository root is the folder containing this README.

| Path | Purpose |
| --- | --- |
| `README.md` | Project guide and progress checklist |
| `.git/` | Local history and settings managed by Git |
| `.gitignore` | Future rules for local files Git should ignore |
| `index.html` | Homepage and default entry page |
| `menu.html` | Printed menu photos, zoom viewer, and digital menu with category navigation |
| `about.html` | Restaurant introduction and services |
| `contact.html` | Hours, phone, address, and directions |
| `css/styles.css`, `css/menu.css` | Shared visual rules and menu-specific rules |
| `js/main.js`, `js/menu.js` | Shared interactions and code that reads and displays the menu |
| `data/menu.json` | Structured menu items and prices |
| `assets/images/food/`, `restaurant/`, `gallery/` | Three folders under `assets/images/` for dish, premises, and gallery photographs |
| `assets/icons/` | Small site graphics |

## Development roadmap and progress

- [x] 0 · Inspect the workspace and tools, initialize local Git, document requirements, and prepare the content checklist.
- [x] 1 · Create the unstyled homepage with semantic HTML and a local image placeholder.
  - [x] Practice by adding a Welcome section in `index.html`.
  - [x] Verify the Welcome section in Live Server.
- [x] 2 · Connect the homepage stylesheet and introduce selectors, the cascade, inheritance, the box model, typography, and CSS variables.
  - [x] Write a footer spacing rule and check its effect in the browser.
- [x] 3 · Build the mobile-first header and homepage sections with Flexbox, Grid, and a media query. Verified both navigation links and the layout at all eight planned viewport widths in Edge.
  - [ ] Use the browser's responsive preview to experiment with the two grid column widths.
- [x] 4 · Build the homepage hero, menu preview, photography placeholders, visit details, and footer. Checked local links, images, and horizontal fit at all eight planned widths.
  - [ ] Practice adding a label and value to the visit details list, then verify the pair at phone width.
- [x] 5 · Add mobile navigation with a native button, keyboard support, and a desktop layout that keeps links visible.
  - [ ] Inspect the button's expanded state in the console and practice logging a state change.
- [x] Added a dedicated menu page with both printed photos, category links, 141 entries, and a load-error message. Use `spicy: true` for a spicy dish or `spicyChoice` for the exact name of its spicy alternative.
- [x] 6 · Trace dish 51 from the JSON file through the menu loader and into the page.
  - [ ] In `data/menu.json`, expand dish 51's display name from “Chicken w. Cashew Nut” to “Chicken with Cashew Nut.” Save, refresh the Live Server preview, and check the Chicken category. Its description and $13.50 category price should still appear.
- [x] 7 · Add About and Contact & Hours pages, telephone and directions links, and a holiday announcement area. Printed menu photos open in a zoomable viewer with a Close button.
- [ ] 8 · Verify current restaurant information and incorporate supplied photos.
  - [x] Add the supplied panda photo to the homepage hero.
  - [x] Cross-check the digital menu against both supplied printed panels, including lunch, combinations, and side-dependent prices.
  - [ ] Confirm that the printed prices, selections, and hours are still current before launch.
- [ ] 9 · Review accessibility, reduced motion, keyboard focus, image descriptions, page metadata, structured data, favicon, image performance, and local search. Add sitemap and robots files when the URL is known. Audit with Lighthouse.
- [ ] 10 · Practice Git history, branches, commits, and recovery. Connect a GitHub repository.
- [ ] 11 · Check screen sizes, links, console, navigation, contact details, and prices. When explicitly requested, deploy with Cloudflare Pages and learn HTTPS and automatic updates.
- [ ] 12 · Document editing menu items and prices, hours, holiday announcements, photographs, publishing, and restoring a working version.

## Family content checklist

The menu photos are in `assets/images/menu/`. Edit the digital transcription in `data/menu.json`. A category price applies to its dishes unless a dish has its own price or individually priced options. Edit the shared lists under `ingredientGroups` at the top of the file. Only dishes that reference a list in their own `ingredientGroups` field expand. A dish with two choices can reference both lists, each labeled separately. Chef-special descriptions appear above the shared vegetable list.


- [ ] Confirm the public phone number, exact street address, and correct map pin.
- [ ] Collect hours for each day, closure days, and any upcoming holiday exceptions with dates.
- [x] Collect legible photos of the front and back of the printed menu.
- [ ] Confirm changes since printing and any drinks or other offerings missing from the printed menu.
- [ ] Gather original food, exterior, interior, and optional family photographs. Record what each depicts and permission to publish.
- [ ] Gather an approved restaurant logo if one exists.
