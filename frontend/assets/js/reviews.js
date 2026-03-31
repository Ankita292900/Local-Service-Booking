// Configuration
const REVIEWS_API = 'http://localhost:5000/api/reviews';

// Fetch Reviews for a Service
async function loadReviews(serviceId) {
    try {
        const response = await fetch(`${REVIEWS_API}/service/${serviceId}`);
        const data = await response.json();
        const container = document.getElementById('reviewsContainer');
        
        if (data.success && data.data.length > 0) {
            renderReviews(data.data, container);
        } else {
            container.innerHTML = '<div class="text-center py-4"><p class="text-muted small">No reviews yet for this service.</p></div>';
        }
    } catch (err) {
        console.error('Fetch error:', err);
    }
}

// Rendering Reviews
function renderReviews(reviews, container) {
    if (!container) return;
    container.innerHTML = '';
    
    reviews.forEach((review, index) => {
        const date = new Date(review.createdAt).toLocaleDateString(undefined, {
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });
        
        // Generate stars
        let starsHtml = '';
        for (let i = 1; i <= 5; i++) {
            starsHtml += `<i class="${i <= review.rating ? 'fas' : 'far'} fa-star text-warning small me-1"></i>`;
        }

        const card = document.createElement('div');
        card.className = 'card border-0 shadow-sm rounded-4 mb-3 animate-up';
        card.style.animationDelay = `${index * 0.1}s`;
        
        card.innerHTML = `
            <div class="card-body p-4 bg-white">
                <div class="d-flex justify-content-between align-items-center mb-3">
                    <div class="d-flex align-items-center">
                        <div class="avatar-sm bg-primary bg-opacity-10 text-primary rounded-circle d-flex align-items-center justify-content-center me-3" style="width: 42px; height: 42px;">
                            <span class="fw-bold">${review.user.name.charAt(0)}</span>
                        </div>
                        <div>
                            <h6 class="fw-bold mb-0">${review.user.name}</h6>
                            <span class="text-muted extra-small">${date}</span>
                        </div>
                    </div>
                    <div class="stars-group">
                        ${starsHtml}
                    </div>
                </div>
                <p class="text-muted mb-0 small opacity-75">${review.comment}</p>
            </div>
        `;
        container.appendChild(card);
    });
}

// Submit Review Action
async function submitReview(reviewData) {
    const token = localStorage.getItem('token');
    if (!token) return false;

    try {
        const response = await fetch(REVIEWS_API, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            },
            body: JSON.stringify(reviewData)
        });
        
        const data = await response.json();
        if (data.success) {
            // Optional: Show a nice toast here instead of alert
            location.reload();
            return true;
        } else {
            console.error('Error:', data.message);
            return false;
        }
    } catch (err) {
        console.error('Submission Error:', err);
        return false;
    }
}


// Star UI Helper (for the modal)
function initStarRating() {
    const stars = document.querySelectorAll('.star-input i');
    stars.forEach(star => {
        star.addEventListener('click', (e) => {
            const value = e.target.getAttribute('data-value');
            document.getElementById('selectedRating').value = value;
            stars.forEach(s => {
                if (s.getAttribute('data-value') <= value) {
                    s.classList.remove('far');
                    s.classList.add('fas', 'text-warning');
                } else {
                    s.classList.remove('fas', 'text-warning');
                    s.classList.add('far');
                }
            });
        });
    });
}
