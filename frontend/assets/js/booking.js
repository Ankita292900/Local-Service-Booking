// Configuration
const BOOKINGS_API = 'http://localhost:5000/api/bookings';

// Create New Booking
async function createBooking(bookingData) {
    const token = localStorage.getItem('token');
    
    if (!token) {
        alert('Please login to book a service');
        window.location.href = 'login.html';
        return;
    }

    try {
        const response = await fetch(BOOKINGS_API, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            },
            body: JSON.stringify(bookingData)
        });

        const data = await response.json();
        if (data.success) {
            alert('Booking created successfully! Redirecting to your bookings...');
            window.location.href = 'my-bookings.html';
        } else {
            alert(data.message || 'Booking failed');
        }
    } catch (err) {
        console.error('Booking error:', err);
        alert('Something went wrong. Please check your connection.');
    }
}

// Fetch User's Own Bookings
async function loadMyBookings() {
    const token = localStorage.getItem('token');
    if (!token) return;

    try {
        const response = await fetch(`${BOOKINGS_API}/my`, {
            headers: { 'Authorization': `Bearer ${token}` }
        });
        const data = await response.json();
        const container = document.getElementById('myBookingsGrid');
        
        if (data.success && data.data.length > 0) {
            renderBookingCards(data.data, container);
        } else {
            container.innerHTML = `
                <div class="col-12 text-center py-5 animate-up">
                    <div class="mb-4">
                        <i class="fas fa-calendar-times display-1 text-muted opacity-25"></i>
                    </div>
                    <h4 class="fw-bold">No bookings found</h4>
                    <p class="text-muted">You haven't booked any services yet.</p>
                    <a href="services.html" class="btn btn-primary mt-3 px-5 rounded-pill">Browse Services</a>
                </div>
            `;
        }
    } catch (err) {
        console.error('Fetch error:', err);
    }
}

// Render User Booking Cards
function renderBookingCards(bookings, container) {
    if (!container) return;
    container.innerHTML = '';
    
    bookings.forEach((booking, index) => {
        const statusClass = `status-${booking.status.toLowerCase()}`;
        const card = document.createElement('div');
        card.className = 'col-md-6 col-lg-4 animate-up';
        card.style.animationDelay = `${(index % 3) * 0.1}s`;
        
        card.innerHTML = `
            <div class="booking-card h-100 shadow-sm">
                <div class="booking-card-header">
                    <span class="x-small text-uppercase fw-bold text-muted letter-spacing-1">Order #${booking._id.slice(-6).toUpperCase()}</span>
                    <span class="badge-status ${statusClass} x-small">${booking.status}</span>
                </div>
                <div class="booking-card-body">
                    <h5 class="fw-bold mb-3 text-dark">${booking.service.title}</h5>
                    <div class="mb-4">
                        <div class="booking-info-item small text-muted">
                            <i class="fas fa-calendar-day"></i> 
                            <span>${new Date(booking.bookingDate).toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric' })}</span>
                        </div>
                        <div class="booking-info-item small text-muted">
                            <i class="fas fa-clock"></i> 
                            <span>${booking.timeSlot}</span>
                        </div>
                        <div class="booking-info-item small text-muted">
                            <i class="fas fa-map-marker-alt"></i> 
                            <span class="text-truncate">${booking.address}</span>
                        </div>
                    </div>
                    
                    <div class="d-flex justify-content-between align-items-center pt-3 border-top">
                        <div>
                            <span class="extra-small text-uppercase text-secondary fw-bold opacity-50">Amount Paid</span>
                            <h5 class="text-primary fw-bold mb-0">₹${booking.totalAmount}</h5>
                        </div>
                        <div class="d-flex gap-2">
                            ${booking.status === 'pending' ? `<button class="btn btn-outline-danger btn-sm rounded-pill px-3" onclick="cancelBooking('${booking._id}')"><i class="fas fa-times me-1"></i> Cancel</button>` : ''}
                            ${booking.status === 'completed' ? `<button class="btn btn-primary btn-sm rounded-pill px-3 shadow-sm" onclick="openReviewModal('${booking._id}', '${booking.service._id}')"><i class="fas fa-star me-1"></i> Review</button>` : ''}
                            ${booking.status === 'confirmed' ? `<span class="badge bg-success-subtle text-success small rounded-pill px-3 py-2 border border-success-subtle"><i class="fas fa-check-circle me-1"></i> Confirmed</span>` : ''}
                        </div>
                    </div>
                </div>
            </div>
        `;
        container.appendChild(card);
    });
}



// Cancel Booking
async function cancelBooking(id) {
    if (!confirm('Are you sure you want to cancel this booking?')) return;
    
    const token = localStorage.getItem('token');
    try {
        const response = await fetch(`${BOOKINGS_API}/${id}`, {
            method: 'DELETE',
            headers: { 'Authorization': `Bearer ${token}` }
        });
        const data = await response.json();
        if (data.success) {
            alert('Booking cancelled successfully');
            loadMyBookings();
        } else {
            alert(data.message || 'Cancellation failed');
        }
    } catch (err) {
        console.error('Cancel Error:', err);
    }
}
