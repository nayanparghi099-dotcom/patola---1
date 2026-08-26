const API_BASE = (window.location.port === '3000') ? '/api' : 'http://localhost:3000/api';

let rawDbData = null;

document.addEventListener('DOMContentLoaded', () => {
  loadAdminData();
  // Auto-refresh DB status & data every 5 seconds
  setInterval(loadAdminData, 5000);
});

function loadAdminData() {
  checkServerHealth();
  fetchSummary();
  fetchOrders();
  fetchUsers();
  fetchReviews();
  fetchProducts();
  fetchRawDatabase();
}

// Switch Tab Navigation
function switchTab(tabId, element) {
  document.querySelectorAll('.tab-pane').forEach(pane => pane.classList.remove('active'));
  document.querySelectorAll('.nav-item').forEach(item => item.classList.remove('active'));

  const targetPane = document.getElementById(`tab-${tabId}`);
  if (targetPane) targetPane.classList.add('active');
  if (element) element.classList.add('active');
}

// Check node.js server & database status connection
async function checkServerHealth() {
  const badge = document.getElementById('serverStatusBadge');
  try {
    const res = await fetch(`${API_BASE}/health`);
    const data = await res.json();
    if (data.status === 'healthy') {
      badge.innerHTML = `<i class="fas fa-database" style="color: #10B981;"></i> DB Connected (${data.database})`;
      badge.className = 'server-status online';
    } else {
      throw new Error('Database disconnected');
    }
  } catch (err) {
    badge.innerHTML = '<i class="fas fa-sync fa-spin" style="color: #F59E0B;"></i> Auto-Connecting Server... (Run START_SERVER_BACKGROUND.vbs)';
    badge.className = 'server-status offline';
  }
}

// Fetch dashboard summary counts
async function fetchSummary() {
  try {
    const res = await fetch(`${API_BASE}/admin/summary`);
    const data = await res.json();
    
    document.getElementById('statRevenue').textContent = '₹' + (data.totalSales || 0).toLocaleString('en-IN');
    document.getElementById('statOrders').textContent = data.ordersCount || 0;
    document.getElementById('statUsers').textContent = data.usersCount || 0;
    document.getElementById('statReviews').textContent = data.reviewsCount || 0;
    localStorage.setItem('nayan_patola_admin_stats', JSON.stringify(data));
  } catch (err) {
    const cached = localStorage.getItem('nayan_patola_admin_stats');
    if (cached) {
      const data = JSON.parse(cached);
      document.getElementById('statRevenue').textContent = '₹' + (data.totalSales || 0).toLocaleString('en-IN');
      document.getElementById('statOrders').textContent = data.ordersCount || 0;
      document.getElementById('statUsers').textContent = data.usersCount || 0;
      document.getElementById('statReviews').textContent = data.reviewsCount || 0;
    }
  }
}

// Fetch and render orders list table
async function fetchOrders() {
  const tbody = document.getElementById('ordersTableBody');
  try {
    const res = await fetch(`${API_BASE}/admin/orders`);
    const orders = await res.json();
    localStorage.setItem('nayan_patola_admin_orders', JSON.stringify(orders));
    renderOrdersTable(orders);
  } catch (err) {
    const cached = localStorage.getItem('nayan_patola_admin_orders');
    if (cached) {
      renderOrdersTable(JSON.parse(cached));
    } else {
      tbody.innerHTML = '<tr><td colspan="9" style="text-align:center; color:#EAB308;"><i class="fas fa-sync fa-spin"></i> Connecting to server... Double click "START_SERVER_BACKGROUND.vbs" to launch.</td></tr>';
    }
  }
}

function renderOrdersTable(orders) {
  const tbody = document.getElementById('ordersTableBody');
  if (!orders || orders.length === 0) {
    tbody.innerHTML = '<tr><td colspan="9" style="text-align:center;">No orders logged in database yet.</td></tr>';
    return;
  }

  tbody.innerHTML = '';
  orders.forEach(order => {
    let itemsStr = '';
    try {
      const parsedItems = JSON.parse(order.items);
      itemsStr = parsedItems.map(item => `${item.name} (x${item.quantity})`).join(', ');
    } catch (e) {
      itemsStr = order.items;
    }

    const date = new Date(order.created_at).toLocaleString();
    const statusClass = (order.status || 'Completed').toLowerCase();
    
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td><strong>#${order.order_id}</strong></td>
      <td>
        <div style="font-weight:700;">${order.user_name}</div>
        <div style="font-size:0.8rem; color:#64748B;">${order.user_phone || ''}</div>
        ${order.user_email ? `<div style="font-size:0.75rem; color:#2563EB;">${order.user_email}</div>` : ''}
      </td>
      <td style="max-width:250px; overflow:hidden; text-overflow:ellipsis; white-space:nowrap;" title="${itemsStr}">${itemsStr}</td>
      <td><strong>₹${parseFloat(order.total_price).toLocaleString('en-IN')}</strong></td>
      <td><span style="font-size:0.8rem; font-weight:700;">${order.payment_method.toUpperCase()}</span></td>
      <td style="font-size:0.8rem; max-width:200px;">${order.address}</td>
      <td><span class="badge ${statusClass}">${order.status || 'Completed'}</span></td>
      <td style="font-size:0.8rem; color:#64748B;">${date}</td>
      <td>
        <button class="table-btn process" onclick="updateOrderStatus(${order.id}, 'Completed')" title="Mark Completed"><i class="fas fa-check"></i></button>
        <button class="table-btn cancel" onclick="updateOrderStatus(${order.id}, 'Cancelled')" title="Cancel Order"><i class="fas fa-times"></i></button>
        <button class="table-btn cancel" onclick="deleteOrder(${order.id})" title="Delete Order from phpMyAdmin" style="background:#EF4444; color:white; margin-left:4px;"><i class="fas fa-trash"></i></button>
      </td>
    `;
    tbody.appendChild(tr);
  });
}

// Update Order Status
async function updateOrderStatus(orderId, newStatus) {
  try {
    const res = await fetch(`${API_BASE}/admin/orders/${orderId}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status: newStatus })
    });
    if (res.ok) {
      alert(`Order #${orderId} status updated to ${newStatus}`);
      fetchOrders();
      fetchSummary();
      fetchRawDatabase();
    }
  } catch (err) {
    alert('Error updating status: ' + err.message);
  }
}

// Delete Order from phpMyAdmin DB
async function deleteOrder(orderId) {
  if (!confirm(`Are you sure you want to delete Order #${orderId} from phpMyAdmin database?`)) return;
  try {
    const res = await fetch(`${API_BASE}/admin/orders/${orderId}`, { method: 'DELETE' });
    if (res.ok) {
      alert(`Order #${orderId} deleted from phpMyAdmin database.`);
      fetchOrders();
      fetchSummary();
      fetchRawDatabase();
    }
  } catch (err) {
    alert('Error deleting order: ' + err.message);
  }
}

// Fetch users directory
async function fetchUsers() {
  const tbody = document.getElementById('usersTableBody');
  try {
    const res = await fetch(`${API_BASE}/admin/users`);
    const users = await res.json();
    
    if (!users || users.length === 0) {
      tbody.innerHTML = '<tr><td colspan="5" style="text-align:center;">No users registered yet.</td></tr>';
      return;
    }

    tbody.innerHTML = '';
    users.forEach(user => {
      const date = new Date(user.created_at).toLocaleString();
      const tr = document.createElement('tr');
      tr.innerHTML = `
        <td><strong>#USR-${user.id}</strong></td>
        <td><strong>${user.name}</strong></td>
        <td>${user.phone}</td>
        <td>${date}</td>
        <td>
          <button class="table-btn cancel" onclick="deleteUser(${user.id})" title="Delete User from phpMyAdmin" style="background:#EF4444; color:white;"><i class="fas fa-trash"></i> Delete</button>
        </td>
      `;
      tbody.appendChild(tr);
    });
  } catch (err) {
    tbody.innerHTML = '<tr><td colspan="5" style="text-align:center; color:#dc2626;">Server offline.</td></tr>';
  }
}

// Delete User from phpMyAdmin DB
async function deleteUser(userId) {
  if (!confirm(`Are you sure you want to delete User #${userId} from phpMyAdmin database?`)) return;
  try {
    const res = await fetch(`${API_BASE}/admin/users/${userId}`, { method: 'DELETE' });
    if (res.ok) {
      alert(`User #${userId} deleted from phpMyAdmin database.`);
      fetchUsers();
      fetchSummary();
      fetchRawDatabase();
    }
  } catch (err) {
    alert('Error deleting user: ' + err.message);
  }
}

// Fetch reviews directory
async function fetchReviews() {
  const tbody = document.getElementById('reviewsTableBody');
  try {
    const res = await fetch(`${API_BASE}/admin/reviews`);
    const reviews = await res.json();

    if (!reviews || reviews.length === 0) {
      tbody.innerHTML = '<tr><td colspan="7" style="text-align:center;">No customer reviews submitted yet.</td></tr>';
      return;
    }

    tbody.innerHTML = '';
    reviews.forEach(review => {
      const date = new Date(review.created_at).toLocaleString();
      let starsHtml = '';
      for (let i = 1; i <= 5; i++) {
        starsHtml += (i <= review.rating) ? '★' : '☆';
      }

      const tr = document.createElement('tr');
      tr.innerHTML = `
        <td>#REV-${review.id}</td>
        <td><code>${review.product_id}</code></td>
        <td><strong>${review.user_name}</strong></td>
        <td><span style="color:#D4AF37; font-weight:700;">${starsHtml} (${review.rating}/5)</span></td>
        <td style="max-width:250px;">"${review.comment}"</td>
        <td>${date}</td>
        <td>
          <button class="table-btn cancel" onclick="deleteReview(${review.id})" title="Delete Review"><i class="fas fa-trash"></i> Delete</button>
        </td>
      `;
      tbody.appendChild(tr);
    });
  } catch (err) {
    tbody.innerHTML = '<tr><td colspan="7" style="text-align:center; color:#dc2626;">Server offline.</td></tr>';
  }
}

// Delete Review
async function deleteReview(reviewId) {
  if (!confirm('Are you sure you want to delete this customer review?')) return;
  try {
    const res = await fetch(`${API_BASE}/admin/reviews/${reviewId}`, { method: 'DELETE' });
    if (res.ok) {
      alert('Review deleted successfully.');
      fetchReviews();
      fetchSummary();
      fetchRawDatabase();
    }
  } catch (err) {
    alert('Error deleting review: ' + err.message);
  }
}

// Fetch Raw Database Contents (Live Inspector)
async function fetchRawDatabase() {
  const container = document.getElementById('rawDbContent');
  try {
    const res = await fetch(`${API_BASE}/admin/database`);
    const data = await res.json();
    rawDbData = data;
    showDbTable('orders');
  } catch (err) {
    if (container) {
      container.innerText = 'Backend Database server offline. Start server using "node server.js" on localhost.';
    }
  }
}

function showDbTable(tableName) {
  const container = document.getElementById('rawDbContent');
  if (!container || !rawDbData) return;

  const tableData = rawDbData.tables ? rawDbData.tables[tableName] : null;
  if (!tableData) {
    container.innerText = `Table "${tableName}" not found or empty.`;
    return;
  }

  container.innerHTML = `
// Database: ${rawDbData.database} (${rawDbData.dbName || 'the_patola_art'})
// Table: ${tableName.toUpperCase()} (${tableData.length} records found)
// Connectivity Status: 🟢 ACTIVE

` + JSON.stringify(tableData, null, 2);
}

// Trigger Sync SQLite data into phpMyAdmin MySQL
async function syncDatabase() {
  try {
    const res = await fetch(`${API_BASE}/admin/sync`, { method: 'POST' });
    const data = await res.json();
    if (res.ok) {
      alert('SUCCESS: ' + data.message);
      fetchSummary();
      fetchOrders();
      fetchUsers();
      fetchReviews();
      fetchProducts();
      fetchRawDatabase();
      checkServerHealth();
    } else {
      alert('Sync Notice: ' + (data.error || 'Could not sync. Ensure XAMPP MySQL is running.'));
    }
  } catch (err) {
    alert('Error syncing database: ' + err.message);
  }
}

// Fetch Products catalog table
async function fetchProducts() {
  const tbody = document.getElementById('productsTableBody');
  if (!tbody) return;
  try {
    const res = await fetch(`${API_BASE}/products`);
    const products = await res.json();

    if (!products || products.length === 0) {
      tbody.innerHTML = '<tr><td colspan="8" style="text-align:center;">No products in database catalog.</td></tr>';
      return;
    }

    tbody.innerHTML = '';
    products.forEach(prod => {
      const tr = document.createElement('tr');
      tr.innerHTML = `
        <td><img src="${prod.image}" alt="${prod.name}" style="width:45px; height:45px; object-fit:cover; border-radius:6px;"></td>
        <td><strong>${prod.id}</strong></td>
        <td><strong>${prod.name}</strong></td>
        <td><span class="badge" style="background:#F1F5F9; color:#1E293B;">${prod.category}</span></td>
        <td><strong>₹${parseFloat(prod.price).toLocaleString('en-IN')}</strong></td>
        <td><span style="color:#16a34a; font-weight:700;">${prod.discount || '0%'}</span></td>
        <td><span class="badge" style="background:#FEF3C7; color:#92400E;">${prod.tag || 'Regular'}</span></td>
        <td>
          <button class="table-btn cancel" onclick="deleteProduct('${prod.id}')" title="Delete Product from phpMyAdmin" style="background:#EF4444; color:white;"><i class="fas fa-trash"></i> Delete</button>
        </td>
      `;
      tbody.appendChild(tr);
    });
  } catch (err) {
    tbody.innerHTML = '<tr><td colspan="8" style="text-align:center; color:#dc2626;">Server offline.</td></tr>';
  }
}

// Delete Product from phpMyAdmin DB
async function deleteProduct(productId) {
  if (!confirm(`Are you sure you want to delete Product "${productId}" from phpMyAdmin database?`)) return;
  try {
    const res = await fetch(`${API_BASE}/admin/products/${productId}`, { method: 'DELETE' });
    if (res.ok) {
      alert(`Product "${productId}" deleted from phpMyAdmin database.`);
      fetchProducts();
      fetchRawDatabase();
    }
  } catch (err) {
    alert('Error deleting product: ' + err.message);
  }
}

// Add Product Modal Handlers
function openAddProductModal() {
  const modal = document.getElementById('addProductModal');
  if (modal) modal.style.display = 'flex';
}

function closeAddProductModal() {
  const modal = document.getElementById('addProductModal');
  if (modal) modal.style.display = 'none';
}

async function handleAddProduct(event) {
  event.preventDefault();
  const id = document.getElementById('prodId').value.trim();
  const name = document.getElementById('prodName').value.trim();
  const category = document.getElementById('prodCategory').value;
  const price = document.getElementById('prodPrice').value;
  const original_price = document.getElementById('prodOriginalPrice').value || price;
  const tag = document.getElementById('prodTag').value || 'New Arrival';
  const image = document.getElementById('prodImage').value || 'images/patola_1.png';
  const description = document.getElementById('prodDesc').value || name;

  try {
    const res = await fetch(`${API_BASE}/admin/products`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id, name, category, price, original_price, tag, image, description })
    });
    const data = await res.json();
    if (res.ok) {
      alert(data.message || 'Product saved to phpMyAdmin DB!');
      closeAddProductModal();
      document.getElementById('addProductForm').reset();
      fetchProducts();
      fetchRawDatabase();
    } else {
      alert('Error adding product: ' + data.error);
    }
  } catch (err) {
    alert('Failed to connect to backend server: ' + err.message);
  }
}
