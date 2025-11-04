// DigiKart Seller Dashboard JavaScript

class DigiKartSeller {
    constructor() {
        this.apiUrl = '/api';
        this.socket = null;
        this.currentUser = null;
        this.init();
    }

    init() {
        this.checkAuth();
        this.setupEventListeners();
        this.initializeParticles();
        this.setupSocketConnection();
    }

    // Authentication Methods
    checkAuth() {
        const token = localStorage.getItem('digikart_token');
        if (token) {
            this.verifyToken(token);
        } else {
            this.showAuthButtons();
        }
    }

    async verifyToken(token) {
        try {
            const response = await fetch(`${this.apiUrl}/auth/me`, {
                headers: {
                    'Authorization': `Bearer ${token}`
                }
            });

            if (response.ok) {
                const data = await response.json();
                this.currentUser = data.user;
                this.showUserInterface();
                this.loadDashboardData();
            } else {
                this.logout();
            }
        } catch (error) {
            console.error('Token verification failed:', error);
            this.logout();
        }
    }

    showAuthButtons() {
        document.getElementById('loginBtn').style.display = 'inline-block';
        document.getElementById('signupBtn').style.display = 'inline-block';
        document.getElementById('userMenu').style.display = 'none';
    }

    showUserInterface() {
        document.getElementById('loginBtn').style.display = 'none';
        document.getElementById('signupBtn').style.display = 'none';
        document.getElementById('userMenu').style.display = 'flex';
        
        // Update user info
        document.getElementById('userName').textContent = this.currentUser.username;
        const avatar = document.getElementById('userAvatar');
        avatar.src = this.currentUser.profile?.avatar || 
                    `https://ui-avatars.com/api/?name=${this.currentUser.username}&background=6e44ff&color=fff`;
    }

    async login(email, password) {
        try {
            const response = await fetch(`${this.apiUrl}/auth/login`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ email, password })
            });

            const data = await response.json();

            if (response.ok) {
                localStorage.setItem('digikart_token', data.token);
                this.currentUser = data.user;
                this.showUserInterface();
                this.closeModal('authModal');
                this.loadDashboardData();
                this.showNotification('Login successful!', 'success');
            } else {
                this.showNotification(data.message || 'Login failed', 'error');
            }
        } catch (error) {
            console.error('Login error:', error);
            this.showNotification('Login failed. Please try again.', 'error');
        }
    }

    async register(userData) {
        try {
            const response = await fetch(`${this.apiUrl}/auth/register`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(userData)
            });

            const data = await response.json();

            if (response.ok) {
                localStorage.setItem('digikart_token', data.token);
                this.currentUser = data.user;
                this.showUserInterface();
                this.closeModal('authModal');
                this.loadDashboardData();
                this.showNotification('Registration successful!', 'success');
            } else {
                this.showNotification(data.message || 'Registration failed', 'error');
            }
        } catch (error) {
            console.error('Registration error:', error);
            this.showNotification('Registration failed. Please try again.', 'error');
        }
    }

    logout() {
        localStorage.removeItem('digikart_token');
        this.currentUser = null;
        this.showAuthButtons();
        window.location.href = 'index.html';
    }

    // Dashboard Data Loading
    async loadDashboardData() {
        await Promise.all([
            this.loadSellerStats(),
            this.loadMyListings(),
            this.loadOrders(),
            this.loadRecentActivity()
        ]);
    }

    async loadSellerStats() {
        try {
            const token = localStorage.getItem('digikart_token');
            const response = await fetch(`${this.apiUrl}/users/seller-stats`, {
                headers: {
                    'Authorization': `Bearer ${token}`
                }
            });

            if (response.ok) {
                const stats = await response.json();
                this.updateStatsDisplay(stats);
            }
        } catch (error) {
            console.error('Failed to load seller stats:', error);
        }
    }

    updateStatsDisplay(stats) {
        document.getElementById('totalListings').textContent = stats.totalListings;
        document.getElementById('totalSales').textContent = stats.totalSales;
        document.getElementById('totalEarnings').textContent = `₹${stats.totalEarnings}`;
        document.getElementById('averageRating').textContent = stats.averageRating.toFixed(1);
    }

    async loadMyListings() {
        try {
            const token = localStorage.getItem('digikart_token');
            const response = await fetch(`${this.apiUrl}/listings/user/my-listings`, {
                headers: {
                    'Authorization': `Bearer ${token}`
                }
            });

            if (response.ok) {
                const data = await response.json();
                this.renderListingsTable(data.listings);
            }
        } catch (error) {
            console.error('Failed to load listings:', error);
        }
    }

    renderListingsTable(listings) {
        const tbody = document.getElementById('listingsTableBody');
        tbody.innerHTML = '';

        listings.forEach(listing => {
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>
                    <img src="${listing.images[0]?.url || 'https://via.placeholder.com/50x50'}" 
                         alt="${listing.title}" class="listing-image">
                </td>
                <td>${listing.title}</td>
                <td>${listing.category?.name || 'N/A'}</td>
                <td>₹${listing.price.amount}</td>
                <td>
                    <span class="status-badge status-${listing.status}">${listing.status}</span>
                </td>
                <td>${listing.stats.views}</td>
                <td class="action-buttons">
                    <button class="action-btn btn-edit" onclick="seller.editListing('${listing._id}')">
                        <i class="fas fa-edit"></i>
                    </button>
                    <button class="action-btn btn-delete" onclick="seller.deleteListing('${listing._id}')">
                        <i class="fas fa-trash"></i>
                    </button>
                </td>
            `;
            tbody.appendChild(row);
        });
    }

    async loadOrders() {
        try {
            const token = localStorage.getItem('digikart_token');
            const response = await fetch(`${this.apiUrl}/transactions/my-transactions?type=sales`, {
                headers: {
                    'Authorization': `Bearer ${token}`
                }
            });

            if (response.ok) {
                const data = await response.json();
                this.renderOrdersList(data.transactions);
            }
        } catch (error) {
            console.error('Failed to load orders:', error);
        }
    }

    renderOrdersList(orders) {
        const container = document.getElementById('ordersList');
        container.innerHTML = '';

        orders.forEach(order => {
            const orderCard = document.createElement('div');
            orderCard.className = 'order-card';
            orderCard.innerHTML = `
                <div class="order-header">
                    <span class="order-id">Order #${order._id.slice(-8)}</span>
                    <span class="order-date">${new Date(order.createdAt).toLocaleDateString()}</span>
                </div>
                <div class="order-details">
                    <div>
                        <strong>Item:</strong> ${order.listing.title}
                    </div>
                    <div>
                        <strong>Buyer:</strong> ${order.buyer.username}
                    </div>
                    <div>
                        <strong>Amount:</strong> ₹${order.amount.total}
                    </div>
                </div>
                <div class="order-actions">
                    <span class="status-badge status-${order.status}">${order.status}</span>
                    ${order.status === 'paid' ? 
                        `<button class="btn btn-primary" onclick="seller.markAsDelivered('${order._id}')">
                            Mark as Delivered
                        </button>` : ''
                    }
                </div>
            `;
            container.appendChild(orderCard);
        });
    }

    async loadRecentActivity() {
        // Simulate recent activity
        const activities = [
            { type: 'sale', message: 'New order received', time: '2 hours ago' },
            { type: 'listing', message: 'New listing created', time: '1 day ago' },
            { type: 'message', message: 'New message from buyer', time: '2 days ago' }
        ];

        this.renderRecentActivity(activities);
    }

    renderRecentActivity(activities) {
        const container = document.getElementById('recentActivity');
        container.innerHTML = '';

        activities.forEach(activity => {
            const activityItem = document.createElement('div');
            activityItem.className = 'activity-item';
            activityItem.innerHTML = `
                <div class="activity-icon">
                    <i class="fas fa-${this.getActivityIcon(activity.type)}"></i>
                </div>
                <div class="activity-content">
                    <p>${activity.message}</p>
                    <span class="activity-time">${activity.time}</span>
                </div>
            `;
            container.appendChild(activityItem);
        });
    }

    getActivityIcon(type) {
        const icons = {
            sale: 'shopping-bag',
            listing: 'plus',
            message: 'envelope',
            review: 'star'
        };
        return icons[type] || 'info';
    }

    // Listing Management
    async createListing(formData) {
        try {
            const token = localStorage.getItem('digikart_token');
            const response = await fetch(`${this.apiUrl}/listings`, {
                method: 'POST',
                headers: {
                    'Authorization': `Bearer ${token}`,
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(formData)
            });

            const data = await response.json();

            if (response.ok) {
                this.showNotification('Listing created successfully!', 'success');
                this.closeModal('createListingModal');
                this.loadMyListings();
            } else {
                this.showNotification(data.message || 'Failed to create listing', 'error');
            }
        } catch (error) {
            console.error('Create listing error:', error);
            this.showNotification('Failed to create listing. Please try again.', 'error');
        }
    }

    async deleteListing(listingId) {
        if (!confirm('Are you sure you want to delete this listing?')) return;

        try {
            const token = localStorage.getItem('digikart_token');
            const response = await fetch(`${this.apiUrl}/listings/${listingId}`, {
                method: 'DELETE',
                headers: {
                    'Authorization': `Bearer ${token}`
                }
            });

            if (response.ok) {
                this.showNotification('Listing deleted successfully!', 'success');
                this.loadMyListings();
            } else {
                this.showNotification('Failed to delete listing', 'error');
            }
        } catch (error) {
            console.error('Delete listing error:', error);
            this.showNotification('Failed to delete listing. Please try again.', 'error');
        }
    }

    async markAsDelivered(transactionId) {
        try {
            const token = localStorage.getItem('digikart_token');
            const response = await fetch(`${this.apiUrl}/transactions/${transactionId}/status`, {
                method: 'PUT',
                headers: {
                    'Authorization': `Bearer ${token}`,
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ status: 'delivered' })
            });

            if (response.ok) {
                this.showNotification('Order marked as delivered!', 'success');
                this.loadOrders();
            } else {
                this.showNotification('Failed to update order status', 'error');
            }
        } catch (error) {
            console.error('Update order status error:', error);
            this.showNotification('Failed to update order status. Please try again.', 'error');
        }
    }

    // Event Listeners
    setupEventListeners() {
        // Navigation
        document.querySelectorAll('.menu-item').forEach(item => {
            item.addEventListener('click', (e) => {
                e.preventDefault();
                const section = item.dataset.section;
                this.showSection(section);
            });
        });

        // Auth buttons
        document.getElementById('loginBtn')?.addEventListener('click', () => {
            this.showAuthModal('login');
        });

        document.getElementById('signupBtn')?.addEventListener('click', () => {
            this.showAuthModal('register');
        });

        document.getElementById('logoutBtn')?.addEventListener('click', () => {
            this.logout();
        });

        // Create listing buttons
        document.getElementById('createListingBtn')?.addEventListener('click', () => {
            this.showModal('createListingModal');
        });

        document.getElementById('createListingBtn2')?.addEventListener('click', () => {
            this.showModal('createListingModal');
        });

        // Form submissions
        document.getElementById('loginForm')?.addEventListener('submit', (e) => {
            e.preventDefault();
            const formData = new FormData(e.target);
            this.login(formData.get('email'), formData.get('password'));
        });

        document.getElementById('registerForm')?.addEventListener('submit', (e) => {
            e.preventDefault();
            const formData = new FormData(e.target);
            this.register({
                firstName: formData.get('firstName'),
                lastName: formData.get('lastName'),
                username: formData.get('username'),
                email: formData.get('email'),
                password: formData.get('password'),
                role: formData.get('role')
            });
        });

        document.getElementById('createListingForm')?.addEventListener('submit', (e) => {
            e.preventDefault();
            const formData = new FormData(e.target);
            
            const listingData = {
                title: formData.get('title'),
                description: formData.get('description'),
                category: formData.get('category'),
                game: formData.get('game'),
                platform: formData.get('platform'),
                price: {
                    amount: parseFloat(formData.get('price')),
                    currency: 'INR'
                },
                tags: formData.get('tags').split(',').map(tag => tag.trim()).filter(Boolean)
            };

            this.createListing(listingData);
        });

        // Modal controls
        document.querySelectorAll('.close').forEach(closeBtn => {
            closeBtn.addEventListener('click', (e) => {
                const modal = e.target.closest('.modal');
                this.closeModal(modal.id);
            });
        });

        // Auth switching
        document.getElementById('showRegister')?.addEventListener('click', (e) => {
            e.preventDefault();
            document.getElementById('loginForm').style.display = 'none';
            document.getElementById('registerForm').style.display = 'block';
            document.getElementById('authModalTitle').textContent = 'Sign Up';
        });

        document.getElementById('showLogin')?.addEventListener('click', (e) => {
            e.preventDefault();
            document.getElementById('registerForm').style.display = 'none';
            document.getElementById('loginForm').style.display = 'block';
            document.getElementById('authModalTitle').textContent = 'Login';
        });

        // Outside modal click
        window.addEventListener('click', (e) => {
            if (e.target.classList.contains('modal')) {
                this.closeModal(e.target.id);
            }
        });
    }

    // UI Methods
    showSection(sectionId) {
        // Hide all sections
        document.querySelectorAll('.dashboard-section').forEach(section => {
            section.classList.remove('active');
        });

        // Remove active class from menu items
        document.querySelectorAll('.menu-item').forEach(item => {
            item.classList.remove('active');
        });

        // Show selected section
        document.getElementById(sectionId)?.classList.add('active');
        
        // Add active class to clicked menu item
        document.querySelector(`[data-section="${sectionId}"]`)?.classList.add('active');
    }

    showModal(modalId) {
        document.getElementById(modalId).style.display = 'block';
        document.body.style.overflow = 'hidden';
    }

    closeModal(modalId) {
        document.getElementById(modalId).style.display = 'none';
        document.body.style.overflow = 'auto';
    }

    showAuthModal(type) {
        if (type === 'login') {
            document.getElementById('loginForm').style.display = 'block';
            document.getElementById('registerForm').style.display = 'none';
            document.getElementById('authModalTitle').textContent = 'Login';
        } else {
            document.getElementById('loginForm').style.display = 'none';
            document.getElementById('registerForm').style.display = 'block';
            document.getElementById('authModalTitle').textContent = 'Sign Up';
        }
        this.showModal('authModal');
    }

    showNotification(message, type = 'info') {
        // Create notification element
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.innerHTML = `
            <div class="notification-content">
                <i class="fas fa-${type === 'success' ? 'check' : type === 'error' ? 'times' : 'info'}"></i>
                <span>${message}</span>
            </div>
        `;

        // Add to page
        document.body.appendChild(notification);

        // Show notification
        setTimeout(() => notification.classList.add('show'), 100);

        // Remove notification
        setTimeout(() => {
            notification.classList.remove('show');
            setTimeout(() => notification.remove(), 300);
        }, 3000);
    }

    // Socket Connection
    setupSocketConnection() {
        if (typeof io !== 'undefined') {
            this.socket = io();
            
            this.socket.on('connect', () => {
                console.log('Connected to server');
                if (this.currentUser) {
                    this.socket.emit('join', this.currentUser.id);
                }
            });

            this.socket.on('receive_notification', (data) => {
                this.showNotification(data.message, 'info');
            });
        }
    }

    // Particles
    initializeParticles() {
        if (typeof particlesJS !== 'undefined') {
            particlesJS('particles-js', {
                "particles": {
                    "number": {
                        "value": 50,
                        "density": {
                            "enable": true,
                            "value_area": 800
                        }
                    },
                    "color": {
                        "value": ["#6e44ff", "#00c9ff"]
                    },
                    "shape": {
                        "type": "circle"
                    },
                    "opacity": {
                        "value": 0.3,
                        "random": true
                    },
                    "size": {
                        "value": 3,
                        "random": true
                    },
                    "line_linked": {
                        "enable": true,
                        "distance": 150,
                        "color": "#6e44ff",
                        "opacity": 0.2,
                        "width": 1
                    },
                    "move": {
                        "enable": true,
                        "speed": 2,
                        "direction": "none",
                        "random": true,
                        "out_mode": "out"
                    }
                },
                "interactivity": {
                    "detect_on": "canvas",
                    "events": {
                        "onhover": {
                            "enable": true,
                            "mode": "grab"
                        }
                    },
                    "modes": {
                        "grab": {
                            "distance": 140,
                            "line_linked": {
                                "opacity": 0.5
                            }
                        }
                    }
                },
                "retina_detect": true
            });
        }
    }
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.seller = new DigiKartSeller();
});

// CSS for notifications
const notificationCSS = `
.notification {
    position: fixed;
    top: 20px;
    right: 20px;
    z-index: 9999;
    padding: 15px 20px;
    border-radius: 8px;
    color: white;
    font-weight: 500;
    transform: translateX(400px);
    transition: transform 0.3s ease;
    box-shadow: 0 5px 15px rgba(0,0,0,0.3);
}

.notification.show {
    transform: translateX(0);
}

.notification-success {
    background: linear-gradient(135deg, #4CAF50, #45a049);
}

.notification-error {
    background: linear-gradient(135deg, #f44336, #da190b);
}

.notification-info {
    background: linear-gradient(135deg, #6e44ff, #5a38d3);
}

.notification-content {
    display: flex;
    align-items: center;
    gap: 10px;
}
`;

// Add notification styles
const style = document.createElement('style');
style.textContent = notificationCSS;
document.head.appendChild(style);