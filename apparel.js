const products = [
  { id: "ritual-tee", name: "Ritual Tee", description: "Heavyweight cotton tee with the dagger mark on the chest.", price: 45, sizes: ["S", "M", "L", "XL"] },
  { id: "cult-hoodie", name: "Cult Hoodie", description: "Fleece-lined pullover hoodie with a relaxed fit.", price: 85, sizes: ["S", "M", "L", "XL"] },
  { id: "ritual-joggers", name: "Ritual Joggers", description: "Tapered training joggers with zip pockets.", price: 75, sizes: ["S", "M", "L", "XL"] },
  { id: "iron-singlet", name: "Iron Singlet", description: "Lightweight singlet built for lifting sessions.", price: 40, sizes: ["S", "M", "L", "XL"] },
  { id: "engine-shorts", name: "Engine Shorts", description: "Breathable shorts with a liner for conditioning work.", price: 55, sizes: ["S", "M", "L", "XL"] },
  { id: "ribbon-cap", name: "Ribbon Cap", description: "Six-panel cap with an embroidered ribbon logo.", price: 35, sizes: ["One size"] },
];

const STORAGE_KEY = "ppc-bag";
const grid = document.querySelector("#product-grid");
const bagList = document.querySelector("#bag-items");
const bagEmpty = document.querySelector("#bag-empty");
const subtotal = document.querySelector("#bag-subtotal");

let bag = loadBag();

function loadBag() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return Array.isArray(saved) ? saved : [];
  } catch {
    return [];
  }
}

function saveBag() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(bag));
}

function formatPrice(amount) {
  return `$${amount.toFixed(2)}`;
}

function renderProducts() {
  products.forEach((product) => {
    const card = document.createElement("article");
    card.className = "product-card";

    const title = document.createElement("h2");
    title.textContent = product.name;

    const description = document.createElement("p");
    description.className = "product-description";
    description.textContent = product.description;

    const price = document.createElement("p");
    price.className = "product-price";
    price.textContent = formatPrice(product.price);

    const sizeId = `size-${product.id}`;
    const sizeLabel = document.createElement("label");
    sizeLabel.className = "product-size";
    sizeLabel.htmlFor = sizeId;
    sizeLabel.textContent = "Size";

    const select = document.createElement("select");
    select.id = sizeId;
    product.sizes.forEach((size) => {
      const option = document.createElement("option");
      option.value = size;
      option.textContent = size;
      select.append(option);
    });

    const button = document.createElement("button");
    button.type = "button";
    button.className = "submit-button add-button";
    button.textContent = "Add to bag";
    button.addEventListener("click", () => addToBag(product.id, select.value));

    sizeLabel.append(select);
    card.append(title, description, price, sizeLabel, button);
    grid.append(card);
  });
}

function addToBag(id, size) {
  const existing = bag.find((item) => item.id === id && item.size === size);
  if (existing) {
    existing.qty += 1;
  } else {
    bag.push({ id, size, qty: 1 });
  }
  saveBag();
  renderBag();
}

function changeQty(index, delta) {
  bag[index].qty += delta;
  if (bag[index].qty < 1) {
    bag.splice(index, 1);
  }
  saveBag();
  renderBag();
}

function removeItem(index) {
  bag.splice(index, 1);
  saveBag();
  renderBag();
}

function makeButton(label, onClick) {
  const button = document.createElement("button");
  button.type = "button";
  button.className = "bag-control";
  button.textContent = label;
  button.addEventListener("click", onClick);
  return button;
}

function renderBag() {
  bagList.replaceChildren();
  let total = 0;

  bag.forEach((item, index) => {
    const product = products.find((entry) => entry.id === item.id);
    if (!product) return;
    total += product.price * item.qty;

    const li = document.createElement("li");
    li.className = "bag-item";

    const name = document.createElement("span");
    name.className = "bag-item-name";
    name.textContent = `${product.name} · ${item.size}`;

    const controls = document.createElement("span");
    controls.className = "bag-item-controls";
    controls.append(
      makeButton("−", () => changeQty(index, -1)),
      document.createTextNode(` ${item.qty} `),
      makeButton("+", () => changeQty(index, 1)),
      makeButton("Remove", () => removeItem(index)),
    );

    const line = document.createElement("span");
    line.className = "bag-item-price";
    line.textContent = formatPrice(product.price * item.qty);

    li.append(name, controls, line);
    bagList.append(li);
  });

  bagEmpty.hidden = bag.length > 0;
  subtotal.textContent = formatPrice(total);
}

renderProducts();
renderBag();
