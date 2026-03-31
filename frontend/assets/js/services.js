// Configuration
const SERVICES_API = 'http://localhost:5000/api/services';

// Load Featured Services for Homepage
async function loadFeaturedServices() {
    try {
        const response = await fetch(`${SERVICES_API}?limit=3`);
        const data = await response.json();
        const container = document.getElementById('featuredServices');
        
        if (data.success && data.data.length > 0) {
            renderServiceCards(data.data, container);
        } else {
            container.innerHTML = '<div class="col-12 text-center py-5"><p class="text-muted">No services found.</p></div>';
        }
    } catch (err) {
        console.error('Fetch error:', err);
    }
}

// Load All Services with Filters
async function loadAllServices(filters = {}) {
    try {
        const queryParams = new URLSearchParams(filters).toString();
        const response = await fetch(`${SERVICES_API}?${queryParams}`);
        const data = await response.json();
        const container = document.getElementById('servicesGrid');
        
        if (data.success) {
            renderServiceCards(data.data, container);
            document.getElementById('resultsCount').innerText = `${data.data.length} services available`;
        } else {
            container.innerHTML = '<div class="col-12 text-center py-5"><p class="text-muted">No services matching your criteria.</p></div>';
        }
    } catch (err) {
        console.error('Fetch error:', err);
    }
}

// Render Service Cards Helper
function renderServiceCards(services, container) {
    if (!container) return;
    container.innerHTML = '';
    
    services.forEach((service, index) => {
        const card = document.createElement('div');
        card.className = 'col-md-6 col-lg-4 animate-up';
        card.style.animationDelay = `${(index % 3) * 0.1}s`;
        
        card.innerHTML = `
            <div class="service-card h-100 border-0">
                <div class="position-relative overflow-hidden">
                    <img src="${service.image || 'https://images.unsplash.com/photo-1581094794329-c8112a89af12?q=80&w=800'}" 
                         class="service-img" 
                         alt="${service.title}"
                         onerror="this.onerror=null; this.src='https://images.unsplash.com/photo-1454165205744-3b78555e5572?q=80&w=800';">
                    <div class="position-absolute top-0 start-0 m-3">
                        <span class="service-badge shadow-sm">${service.category}</span>
                    </div>
                </div>
                <div class="p-4 bg-white">
                    <div class="d-flex justify-content-between align-items-center mb-3">
                        <div class="d-flex align-items-center">
                            <i class="fas fa-star text-warning me-1 small"></i>
                            <span class="fw-bold small">${service.rating ? service.rating.toFixed(1) : '5.0'}</span>
                            <span class="text-muted small ms-1">(${service.reviewCount || 0})</span>
                        </div>
                        <div class="text-primary fw-bold">
                            ₹${service.price}<span class="text-muted small fw-normal">/hr</span>
                        </div>
                    </div>
                    <h5 class="fw-bold mb-3">${service.title}</h5>
                    <p class="text-muted small mb-4 line-clamp-2">${service.description || 'Professional home service expertise.'}</p>
                    <div class="d-grid">
                        <a href="service-detail.html?id=${service._id}" class="btn btn-primary rounded-pill">View Details</a>
                    </div>
                </div>
            </div>
        `;
        container.appendChild(card);
    });
}


// Load Single Service Detail
async function loadServiceDetail(id) {
    try {
        const response = await fetch(`${SERVICES_API}/${id}`);
        const data = await response.json();
        
        if (data.success) {
            renderServiceDetail(data.data);
        } else {
            alert('Service not found');
            window.location.href = 'services.html';
        }
    } catch (err) {
        console.error('Fetch error:', err);
    }
}

function renderServiceDetail(service) {
    document.getElementById('serviceTitle').innerText = service.title;
    document.getElementById('serviceCategory').innerText = service.category;
    document.getElementById('servicePrice').innerText = `₹${service.price}/hr`;
    document.getElementById('serviceRating').innerText = service.rating || '4.5';
    document.getElementById('serviceReviewsCount').innerText = `(${service.reviewCount || 0} reviews)`;
    document.getElementById('serviceProvider').innerText = service.providerName;
    document.getElementById('serviceDescription').innerText = service.description;
    document.getElementById('serviceImage').src = service.image || 'https://via.placeholder.com/800x400';
}
