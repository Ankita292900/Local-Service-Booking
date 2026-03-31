// Configuration
const ADMIN_API = 'http://localhost:5000/api/admin';
const SERVICES_API = 'http://localhost:5000/api/services';
const BOOKINGS_API = 'http://localhost:5000/api/bookings';

// Load Dashboard Stats
async function loadDashboardStats() {
    const token = localStorage.getItem('token');
    try {
        const response = await fetch(`${ADMIN_API}/stats`, {
            headers: { 'Authorization': `Bearer ${token}` }
        });
        const data = await response.json();
        
        if (data.success) {
            document.getElementById('totalUsers').innerText = data.data.totalUsers;
            document.getElementById('totalBookings').innerText = data.data.totalBookings;
            document.getElementById('totalRevenue').innerText = `₹${data.data.revenue}`;
            document.getElementById('activeServices').innerText = data.data.activeServices;
            
            renderRecentBookings(data.data.recentBookings);
        }
    } catch (err) {
        console.error('Stats Error:', err);
    }
}

// Render Recent Bookings Table (Dashboard)
function renderRecentBookings(bookings) {
    const container = document.getElementById('recentBookingsTable');
    if (!container) return;
    container.innerHTML = '';
    
    if (bookings.length === 0) {
        container.innerHTML = '<tr><td colspan="6" class="text-center py-4 text-muted">No recent bookings.</td></tr>';
        return;
    }

    bookings.forEach(booking => {
        const statusClass = `status-${booking.status.toLowerCase()}`;
        const row = document.createElement('tr');
        row.innerHTML = `
            <td class="px-4 py-3"><span class="fw-bold text-accent small">#${booking._id.slice(-6).toUpperCase()}</span></td>
            <td class="py-3">
                <div class="d-flex align-items-center">
                    <div class="avatar-sm bg-light text-primary rounded-circle me-3 d-flex align-items-center justify-content-center" style="width: 32px; height: 32px;">
                        <i class="fas fa-user small"></i>
                    </div>
                    <span class="fw-semibold">${booking.user.name}</span>
                </div>
            </td>
            <td class="py-3 text-muted small">${booking.service.title}</td>
            <td class="py-3 text-muted small">${new Date(booking.bookingDate).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })}</td>
            <td class="py-3"><span class="badge-status ${statusClass} x-small">${booking.status}</span></td>
            <td class="px-4 py-3 text-end fw-bold text-primary">₹${booking.totalAmount}</td>
        `;
        container.appendChild(row);
    });
}

// Manage Services Page
async function loadManageServices() {
    try {
        const response = await fetch(SERVICES_API);
        const data = await response.json();
        const container = document.getElementById('manageServicesTable');
        
        if (data.success) {
            container.innerHTML = '';
            if (data.data.length === 0) {
                container.innerHTML = '<tr><td colspan="5" class="text-center py-5 text-muted">No services found. Add your first service!</td></tr>';
                return;
            }

            data.data.forEach(service => {
                const row = document.createElement('tr');
                row.innerHTML = `
                    <td class="px-4 py-3">
                        <div class="d-flex align-items-center">
                            <img src="${service.image || 'https://via.placeholder.com/40'}" class="rounded-3 me-3" width="40" height="40" style="object-fit: cover;">
                            <span class="fw-bold">${service.title}</span>
                        </div>
                    </td>
                    <td class="py-3 text-muted"><span class="badge bg-light text-dark text-capitalize px-3 rounded-pill small border">${service.category}</span></td>
                    <td class="py-3 fw-semibold text-primary">₹${service.price}<span class="text-muted small">/hr</span></td>
                    <td class="py-3 text-muted small font-italic">${service.providerName}</td>
                    <td class="px-4 py-3 text-end">
                        <div class="btn-group">
                            <button class="btn btn-sm btn-white shadow-sm me-2 border" onclick="editService('${service._id}')" title="Edit Service">
                                <i class="fas fa-pen-to-square text-primary"></i>
                            </button>
                            <button class="btn btn-sm btn-white shadow-sm border" onclick="deleteService('${service._id}')" title="Delete Service">
                                <i class="fas fa-trash-can text-danger"></i>
                            </button>
                        </div>
                    </td>
                `;
                container.appendChild(row);
            });
        }
    } catch (err) {
        console.error('Fetch Error:', err);
    }
}

// Manage Bookings Page
async function loadManageBookings() {
    const token = localStorage.getItem('token');
    try {
        const response = await fetch(BOOKINGS_API, {
            headers: { 'Authorization': `Bearer ${token}` }
        });
        const data = await response.json();
        const container = document.getElementById('manageBookingsTable');
        
        if (data.success) {
            container.innerHTML = '';
            if (data.data.length === 0) {
                container.innerHTML = '<tr><td colspan="5" class="text-center py-5 text-muted">No bookings found in the system.</td></tr>';
                return;
            }

            data.data.forEach(booking => {
                const statusClass = `status-${booking.status.toLowerCase()}`;
                const row = document.createElement('tr');
                row.innerHTML = `
                    <td class="px-4 py-3">
                        <span class="fw-bold d-block">${booking.user.name}</span>
                        <span class="text-muted extra-small">${booking.user._id.slice(-8).toUpperCase()}</span>
                    </td>
                    <td class="py-3 small text-muted">${booking.service.title}</td>
                    <td class="py-3 small text-muted">${new Date(booking.bookingDate).toLocaleDateString()} at ${booking.timeSlot}</td>
                    <td class="py-3">
                        <div class="d-flex align-items-center gap-2">
                            <span class="badge-status ${statusClass} x-small me-2" id="status-badge-${booking._id}">${booking.status}</span>
                            <select class="form-select form-select-sm border-0 bg-light shadow-sm rounded-pill px-3" style="width: auto; min-width: 130px;" onchange="updateBookingStatus('${booking._id}', this.value)">
                                <option value="pending" ${booking.status === 'pending' ? 'selected' : ''}>Pending</option>
                                <option value="confirmed" ${booking.status === 'confirmed' ? 'selected' : ''}>Confirmed</option>
                                <option value="completed" ${booking.status === 'completed' ? 'selected' : ''}>Completed</option>
                                <option value="cancelled" ${booking.status === 'cancelled' ? 'selected' : ''}>Cancelled</option>
                            </select>
                        </div>
                    </td>
                    <td class="px-4 py-3 text-end fw-bold text-primary">₹${booking.totalAmount}</td>
                `;
                container.appendChild(row);
            });
        }
    } catch (err) {
        console.error('Fetch Error:', err);
    }
}


// Update Booking Status
async function updateBookingStatus(id, status) {
    const token = localStorage.getItem('token');
    try {
        const response = await fetch(`${BOOKINGS_API}/${id}/status`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            },
            body: JSON.stringify({ status })
        });
        const data = await response.json();
        if (data.success) {
            alert('Status updated successfully');
        } else {
            alert(data.message || 'Update failed');
        }
    } catch (err) {
        console.error('Update Error:', err);
    }
}

// CRUD Operations for Services
async function saveService(serviceData, id = null) {
    const token = localStorage.getItem('token');
    const url = id ? `${SERVICES_API}/${id}` : SERVICES_API;
    const method = id ? 'PUT' : 'POST';

    try {
        const response = await fetch(url, {
            method: method,
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            },
            body: JSON.stringify(serviceData)
        });
        const data = await response.json();
        if (data.success) {
            alert('Service saved successfully');
            location.reload();
        } else {
            alert(data.message || 'Save failed');
        }
    } catch (err) {
        console.error('Save Error:', err);
    }
}

async function deleteService(id) {
    if (!confirm('Are you sure you want to delete this service?')) return;
    const token = localStorage.getItem('token');
    try {
        const response = await fetch(`${SERVICES_API}/${id}`, {
            method: 'DELETE',
            headers: { 'Authorization': `Bearer ${token}` }
        });
        const data = await response.json();
        if (data.success) {
            alert('Service deleted');
            loadManageServices();
        }
    } catch (err) {
        console.error('Delete Error:', err);
    }
}
