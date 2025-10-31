// staffmenu.js
document.addEventListener("DOMContentLoaded", function() {
  const loggedUserStaff = JSON.parse(localStorage.getItem("loggedUser"));
  if (!loggedUserStaff || loggedUserStaff.role !== "staff") {
    alert("❌ Please login as staff");
    window.location.href = "index.html";
    return;
  }

  const ordersList = document.getElementById("ordersList");

  function renderOrders() {
    const orders = JSON.parse(localStorage.getItem("orders")) || [];
    ordersList.innerHTML = "";
    if (orders.length === 0) {
      ordersList.innerHTML = "<p>No orders yet.</p>";
      return;
    }
    orders.forEach((order, index) => {
      const div = document.createElement("div");
      div.className = "cart-item";
      div.innerHTML = `
        <div style="text-align:left">
          <h4>👤 ${order.user} (${order.email})</h4>
          <p>🛒 ${order.items.map(i => i.name + " x" + i.qty).join(", ")}</p>
          <p><b>💰 Total:</b> ₹${order.total}</p>
          <p><b>📅 Date:</b> ${order.date}</p>
        </div>
        <div style="text-align:right">
          <label><b>Status:</b></label><br/>
          <select id="status-${index}">
            <option ${order.status === "Pending" ? "selected" : ""}>Pending</option>
            <option ${order.status === "Preparing" ? "selected" : ""}>Preparing</option>
            <option ${order.status === "Ready" ? "selected" : ""}>Ready</option>
            <option ${order.status === "Delivered" ? "selected" : ""}>Delivered</option>
          </select>
          <div class="staff-actions" style="margin-top:10px;">
            <button class="btn small" onclick="updateStatus(${index})">Update</button>
            <button class="btn small danger" onclick="deleteOrder(${index})">Delete</button>
          </div>
        </div>
      `;
      ordersList.appendChild(div);
    });
  }

  window.updateStatus = function(index) {
    const newStatus = document.getElementById(`status-${index}`).value;
    const orders = JSON.parse(localStorage.getItem("orders")) || [];
    orders[index].status = newStatus;
    localStorage.setItem("orders", JSON.stringify(orders));
    alert("✅ Order status updated to: " + newStatus);
    renderOrders();
  };

  window.deleteOrder = function(index) {
    if (!confirm("Delete this order?")) return;
    const orders = JSON.parse(localStorage.getItem("orders")) || [];
    orders.splice(index, 1);
    localStorage.setItem("orders", JSON.stringify(orders));
    renderOrders();
  };

  window.logout = function() {
    localStorage.removeItem("loggedUser");
    window.location.href = "index.html";
  };

  renderOrders();
});
