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
- **About** — Family introduction, approved history, welcoming message, and family or restaurant photographs.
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
| `menu.html` | Digital menu page |
| `about.html` | Family and restaurant story |
| `contact.html` | Hours, phone, address, and directions |
| `css/styles.css`, `css/menu.css` | Shared visual rules and menu-specific rules |
| `js/main.js`, `js/menu.js` | Shared interactions and code that reads and displays the menu |
| `data/menu.json` | Structured menu items and prices |
| `assets/images/food/`, `restaurant/`, `gallery/` | Three folders under `assets/images/` for dish, premises, and gallery photographs |
| `assets/icons/` | Small site graphics |

## Development roadmap and progress

- [x] 0 · Inspect the workspace and tools, initialize local Git, document requirements, and prepare the content checklist.
- [ ] 1 · Write the first unstyled homepage and practice semantic HTML.
- [ ] 2 · Learn selectors, the cascade, inheritance, and the box model. Introduce typography and CSS variables.
- [ ] 3 · Build mobile-first layouts with Flexbox, Grid, media queries, responsive units, and browser developer tools.
- [ ] 4 · Polish the homepage hero, photography placeholders, business details, and footer.
- [ ] 5 · Learn JavaScript and the DOM by implementing keyboard-accessible mobile navigation.
- [ ] 6 · Model the menu in JSON, fetch it asynchronously, render categories and prices, and test loading and error states.
- [ ] 7 · Build About and Contact and Hours, with telephone and directions links.
- [ ] 8 · Incorporate approved photographs and family story, verify every menu item and price together, and remove placeholders.
- [ ] 9 · Review accessibility, reduced motion, keyboard focus, image descriptions, page metadata, structured data, favicon, image performance, and local search. Add sitemap and robots files when the URL is known. Audit with Lighthouse.
- [ ] 10 · Practice Git history, branches, commits, and recovery. Connect a GitHub repository.
- [ ] 11 · Check screen sizes, links, console, navigation, contact details, and prices. When explicitly requested, deploy with Cloudflare Pages and learn HTTPS and automatic updates.
- [ ] 12 · Document editing menu items and prices, hours, holiday announcements, photographs, publishing, and restoring a working version.

## Family content checklist

- [ ] Confirm the public phone number, exact street address, and correct map pin.
- [ ] Collect hours for each day, closure days, and any upcoming holiday exceptions with dates.
- [ ] Get a legible copy of every current menu page. Confirm categories, spellings, descriptions, prices, portions, drinks, and any lunch, dinner, buffet, or spicy designations.
- [ ] Gather original food, exterior, interior, and optional family photographs. Record what each depicts and permission to publish.
- [ ] Ask the family for a short welcome, the history they want to share, and an approved logo if one exists.
