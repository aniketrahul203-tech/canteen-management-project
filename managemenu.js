// managemenu.js
document.addEventListener("DOMContentLoaded", function() {
  const loggedUser = JSON.parse(localStorage.getItem("loggedUser"));
  if (!loggedUser || loggedUser.role !== "staff") {
    alert("❌ Please login as staff");
    window.location.href = "index.html";
    return;
  }

  const defaultMenu = [
    { id: 1, name: "Veg Burger", price: 50, available: true, image: "images/burger.jpg" },
    { id: 2, name: "Cheese Sandwich", price: 40, available: true, image: "images/sandwich.jpg" },
    { id: 3, name: "Maggie", price: 30, available: true, image: "images/maggi.jpg" },
    { id: 4, name: "Pasta", price: 60, available: true, image: "images/pasta.jpg" },
    { id: 5, name: "Cold Coffee", price: 35, available: true, image: "images/coldcoffee.jpg" }
  ];

  let menu = JSON.parse(localStorage.getItem("menu")) || defaultMenu;
  localStorage.setItem("menu", JSON.stringify(menu));

  const menuList = document.getElementById("menuList");

  function renderMenuManagement() {
    menuList.innerHTML = "";
    menu = JSON.parse(localStorage.getItem("menu")) || defaultMenu;
    if (menu.length === 0) {
      menuList.innerHTML = "<p>No items</p>";
      return;
    }
    menu.forEach((item, index) => {
      const div = document.createElement("div");
      div.className = "cart-item";
      div.innerHTML = `
        <div class="manage-left">
          <h4>${item.name} - ₹${item.price}</h4>
          <p><small>Image: ${item.image || "none"}</small></p>
        </div>
        <div class="manage-right">
          <label>
            <input type="checkbox" ${item.available ? "checked" : ""} onchange="toggleAvailability(${index}, this.checked)" />
            Available
          </label>
          <button class="btn small danger" onclick="removeMenuItem(${index})">Remove</button>
          <button class="btn small" onclick="editMenuItem(${index})">Edit</button>
        </div>
      `;
      menuList.appendChild(div);
    });
  }

  window.toggleAvailability = function(index, checked) {
    menu[index].available = checked;
    localStorage.setItem("menu", JSON.stringify(menu));
    alert(menu[index].name + " is now " + (checked ? "available ✅" : "out of stock ❌"));
    renderMenuManagement();
  };

  window.removeMenuItem = function(index) {
    if (!confirm("Delete this item?")) return;
    menu.splice(index, 1);
    localStorage.setItem("menu", JSON.stringify(menu));
    renderMenuManagement();
  };

  window.addNewItem = function() {
    const name = document.getElementById("newName").value.trim();
    const price = Number(document.getElementById("newPrice").value);
    const image = document.getElementById("newImage").value.trim();
    const available = document.getElementById("newAvailable").checked;

    if (!name || !price) return alert("Enter item name and price.");
    const newId = menu.length ? Math.max(...menu.map(i => i.id)) + 1 : 1;
    menu.push({ id: newId, name, price, available, image: image || "" });
    localStorage.setItem("menu", JSON.stringify(menu));
    document.getElementById("newName").value = "";
    document.getElementById("newPrice").value = "";
    document.getElementById("newImage").value = "";
    renderMenuManagement();
    alert("✅ Item added.");
  };

  window.editMenuItem = function(index) {
    const item = menu[index];
    const newName = prompt("Item Name:", item.name) || item.name;
    const newPrice = Number(prompt("Price:", item.price) || item.price);
    const newImage = prompt("Image Path:", item.image) || item.image;
    const newAvailable = confirm("Is item available?") ? true : false;
    menu[index] = { ...item, name: newName, price: newPrice, image: newImage, available: newAvailable };
    localStorage.setItem("menu", JSON.stringify(menu));
    renderMenuManagement();
  };

  window.logout = function() {
    localStorage.removeItem("loggedUser");
    window.location.href = "index.html";
  };

  renderMenuManagement();
});
