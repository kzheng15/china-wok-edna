const money = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });
const ingredientList = new Intl.ListFormat("en-US", { style: "long", type: "conjunction" });

function element(tag, text) {
  const node = document.createElement(tag);
  node.textContent = text;
  return node;
}

function spicyName(text) {
  const label = element("span", text + " ");
  label.className = "spicy-name";
  const pepper = element("span", "🌶️");
  pepper.setAttribute("role", "img");
  pepper.setAttribute("aria-label", "spicy");
  label.append(pepper);
  return label;
}

function enableIngredientPreview(details, summary) {
  let pinned = false;
  summary.addEventListener("pointerenter", (event) => {
    if (event.pointerType === "mouse") details.open = true;
  });
  details.addEventListener("pointerleave", () => {
    if (!pinned) details.open = false;
  });
  summary.addEventListener("click", (event) => {
    event.preventDefault();
    pinned = !pinned;
    details.open = pinned;
  });
  summary.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      pinned = false;
      details.open = false;
    }
  });
}

function renderDish(dish, categoryPrice, ingredientGroups) {
  const row = document.createElement("li");
  const heading = element("span", "");
  heading.className = "dish-heading";
  const name = element("strong", dish.number + ". ");
  if (dish.spicyChoice && dish.name.includes(dish.spicyChoice)) {
    const [before, after] = dish.name.split(dish.spicyChoice);
    name.append(before, spicyName(dish.spicyChoice), after);
  } else {
    name.append(dish.spicy ? spicyName(dish.name) : dish.name);
  }
  heading.append(name);
  const price = dish.price ?? categoryPrice;
  if (price !== undefined) heading.append(element("span", money.format(price)));
  const groups = (dish.ingredientGroups ?? []).filter(group => ingredientGroups[group]?.length);
  if (groups.length || dish.ingredients?.length) {
    const details = document.createElement("details");
    const summary = document.createElement("summary");
    summary.append(heading);
    details.append(summary);
    if (dish.description) details.append(element("p", dish.description));
    if (dish.ingredients?.length) {
      details.append(element("p", "Contains " + ingredientList.format(dish.ingredients) + "."));
    }
    for (const group of groups) {
      const ingredients = ingredientList.format(ingredientGroups[group]);
      const line = element("p", "");
      if (groups.length > 1) {
        line.append(element("strong", group), document.createElement("br"));
      }
      const introduction = dish.description || dish.ingredients?.length ? "The vegetable mix contains " : "Contains ";
      line.append(introduction + ingredients + ".");
      details.append(line);
    }
    enableIngredientPreview(details, summary);
    row.append(details);
  } else {
    row.append(heading);
    if (dish.description) row.append(element("p", dish.description));
  }

  if (dish.options) {
    const options = document.createElement("ul");
    options.className = "dish-options";
    for (const [option, amount] of Object.entries(dish.options)) {
      const item = document.createElement("li");
      item.append(element("span", option), element("span", money.format(amount)));
      options.append(item);
    }
    row.append(options);
  }
  if (dish.allergenNote) {
    const note = element("p", dish.allergenNote);
    note.className = "allergen-note";
    row.append(note);
  }
  return row;
}

async function loadMenu() {
  const status = document.querySelector("#menu-status");
  status.textContent = "Loading menu…";
  try {
    const response = await fetch("data/menu.json");
    if (!response.ok) throw new Error("Menu request failed");
    const menuData = await response.json();
    const categories = Array.isArray(menuData) ? menuData : menuData.categories;
    const ingredientGroups = menuData.ingredientGroups ?? {};
    const links = document.createDocumentFragment();
    const sections = document.createDocumentFragment();
    for (const category of categories) {
      const section = document.createElement("section");
      section.id = "category-" + category.name.toLowerCase().replaceAll(" ", "-");
      const link = element("a", category.name);
      link.href = "#" + section.id;
      links.append(link);
      section.append(element("h3", category.name));
      if (category.note) section.append(element("p", category.note));
      const list = document.createElement("ul");
      list.className = "dish-list";
      for (const dish of category.items) list.append(renderDish(dish, category.price, ingredientGroups));
      section.append(list);
      const back = element("a", "Back to categories");
      back.className = "category-return";
      back.href = "#category-links";
      const arrow = element("span", "↑");
      arrow.setAttribute("aria-hidden", "true");
      back.prepend(arrow);
      section.append(back);
      sections.append(section);
    }
    document.querySelector("#category-links").append(links);
    document.querySelector("#menu-categories").append(sections);
    status.textContent = "";
  } catch (error) {
    console.error("Digital menu load failed:", error);
    status.textContent = `The digital menu could not load: ${error.message}. Refresh to retry or use the printed menu above.`;
  }
}

loadMenu();

const viewer = document.querySelector("#photo-viewer");
const pane = viewer.querySelector(".photo-pane");
const photo = pane.querySelector("img");
const zoom = viewer.querySelector("#photo-zoom");
for (const link of document.querySelectorAll(".menu-photos a")) {
  link.addEventListener("click", (event) => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    photo.src = link.href;
    photo.alt = link.querySelector("img").alt;
    pane.classList.remove("zoomed");
    zoom.setAttribute("aria-pressed", "false");
    link.focus({ preventScroll: true });
    viewer.showModal();
    pane.scrollTo(0, 0);
  });
}
zoom.addEventListener("click", () => {
  zoom.setAttribute("aria-pressed", String(pane.classList.toggle("zoomed")));
});
