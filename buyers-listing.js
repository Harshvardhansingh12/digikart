// DigiKart Buyers Listing JavaScript

class BuyersListing {
    constructor() {
        this.apiUrl = '/api';
        this.currentUser = null;
        this.listings = [];
        this.categories = [];
        this.currentPage = 1;
        this.totalPages = 1;
        this.filters = {
            search: '',
            category: '',
            game: '',
            platform: '',
            minPrice: '',
            maxPrice: '',
            sort: 'newest'
        };
        this.init();
    }

    init() {
        this.checkAuth();
        this.loadCategories();
        this.loadListings();
        this.setupEventListeners();
        this.initializeParticles();
        this.parseURLParams();
    }

    parseURLParams() {
        const urlParams = new URLSearchParams(window.location.search);
        if (urlParams.get('category')) {
            this.filters.category = urlParams.get('category');
        }
        if (urlParams.get('search')) {
            this.filters.search = urlParams.get('search');
            document.querySelector('.search-box input').value = this.filters.search;
        }
    }

    async checkAuth() {
        const token = localStorage.getItem('digikart_token');
        if (token) {
            try {
                const response = await fetch(`${this.apiUrl}/auth/me`, {
                    headers: { 'Authorization': `Bearer ${token}` }
                });

                if (response.ok) {
                    const data = await response.json();
                    this.currentUser = data.user;
                    this.updateAuthUI();
                }
            } catch (error) {
                console.error('Auth check failed:', error);
            }
        }
    }

    updateAuthUI() {
        if (this.currentUser) {
            document.getElementById('loginBtn').style.display = 'none';
            document.getElementById('signupBtn').style.display = 'none';
            document.getElementById('userMenu').style.display = 'flex';
            
            document.getElementById('userName').textContent = this.currentUser.username;
            document.getElementById('userAvatar').src = this.currentUser.profile?.avatar || 
                `https://ui-avatars.com/api/?name=${this.currentUser.username}&background=6e44ff&color=fff`;
        } else {
            document.getElementById('loginBtn').style.display = 'inline-block';
            document.getElementById('signupBtn').style.display = 'inline-block';
            document.getElementById('userMenu').style.display = 'none';
        }
    }

    async loadCategories() {
        try {
            const response = await fetch(`${this.apiUrl}/categories`);
            if (response.ok) {
                this.categories = await response.json();
                this.populateCategoryFilter();
            }
        } catch (error) {
            console.error('Failed to load categories:', error);
        }
    }

    populateCategoryFilter() {
        const categorySelect = document.querySelector('#categoryFilter');
        if (categorySelect) {
            categorySelect.innerHTML = '<option value="">All Categories</option>';
            this.categories.forEach(category => {
                const option = document.createElement('option');
                option.value = category.slug;
                option.textContent = category.name;
                if (category.slug === this.filters.category) {
                    option.selected = true;
                }
                categorySelect.appendChild(option);
            });
        }
    }

    async loadListings() {
        try {
            this.showLoadingState();
            
            const queryParams = new URLSearchParams();
            Object.keys(this.filters).forEach(key => {
                if (this.filters[key]) {
                    queryParams.append(key, this.filters[key]);
                }
            });
            queryParams.append('page', this.currentPage);
            queryParams.append('limit', 12);

            const response = await fetch(`${this.apiUrl}/listings?${queryParams}`);
            
            if (response.ok) {
                const data = await response.json();
                this.listings = data.listings;
                this.totalPages = data.pagination.pages;
                this.renderListings();
                this.updatePagination();
            } else {
                this.showError('Failed to load listings');
            }
        } catch (error) {
            console.error('Failed to load listings:', error);
            this.showError('Failed to load listings. Please try again.');
        } finally {
            this.hideLoadingState();
        }
    }

    renderListings() {
        const grid = document.querySelector('.listings-grid');
        grid.innerHTML = '';

        if (this.listings.length === 0) {
            grid.innerHTML = `
                <div class="no-listings">
                    <i class="fas fa-search"></i>
                    <h3>No listings found</h3>
                    <p>Try adjusting your search filters or browse different categories.</p>
                </div>
            `;
            return;
        }

        this.listings.forEach(listing => {
            const listingCard = this.createListingCard(listing);
            grid.appendChild(listingCard);
        });

        // Add animation
        this.animateListings();
    }

    createListingCard(listing) {
        const card = document.createElement('div');
        card.className = 'listing-card';
        card.setAttribute('data-listing-id', listing._id);

        const primaryImage = listing.images?.find(img => img.isPrimary) || listing.images?.[0];
        const imageUrl = primaryImage?.url || 'https://via.placeholder.com/300x200?text=No+Image';

        card.innerHTML = `
            ${listing.badge ? `<span class="listing-badge">${listing.badge}</span>` : ''}
            <div class="listing-image-container">
                <img src="${imageUrl}" alt="${listing.title}" class="listing-image" loading="lazy">
                <div class="listing-overlay">
                    <button class="btn btn-primary view-details" data-id="${listing._id}">
                        View Details
                    </button>
                    ${this.currentUser ? `
                        <button class="btn btn-outline favorite-btn" data-id="${listing._id}">
                            <i class="fas fa-heart"></i>
                        </button>
                    ` : ''}
                </div>
            </div>
            <div class="listing-content">
                <h3 class="listing-title">${listing.title}</h3>
                <p class="listing-game">
                    <i class="fas fa-gamepad"></i> 
                    ${listing.game || listing.category?.name || 'Digital Service'}
                </p>
                ${listing.platform ? `
                    <p class="listing-platform">
                        <i class="fas fa-desktop"></i> ${listing.platform}
                    </p>
                ` : ''}
                <div class="listing-price">₹${listing.price.amount.toFixed(2)}</div>
                <div class="listing-meta">
                    <div class="seller-info">
                        <i class="fas fa-user"></i>
                        <span>${listing.seller?.username || 'Anonymous'}</span>
                        ${listing.seller?.seller?.rating ? `
                            <div class="rating">
                                <i class="fas fa-star"></i>
                                <span>${listing.seller.seller.rating.toFixed(1)}</span>
                            </div>
                        ` : ''}
                    </div>
                    <div class="listing-stats">
                        <span><i class="fas fa-eye"></i> ${listing.stats?.views || 0}</span>
                        <span><i class="fas fa-heart"></i> ${listing.stats?.favorites || 0}</span>
                    </div>
                </div>
                ${listing.tags && listing.tags.length > 0 ? `
                    <div class="listing-tags">
                        ${listing.tags.slice(0, 3).map(tag => `<span class="tag">${tag}</span>`).join('')}
                    </div>
                ` : ''}
            </div>
        `;

        return card;
    }

    animateListings() {
        const cards = document.querySelectorAll('.listing-card');
        cards.forEach((card, index) => {
            card.style.opacity = '0';
            card.style.transform = 'translateY(30px)';
            
            setTimeout(() => {
                card.style.transition = 'all 0.5s ease';
                card.style.opacity = '1';
                card.style.transform = 'translateY(0)';
            }, index * 100);
        });
    }

    setupEventListeners() {
        // Search functionality
        const searchInput = document.querySelector('.search-box input');
        if (searchInput) {
            searchInput.addEventListener('input', this.debounce((e) => {
                this.filters.search = e.target.value;
                this.currentPage = 1;
                this.loadListings();
            }, 500));
        }

        // Filter controls
        this.setupFilterControls();

        // Pagination
        this.setupPagination();

        // Listing interactions
        this.setupListingInteractions();

        // Auth modals
        this.setupAuthModals();
    }

    setupFilterControls() {
        // Category filter
        const categoryFilter = document.getElementById('categoryFilter');
        if (categoryFilter) {
            categoryFilter.addEventListener('change', (e) => {
                this.filters.category = e.target.value;
                this.currentPage = 1;
                this.loadListings();
            });
        }

        // Platform filter
        const platformFilter = document.getElementById('platformFilter');
        if (platformFilter) {
            platformFilter.addEventListener('change', (e) => {
                this.filters.platform = e.target.value;
                this.currentPage = 1;
                this.loadListings();
            });
        }

        // Price range filters
        const minPriceInput = document.getElementById('minPrice');
        const maxPriceInput = document.getElementById('maxPrice');
        
        if (minPriceInput && maxPriceInput) {
            const updatePriceFilter = this.debounce(() => {
                this.filters.minPrice = minPriceInput.value;
                this.filters.maxPrice = maxPriceInput.value;
                this.currentPage = 1;
                this.loadListings();
            }, 800);

            minPriceInput.addEventListener('input', updatePriceFilter);
            maxPriceInput.addEventListener('input', updatePriceFilter);
        }

        // Sort dropdown
        const sortSelect = document.getElementById('sortSelect');
        if (sortSelect) {
            sortSelect.addEventListener('change', (e) => {
                this.filters.sort = e.target.value;
                this.currentPage = 1;
                this.loadListings();
            });
        }

        // Apply filters button
        const applyFiltersBtn = document.querySelector('.apply-filters');
        if (applyFiltersBtn) {
            applyFiltersBtn.addEventListener('click', () => {
                this.currentPage = 1;
                this.loadListings();
                this.closeFilterMenu();
            });
        }
    }

    setupPagination() {
        document.addEventListener('click', (e) => {
            if (e.target.classList.contains('page-btn')) {
                const page = parseInt(e.target.textContent);
                if (!isNaN(page)) {
                    this.currentPage = page;
                    this.loadListings();
                    this.scrollToTop();
                }
            }

            if (e.target.classList.contains('prev-page')) {
                if (this.currentPage > 1) {
                    this.currentPage--;
                    this.loadListings();
                    this.scrollToTop();
                }
            }

            if (e.target.classList.contains('next-page')) {
                if (this.currentPage < this.totalPages) {
                    this.currentPage++;
                    this.loadListings();
                    this.scrollToTop();
                }
            }
        });
    }

    updatePagination() {
        const pagination = document.querySelector('.pagination');
        if (!pagination) return;

        pagination.innerHTML = '';

        // Previous button
        const prevBtn = document.createElement('button');
        prevBtn.className = `page-btn prev-page ${this.currentPage === 1 ? 'disabled' : ''}`;
        prevBtn.innerHTML = '<i class="fas fa-chevron-left"></i>';
        pagination.appendChild(prevBtn);

        // Page numbers
        const startPage = Math.max(1, this.currentPage - 2);
        const endPage = Math.min(this.totalPages, this.currentPage + 2);

        for (let i = startPage; i <= endPage; i++) {
            const pageBtn = document.createElement('button');
            pageBtn.className = `page-btn ${i === this.currentPage ? 'active' : ''}`;
            pageBtn.textContent = i;
            pagination.appendChild(pageBtn);
        }

        // Next button
        const nextBtn = document.createElement('button');
        nextBtn.className = `page-btn next-page ${this.currentPage === this.totalPages ? 'disabled' : ''}`;
        nextBtn.innerHTML = '<i class="fas fa-chevron-right"></i>';
        pagination.appendChild(nextBtn);
    }

    setupListingInteractions() {
        document.addEventListener('click', async (e) => {
            // View details
            if (e.target.classList.contains('view-details')) {
                const listingId = e.target.dataset.id;
                this.viewListingDetails(listingId);
            }

            // Favorite
            if (e.target.closest('.favorite-btn')) {
                const listingId = e.target.closest('.favorite-btn').dataset.id;
                await this.toggleFavorite(listingId);
            }

            // Buy now
            if (e.target.classList.contains('buy-now')) {
                const listingId = e.target.dataset.id;
                this.initiatePurchase(listingId);
            }
        });

        // Card hover effects
        document.addEventListener('mouseenter', (e) => {
            if (e.target.classList.contains('listing-card')) {
                e.target.style.transform = 'translateY(-10px)';
                e.target.style.boxShadow = '0 15px 30px rgba(110, 68, 255, 0.2)';
            }
        }, true);

        document.addEventListener('mouseleave', (e) => {
            if (e.target.classList.contains('listing-card')) {
                e.target.style.transform = 'translateY(0)';
                e.target.style.boxShadow = '0 5px 15px rgba(0, 0, 0, 0.1)';
            }
        }, true);
    }

    async viewListingDetails(listingId) {
        try {
            const response = await fetch(`${this.apiUrl}/listings/${listingId}`);
            if (response.ok) {
                const listing = await response.json();
                this.showListingModal(listing);
            }
        } catch (error) {
            console.error('Failed to load listing details:', error);
            this.showNotification('Failed to load listing details', 'error');
        }
    }

    showListingModal(listing) {
        const modal = document.createElement('div');
        modal.className = 'modal listing-modal';
        modal.innerHTML = `
            <div class="modal-content">
                <div class="modal-header">
                    <h3>${listing.title}</h3>
                    <span class="close">&times;</span>
                </div>
                <div class="modal-body">
                    <div class="listing-details">
                        <div class="listing-images">
                            ${listing.images && listing.images.length > 0 ? `
                                <img src="${listing.images[0].url}" alt="${listing.title}" class="main-image">
                            ` : `
                                <div class="no-image">
                                    <i class="fas fa-image"></i>
                                    <p>No image available</p>
                                </div>
                            `}
                        </div>
                        <div class="listing-info">
                            <div class="price-section">
                                <div class="price">₹${listing.price.amount.toFixed(2)}</div>
                                ${listing.price.type === 'negotiable' ? '<span class="negotiable">Negotiable</span>' : ''}
                            </div>
                            
                            <div class="seller-section">
                                <h4>Seller</h4>
                                <div class="seller-info">
                                    <span>${listing.seller.username}</span>
                                    ${listing.seller.seller?.rating ? `
                                        <div class="rating">
                                            <i class="fas fa-star"></i>
                                            <span>${listing.seller.seller.rating.toFixed(1)}</span>
                                        </div>
                                    ` : ''}
                                </div>
                            </div>

                            <div class="description-section">
                                <h4>Description</h4>
                                <p>${listing.description}</p>
                            </div>

                            ${listing.specifications ? `
                                <div class="specs-section">
                                    <h4>Specifications</h4>
                                    <div class="specs">
                                        ${listing.specifications.level ? `<div>Level: ${listing.specifications.level}</div>` : ''}
                                        ${listing.specifications.server ? `<div>Server: ${listing.specifications.server}</div>` : ''}
                                        ${listing.specifications.items ? `<div>Items: ${listing.specifications.items.join(', ')}</div>` : ''}
                                    </div>
                                </div>
                            ` : ''}

                            ${listing.tags && listing.tags.length > 0 ? `
                                <div class="tags-section">
                                    <h4>Tags</h4>
                                    <div class="tags">
                                        ${listing.tags.map(tag => `<span class="tag">${tag}</span>`).join('')}
                                    </div>
                                </div>
                            ` : ''}
                        </div>
                    </div>
                </div>
                <div class="modal-footer">
                    ${this.currentUser ? `
                        <button class="btn btn-outline favorite-btn" data-id="${listing._id}">
                            <i class="fas fa-heart"></i> Add to Favorites
                        </button>
                        <button class="btn btn-primary buy-now" data-id="${listing._id}">
                            Buy Now
                        </button>
                    ` : `
                        <p>Please login to purchase this item</p>
                        <button class="btn btn-primary" onclick="buyersListing.showAuthModal('login')">
                            Login
                        </button>
                    `}
                </div>
            </div>
        `;

        document.body.appendChild(modal);
        modal.style.display = 'block';
        document.body.style.overflow = 'hidden';

        // Close modal
        modal.querySelector('.close').addEventListener('click', () => {
            this.closeModal(modal);
        });

        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                this.closeModal(modal);
            }
        });
    }

    async toggleFavorite(listingId) {
        if (!this.currentUser) {
            this.showAuthModal('login');
            return;
        }

        try {
            const token = localStorage.getItem('digikart_token');
            const response = await fetch(`${this.apiUrl}/users/wishlist/${listingId}`, {
                method: 'POST',
                headers: {
                    'Authorization': `Bearer ${token}`
                }
            });

            if (response.ok) {
                this.showNotification('Added to favorites!', 'success');
            } else {
                this.showNotification('Failed to add to favorites', 'error');
            }
        } catch (error) {
            console.error('Toggle favorite error:', error);
            this.showNotification('Failed to add to favorites', 'error');
        }
    }

    initiatePurchase(listingId) {
        if (!this.currentUser) {
            this.showAuthModal('login');
            return;
        }

        // Redirect to checkout or show purchase modal
        window.location.href = `checkout.html?listing=${listingId}`;
    }

    setupAuthModals() {
        // Login button
        document.getElementById('loginBtn')?.addEventListener('click', () => {
            this.showAuthModal('login');
        });

        // Signup button  
        document.getElementById('signupBtn')?.addEventListener('click', () => {
            this.showAuthModal('register');
        });

        // Logout
        document.getElementById('logoutBtn')?.addEventListener('click', () => {
            localStorage.removeItem('digikart_token');
            this.currentUser = null;
            this.updateAuthUI();
            this.showNotification('Logged out successfully', 'success');
        });
    }

    showAuthModal(type) {
        // Create and show auth modal (similar to seller dashboard)
        const modal = document.createElement('div');
        modal.className = 'modal auth-modal';
        modal.innerHTML = `
            <div class="modal-content">
                <div class="modal-header">
                    <h3>${type === 'login' ? 'Login' : 'Sign Up'}</h3>
                    <span class="close">&times;</span>
                </div>
                <div class="modal-body">
                    ${type === 'login' ? this.getLoginForm() : this.getRegisterForm()}
                </div>
            </div>
        `;

        document.body.appendChild(modal);
        modal.style.display = 'block';

        // Setup modal events
        this.setupModalEvents(modal, type);
    }

    // Utility methods
    showLoadingState() {
        const grid = document.querySelector('.listings-grid');
        grid.innerHTML = `
            <div class="loading-state">
                <div class="loading-spinner"></div>
                <p>Loading listings...</p>
            </div>
        `;
    }

    hideLoadingState() {
        // Loading state is replaced by actual content
    }

    showError(message) {
        const grid = document.querySelector('.listings-grid');
        grid.innerHTML = `
            <div class="error-state">
                <i class="fas fa-exclamation-triangle"></i>
                <h3>Oops! Something went wrong</h3>
                <p>${message}</p>
                <button class="btn btn-primary" onclick="buyersListing.loadListings()">
                    Try Again
                </button>
            </div>
        `;
    }

    showNotification(message, type = 'info') {
        // Same notification system as main DigiKart class
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.innerHTML = `
            <div class="notification-content">
                <i class="fas fa-${this.getNotificationIcon(type)}"></i>
                <span>${message}</span>
                <button class="notification-close">&times;</button>
            </div>
        `;

        document.body.appendChild(notification);
        setTimeout(() => notification.classList.add('show'), 100);

        const autoRemove = setTimeout(() => {
            this.removeNotification(notification);
        }, 5000);

        notification.querySelector('.notification-close').addEventListener('click', () => {
            clearTimeout(autoRemove);
            this.removeNotification(notification);
        });
    }

    removeNotification(notification) {
        notification.classList.remove('show');
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 300);
    }

    getNotificationIcon(type) {
        const icons = {
            success: 'check',
            error: 'times',
            warning: 'exclamation-triangle',
            info: 'info-circle'
        };
        return icons[type] || 'info-circle';
    }

    closeModal(modal) {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
        setTimeout(() => {
            if (modal.parentNode) {
                modal.parentNode.removeChild(modal);
            }
        }, 300);
    }

    scrollToTop() {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    debounce(func, wait) {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                clearTimeout(timeout);
                func(...args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    }

    initializeParticles() {
        if (typeof particlesJS !== 'undefined' && document.getElementById('particles-js')) {
            particlesJS('particles-js', {
                "particles": {
                    "number": { "value": 30 },
                    "color": { "value": ["#6e44ff", "#00c9ff"] },
                    "shape": { "type": "circle" },
                    "opacity": { "value": 0.3 },
                    "size": { "value": 3 },
                    "line_linked": {
                        "enable": true,
                        "distance": 150,
                        "color": "#6e44ff",
                        "opacity": 0.2,
                        "width": 1
                    },
                    "move": { "enable": true, "speed": 1 }
                },
                "retina_detect": true
            });
        }
    }
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.buyersListing = new BuyersListing();
});