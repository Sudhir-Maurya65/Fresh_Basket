const WHATSAPP_NUMBER = "919598705515";
const ORDER_EMAIL = "sudhirsheat@gmail.com";

const products = {
  vegetables: [
    ["Potato","🥔"],["Onion","🧅"],["Tomato","🍅"],["Cauliflower","🥦"],
    ["Ladyfinger","🥬"],["Brinjal","🍆"],["Cucumber","🥒"],["Carrot","🥕"],
    ["Spinach","🌿"],["Green chilli","🌶️"],["Capsicum","🫑"],["Cabbage","🥬"],
    ["Peas","🫛"],["Bottle gourd","🥒"],["Ginger","🫚"],["Garlic","🧄"]
  ],
  fruits: [
    ["Apple","🍎"],["Banana","🍌"],["Orange","🍊"],["Papaya","🍈"],
    ["Mango","🥭"],["Guava","🍐"],["Pomegranate","🍎"],["Watermelon","🍉"],
    ["Grapes","🍇"],["Pineapple","🍍"],["Pear","🍐"],["Lemon","🍋"]
  ]
};

let selected = {};
let activeCategory = "vegetables";
const productGrid = document.getElementById("productGrid");
const selectedItems = document.getElementById("selectedItems");
const itemCount = document.getElementById("itemCount");
const formMessage = document.getElementById("formMessage");

function renderProducts() {
  productGrid.innerHTML = products[activeCategory].map(([name, emoji]) => `
    <button class="product-option" type="button" data-name="${name}">
      <span class="emoji">${emoji}</span><strong>${name}</strong><small>+ Add to list</small>
    </button>`).join("");
}
function addItem(name) {
  if (!selected[name]) selected[name] = "";
  renderSelected();
  formMessage.textContent = "";
}
function renderSelected() {
  const names = Object.keys(selected);
  itemCount.textContent = `${names.length} item${names.length === 1 ? "" : "s"}`;
  if (!names.length) {
    selectedItems.className = "empty-list";
    selectedItems.textContent = "Your list is empty. Add items above to get started.";
    return;
  }
  selectedItems.className = "";
  selectedItems.innerHTML = names.map(name => `
    <div class="selected-row">
      <strong>${escapeHtml(name)}</strong>
      <input type="text" aria-label="Quantity for ${escapeHtml(name)}" placeholder="Quantity" value="${escapeHtml(selected[name])}" data-quantity="${escapeHtml(name)}">
      <button type="button" class="remove-item" aria-label="Remove ${escapeHtml(name)}" data-remove="${escapeHtml(name)}">×</button>
    </div>`).join("");
}
function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, ch => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#039;"}[ch]));
}
function getOrderDetails() {
  const name = document.getElementById("customerName").value.trim();
  const phone = document.getElementById("customerPhone").value.trim();
  const society = document.getElementById("customerSociety").value.trim();
  const address = document.getElementById("customerAddress").value.trim();
  const notes = document.getElementById("deliveryNotes").value.trim();
  const items = Object.entries(selected).filter(([, quantity]) => quantity.trim());
  if (!name || !phone || !society || !address) {
    formMessage.textContent = "Please complete your name, mobile number and delivery address.";
    return null;
  }
  if (!/^[0-9+\-\s()]{8,15}$/.test(phone)) {
    formMessage.textContent = "Please enter a valid mobile number.";
    return null;
  }
  if (!items.length) {
    formMessage.textContent = "Please add at least one item and enter its quantity.";
    return null;
  }
  const lines = items.map(([product, quantity]) => `• ${product}: ${quantity}`);
  return [
    "FRESH BASKET — NEW ORDER",
    "",
    `Customer: ${name}`,
    `Mobile: ${phone}`,
    `Society / Locality: ${society}`,
    `Delivery address: ${address}`,
    "",
    "SHOPPING LIST:",
    ...lines,
    notes ? `\nDelivery instructions: ${notes}` : "",
    "",
    "Requested delivery: Next morning, 7:30 AM – 8:00 AM"
  ].filter(Boolean).join("\n");
}

productGrid.addEventListener("click", event => {
  const button = event.target.closest("[data-name]");
  if (button) addItem(button.dataset.name);
});
document.querySelectorAll(".category-tab").forEach(button => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".category-tab").forEach(tab => tab.classList.remove("active"));
    button.classList.add("active");
    activeCategory = button.dataset.category;
    renderProducts();
  });
});
selectedItems.addEventListener("input", event => {
  const name = event.target.dataset.quantity;
  if (name) selected[name] = event.target.value;
});
selectedItems.addEventListener("click", event => {
  const name = event.target.dataset.remove;
  if (name) { delete selected[name]; renderSelected(); }
});
document.getElementById("addCustom").addEventListener("click", () => {
  const input = document.getElementById("customProduct");
  const value = input.value.trim();
  if (!value) return;
  addItem(value);
  input.value = "";
});
document.getElementById("customProduct").addEventListener("keydown", event => {
  if (event.key === "Enter") { event.preventDefault(); document.getElementById("addCustom").click(); }
});
document.getElementById("whatsappOrder").addEventListener("click", () => {
  const message = getOrderDetails();
  if (!message) return;
  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`, "_blank", "noopener");
  formMessage.textContent = "WhatsApp opened with your order. Please press Send in WhatsApp to submit it.";
});
document.getElementById("emailOrder").addEventListener("click", () => {
  const message = getOrderDetails();
  if (!message) return;
  const subject = encodeURIComponent("Fresh Basket - New Order");
  const body = encodeURIComponent(message);
  window.location.href = `mailto:${ORDER_EMAIL}?subject=${subject}&body=${body}`;
  formMessage.textContent = "Your email app should open with the order details. Please send the email to complete your order.";
});
document.getElementById("menuToggle").addEventListener("click", () => {
  const nav = document.getElementById("mainNav");
  const open = nav.classList.toggle("open");
  document.getElementById("menuToggle").setAttribute("aria-expanded", String(open));
});
document.querySelectorAll("#mainNav a").forEach(link => link.addEventListener("click", () => {
  document.getElementById("mainNav").classList.remove("open");
  document.getElementById("menuToggle").setAttribute("aria-expanded", "false");
}));
document.getElementById("year").textContent = new Date().getFullYear();
renderProducts();
renderSelected();
