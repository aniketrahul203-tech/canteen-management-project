// menu.js - customer menu and cart behaviour
document.addEventListener("DOMContentLoaded", function () {
  const menuItemsDiv = document.getElementById("menuItems");
  const cartItemsDiv = document.getElementById("cartItems");
  const totalPriceEl = document.getElementById("totalPrice");
  const placeOrderBtn = document.getElementById("placeOrder");

  const loggedUser = JSON.parse(localStorage.getItem("loggedUser"));
  if (!loggedUser || loggedUser.role !== "customer") {
    alert("❌ Please login as a customer");
    window.location.href = "index.html";
    return;
  }

  // Default menu
  const defaultMenu = [
    { id: 1, name: "Veg Burger", price: 50, available: true, image: "images/burger.jpg" },
    { id: 2, name: "Cheese Sandwich", price: 40, available: true, image: "images/sandwich.jpg" },
    { id: 3, name: "Maggie", price: 30, available: true, image: "images/maggi.jpg" },
    { id: 4, name: "Pasta", price: 60, available: true, image: "images/pasta.jpg" },
    { id: 5, name: "Cold Coffee", price: 35, available: true, image: "images/coldcoffee.jpg" }
  ];

  // load or set menu
  let menu = JSON.parse(localStorage.getItem("menu")) || defaultMenu;
  localStorage.setItem("menu", JSON.stringify(menu));

  let cart = [];

  function renderMenu() {
    menuItemsDiv.innerHTML = "";
    menu = JSON.parse(localStorage.getItem("menu")) || defaultMenu;
    const availableItems = menu.filter(item => item.available);

    if (availableItems.length === 0) {
      menuItemsDiv.innerHTML = "<p>No items available currently 😢</p>";
      return;
    }

    availableItems.forEach(item => {
      const div = document.createElement("div");
      div.className = "menu-item";
      const imgSrc = item.image && item.image.trim() ? item.image : "images/placeholder.jpg";
      div.innerHTML = `
        <img src="${imgSrc}" alt="${item.name}" onerror="this.style.display='none'">
        <h4>${item.name}</h4>
        <p>₹${item.price}</p>
        <div>
          <button class="btn small" onclick="addToCart(${item.id})">Add</button>
        </div>
      `;
      menuItemsDiv.appendChild(div);
    });
  }

  window.addToCart = function(id) {
    const item = menu.find(i => i.id === id);
    if (!item || !item.available) return alert("❌ Item not available");
    const existing = cart.find(c => c.id === id);
    if (existing) existing.qty++;
    else cart.push({ id: item.id, name: item.name, price: item.price, qty: 1 });
    renderCart();
  };

  window.removeItem = function(index) {
    cart.splice(index, 1);
    renderCart();
  };

  function renderCart() {
    cartItemsDiv.innerHTML = "";
    let total = 0;
    if (cart.length === 0) {
      cartItemsDiv.innerHTML = "<p>Your cart is empty</p>";
      totalPriceEl.textContent = "0";
      return;
    }

    cart.forEach((item, i) => {
      total += item.price * item.qty;
      const div = document.createElement("div");
      div.className = "cart-item";
      div.innerHTML = `
        <div>
          <h4>${item.name}</h4>
          <p>₹${item.price} × ${item.qty}</p>
        </div>
        <div>
          <button class="btn small danger" onclick="removeItem(${i})">Remove</button>
        </div>
      `;
      cartItemsDiv.appendChild(div);
    });

    totalPriceEl.textContent = total;
  }

  // Place order
  placeOrderBtn.addEventListener("click", function() {
    if (cart.length === 0) return alert("❌ Your cart is empty!");

    const orders = JSON.parse(localStorage.getItem("orders")) || [];
    const newOrder = {
      user: loggedUser.username || loggedUser.email,
      email: loggedUser.email,
      items: JSON.parse(JSON.stringify(cart)),
      total: Number(totalPriceEl.textContent) || 0,
      date: new Date().toLocaleString(),
      status: "Pending"
    };
    orders.push(newOrder);
    localStorage.setItem("orders", JSON.stringify(orders));
    alert("✅ Order placed successfully!");
    cart = [];
    renderCart();
  });

  // My Orders modal
  window.viewMyOrders = function() {
    const myOrdersModal = document.getElementById("ordersModal");
    const myOrdersList = document.getElementById("myOrdersList");
    const orders = JSON.parse(localStorage.getItem("orders")) || [];
    const myOrders = orders.filter(o => o.email === loggedUser.email);

    myOrdersList.innerHTML = "";
    if (myOrders.length === 0) myOrdersList.innerHTML = "<p>You don't have any orders yet.</p>";
    else {
      myOrders.forEach(o => {
        const d = document.createElement("div");
        d.style.marginBottom = "10px";
        d.innerHTML = `<b>${o.date}</b><br/><small>${o.items.map(i => i.name + " x" + i.qty).join(", ")}</small><br/><b>Status:</b> ${o.status} <br/><b>Total:</b> ₹${o.total}`;
        myOrdersList.appendChild(d);
      });
    }
    myOrdersModal.classList.remove("hidden");
  };

  window.closeOrdersModal = function() {
    document.getElementById("ordersModal").classList.add("hidden");
  };

  window.logout = function() {
    localStorage.removeItem("loggedUser");
    window.location.href = "index.html";
  };

  renderMenu();
  renderCart();
});
