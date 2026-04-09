const BASE_URL = 'http://localhost:3000/api';

const content = document.getElementById('content');
const modal = document.getElementById('modal');
const modalTitle = document.getElementById('modal-title');
const modalForm = document.getElementById('modal-form');
const formFields = document.getElementById('form-fields');
const closeModal = document.getElementById('close-modal');

let currentResource = '';
let editingId = null;

// Helper to escape JSON for HTML attributes
function escapeJSON(obj) {
    return JSON.stringify(obj).replace(/"/g, '&quot;');
}

// Navigation
document.getElementById('nav-dashboard').addEventListener('click', (e) => { e.preventDefault(); window.loadDashboard(); });
document.getElementById('nav-customers').addEventListener('click', (e) => { e.preventDefault(); window.loadCustomers(); });
document.getElementById('nav-products').addEventListener('click', (e) => { e.preventDefault(); window.loadProducts(); });
document.getElementById('nav-orders').addEventListener('click', (e) => { e.preventDefault(); window.loadOrders(); });

closeModal.addEventListener('click', () => modal.style.display = 'none');

// Helper to fetch data
async function request(endpoint, options = {}) {
    try {
        const res = await fetch(`${BASE_URL}${endpoint}`, {
            headers: { 'Content-Type': 'application/json' },
            ...options
        });
        const data = await res.json();
        if (!res.ok) throw new Error(data.message || data.error || 'Request failed');
        return data;
    } catch (err) {
        console.error(err);
        alert(`Error: ${err.message}`);
        return null;
    }
}

window.loadDashboard = async function() {
    const [customers, products, orders] = await Promise.all([
        request('/customers'),
        request('/products'),
        request('/orders')
    ]);
    
    content.innerHTML = `
        <h2 style="margin-bottom: 24px;">Dashboard</h2>
        <div class="stats">
            <div class="stat-card">
                <i class="fas fa-users"></i>
                <h3>${customers?.length || 0}</h3>
                <p>Total Customers</p>
            </div>
            <div class="stat-card">
                <i class="fas fa-box"></i>
                <h3>${products?.length || 0}</h3>
                <p>Total Products</p>
            </div>
            <div class="stat-card">
                <i class="fas fa-shopping-cart"></i>
                <h3>${orders?.length || 0}</h3>
                <p>Total Orders</p>
            </div>
        </div>
    `;
}

// --- RESOURCE LOADERS ---

window.loadCustomers = async function() {
    currentResource = 'customers';
    const data = await request('/customers') || [];
    renderTable('Customers', ['Name', 'Email', 'Phone'], data.map(c => ({
        id: c.id,
        cols: [`${c.first_name} ${c.last_name}`, c.email, c.phone || '-'],
        raw: c
    })), window.openCustomerForm);
}

window.loadProducts = async function() {
    currentResource = 'products';
    const data = await request('/products') || [];
    renderTable('Products', ['Name', 'Price'], data.map(p => ({
        id: p.id,
        cols: [p.name, `₱${p.price}`],
        raw: p
    })), window.openProductForm);
}

window.loadInventory = async function() {
    currentResource = 'inventory';
    const data = await request('/inventory') || [];
    renderTable('Inventory', ['Product', 'Quantity', 'Location'], data.map(i => ({
        id: i.id,
        cols: [i.product_name, i.quantity_available, i.warehouse_location || '-'],
        raw: i
    })), window.openInventoryForm);
}

window.loadOrders = async function() {
    currentResource = 'orders';
    const data = await request('/orders') || [];
    renderTable('Orders', ['ID', 'Customer', 'Date', 'Status', 'Total'], data.map(o => ({
        id: o.id,
        cols: [o.id, `${o.first_name} ${o.last_name}`, new Date(o.order_date).toLocaleDateString(), o.status, `₱${o.total_amount}`],
        raw: o
    })), window.openOrderForm);
}

window.loadPayments = async function() {
    currentResource = 'payments';
    const data = await request('/payments') || [];
    renderTable('Payments', ['Order ID', 'Method', 'Status', 'Amount'], data.map(p => ({
        id: p.id,
        cols: [p.order_id, p.payment_method, p.status, `₱${p.amount}`],
        raw: p
    })), window.openPaymentForm);
}

window.loadShipments = async function() {
    currentResource = 'shipments';
    const data = await request('/shipments') || [];
    renderTable('Shipments', ['Order ID', 'Tracking #', 'Carrier', 'Date'], data.map(s => ({
        id: s.id,
        cols: [s.order_id, s.tracking_number, s.carrier, new Date(s.shipped_at).toLocaleDateString()],
        raw: s
    })), window.openShipmentForm);
}

window.loadUsers = async function() {
    currentResource = 'users';
    const data = await request('/users') || [];
    renderTable('Users', ['Email', 'Role'], data.map(u => ({
        id: u.id,
        cols: [u.email, u.role],
        raw: u
    })), window.openUserForm);
}

// --- TABLE RENDERER ---
function renderTable(title, headers, rows, openFormFn) {
    const addBtnHtml = openFormFn && currentResource !== 'orders' 
        ? `<button class="btn btn-primary" onclick="window.${openFormFn.name}()">+ Add ${title.slice(0, -1)}</button>` 
        : '';

    content.innerHTML = `
        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 20px;">
            <h2>${title}</h2>
            ${addBtnHtml}
        </div>
        <table>
            <thead>
                <tr>
                    ${headers.map(h => `<th>${h}</th>`).join('')}
                    <th style="text-align: right;">Actions</th>
                </tr>
            </thead>
            <tbody>
                ${rows.map(r => `
                    <tr>
                        ${r.cols.map(c => `<td>${c}</td>`).join('')}
                        <td style="text-align: right;">
                            ${openFormFn ? `<button class="btn" onclick="window.${openFormFn.name}(${escapeJSON(r.raw)})"><i class="fas fa-edit"></i></button>` : ''}
                            <button class="btn btn-danger" onclick="window.deleteItem('${currentResource}', ${r.id})"><i class="fas fa-trash"></i></button>
                        </td>
                    </tr>
                `).join('')}
            </tbody>
        </table>
    `;
}

// --- FORM OPENERS ---

window.openCustomerForm = function openCustomerForm(c = null) {
    editingId = c ? c.id : null;
    modalTitle.innerText = editingId ? 'Edit Customer' : 'Add Customer';
    formFields.innerHTML = `
        <div class="form-group"><label>First Name</label><input type="text" id="first_name" required value="${c?.first_name || ''}"></div>
        <div class="form-group"><label>Last Name</label><input type="text" id="last_name" required value="${c?.last_name || ''}"></div>
        <div class="form-group"><label>Email</label><input type="email" id="email" required value="${c?.email || ''}"></div>
        <div class="form-group"><label>Phone</label><input type="text" id="phone" value="${c?.phone || ''}"></div>
    `;
    modal.style.display = 'flex';
};

window.openProductForm = function openProductForm(p = null) {
    editingId = p ? p.id : null;
    modalTitle.innerText = editingId ? 'Edit Product' : 'Add Product';
    formFields.innerHTML = `
        <div class="form-group"><label>Name</label><input type="text" id="name" required value="${p?.name || ''}"></div>
        <div class="form-group"><label>Price</label><input type="number" step="0.01" id="price" required value="${p?.price || ''}"></div>
        <div class="form-group"><label>Category ID</label><input type="number" id="category_id" value="${p?.category_id || ''}"></div>
    `;
    modal.style.display = 'flex';
};

window.openInventoryForm = function openInventoryForm(i = null) {
    editingId = i ? i.id : null;
    if (!editingId) return alert('Inventory must be linked to a product.');
    modalTitle.innerText = 'Update Inventory';
    formFields.innerHTML = `
        <div class="form-group"><label>Quantity</label><input type="number" id="quantity_available" required value="${i.quantity_available}"></div>
        <div class="form-group"><label>Warehouse Location</label><input type="text" id="warehouse_location" value="${i.warehouse_location || ''}"></div>
    `;
    modal.style.display = 'flex';
};

window.openOrderForm = function openOrderForm(o = null) {
    editingId = o ? o.id : null;
    modalTitle.innerText = editingId ? 'Edit Order' : 'Add Order';
    if (!editingId) return alert('Order creation is handled elsewhere.');
    formFields.innerHTML = `
        <div class="form-group"><label>Status</label>
            <select id="status">
                <option value="pending" ${o.status === 'pending' ? 'selected' : ''}>Pending</option>
                <option value="processed" ${o.status === 'processed' ? 'selected' : ''}>Processed</option>
                <option value="shipped" ${o.status === 'shipped' ? 'selected' : ''}>Shipped</option>
                <option value="delivered" ${o.status === 'delivered' ? 'selected' : ''}>Delivered</option>
                <option value="cancelled" ${o.status === 'cancelled' ? 'selected' : ''}>Cancelled</option>
            </select>
        </div>
        <div class="form-group"><label>Total Amount</label><input type="number" step="0.01" id="total_amount" value="${o.total_amount}"></div>
    `;
    modal.style.display = 'flex';
};

window.openPaymentForm = function openPaymentForm(p = null) {
    editingId = p ? p.id : null;
    modalTitle.innerText = editingId ? 'Edit Payment' : 'Add Payment';
    formFields.innerHTML = `
        <div class="form-group"><label>Order ID</label><input type="number" id="order_id" required value="${p?.order_id || ''}"></div>
        <div class="form-group"><label>Payment Method</label><input type="text" id="payment_method" value="${p?.payment_method || ''}"></div>
        <div class="form-group"><label>Status</label>
            <select id="status">
                <option value="pending" ${p?.status === 'pending' ? 'selected' : ''}>Pending</option>
                <option value="completed" ${p?.status === 'completed' ? 'selected' : ''}>Completed</option>
                <option value="failed" ${p?.status === 'failed' ? 'selected' : ''}>Failed</option>
            </select>
        </div>
        <div class="form-group"><label>Amount</label><input type="number" step="0.01" id="amount" required value="${p?.amount || ''}"></div>
    `;
    modal.style.display = 'flex';
};

window.openShipmentForm = function openShipmentForm(s = null) {
    editingId = s ? s.id : null;
    modalTitle.innerText = editingId ? 'Edit Shipment' : 'Add Shipment';
    formFields.innerHTML = `
        <div class="form-group"><label>Order ID</label><input type="number" id="order_id" required value="${s?.order_id || ''}"></div>
        <div class="form-group"><label>Tracking Number</label><input type="text" id="tracking_number" value="${s?.tracking_number || ''}"></div>
        <div class="form-group"><label>Carrier</label><input type="text" id="carrier" value="${s?.carrier || ''}"></div>
    `;
    modal.style.display = 'flex';
};

window.openUserForm = function openUserForm(u = null) {
    editingId = u ? u.id : null;
    modalTitle.innerText = editingId ? 'Edit User' : 'Add User';
    formFields.innerHTML = `
        <div class="form-group"><label>Email</label><input type="email" id="email" required value="${u?.email || ''}"></div>
        <div class="form-group"><label>Password</label><input type="password" id="password_hash" required></div>
        <div class="form-group"><label>Role</label><select id="role"><option value="user">User</option><option value="admin">Admin</option></select></div>
    `;
    modal.style.display = 'flex';
};


// --- CRUD OPERATIONS ---

modalForm.onsubmit = async (e) => {
    e.preventDefault();
    const data = {};
    formFields.querySelectorAll('input, select').forEach(el => {
        if (el.id) {
            // Handle numeric fields that should be null if empty
            if (el.type === 'number' && el.value === '') {
                data[el.id] = null;
            } else {
                data[el.id] = el.value;
            }
        }
    });

    const method = editingId ? 'PUT' : 'POST';
    const endpoint = editingId ? `/${currentResource}/${editingId}` : `/${currentResource}`;

    if (await request(endpoint, { method, body: JSON.stringify(data) })) {
        modal.style.display = 'none';
        const resourceName = currentResource.charAt(0).toUpperCase() + currentResource.slice(1);
        if (window[`load${resourceName}`]) {
            window[`load${resourceName}`]();
        } else {
            window.location.reload();
        }
    }
};

window.deleteItem = async function deleteItem(resource, id) {
    if (confirm(`Delete this ${resource.slice(0, -1)}?`)) {
        if (await request(`/${resource}/${id}`, { method: 'DELETE' })) {
            const resourceName = resource.charAt(0).toUpperCase() + resource.slice(1);
            if (window[`load${resourceName}`]) {
                window[`load${resourceName}`]();
            } else {
                window.location.reload();
            }
        }
    }
};

window.loadDashboard();
