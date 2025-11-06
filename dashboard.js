// Vehicle data
let allVehicles = [];
let filteredVehicles = [];
let favorites = new Set();
let currentView = 'grid';

// DOM elements
let vehiclesGrid;
let loadingSpinner;
let noResults;
let notification;

// Initialize the dashboard
document.addEventListener('DOMContentLoaded', function() {
    initializeDashboard();
});

function initializeDashboard() {
    // Get DOM elements
    vehiclesGrid = document.getElementById('vehiclesGrid');
    loadingSpinner = document.getElementById('loadingSpinner');
    noResults = document.getElementById('noResults');
    notification = document.getElementById('notification');

    // Load sample data
    loadVehicleData();
    
    // Setup event listeners
    setupEventListeners();
    
    // Load user preferences
    loadUserPreferences();
    
    console.log('AutoPrice Compass Dashboard Initialized');
}

function loadVehicleData() {
    // Sample vehicle data
    allVehicles = [
        // Cars
        {
            id: 1,
            type: 'car',
            name: 'Honda City',
            brand: 'Honda',
            price: 1200000,
            mileage: 17.8,
            fuelType: 'Petrol',
            engine: '1.5L',
            transmission: 'Manual',
            year: 2023,
            image: 'https://imgd.aeplcdn.com/664x374/n/cw/ec/130591/city-exterior-right-front-three-quarter-109.jpeg'
        },
        {
            id: 2,
            type: 'car',
            name: 'Maruti Swift',
            brand: 'Maruti Suzuki',
            price: 800000,
            mileage: 21.2,
            fuelType: 'Petrol',
            engine: '1.2L',
            transmission: 'AMT',
            year: 2023,
            image: 'https://imgd.aeplcdn.com/664x374/n/cw/ec/54399/swift-exterior-right-front-three-quarter-64.jpeg'
        },
        {
            id: 3,
            type: 'car',
            name: 'Hyundai Creta',
            brand: 'Hyundai',
            price: 1500000,
            mileage: 16.8,
            fuelType: 'Diesel',
            engine: '1.5L',
            transmission: 'Automatic',
            year: 2023,
            image: 'https://imgd.aeplcdn.com/664x374/n/cw/ec/106815/creta-exterior-right-front-three-quarter-4.jpeg'
        },
        {
            id: 4,
            type: 'car',
            name: 'Tata Nexon',
            brand: 'Tata',
            price: 1100000,
            mileage: 19.5,
            fuelType: 'Electric',
            engine: 'Electric',
            transmission: 'Automatic',
            year: 2023,
            image: 'https://imgd.aeplcdn.com/664x374/n/cw/ec/141867/nexon-ev-exterior-right-front-three-quarter-14.jpeg'
        },
        {
            id: 5,
            type: 'car',
            name: 'Mahindra XUV700',
            brand: 'Mahindra',
            price: 1800000,
            mileage: 15.2,
            fuelType: 'Diesel',
            engine: '2.2L',
            transmission: 'Automatic',
            year: 2023,
            image: 'https://imgd.aeplcdn.com/664x374/n/cw/ec/115025/xuv700-exterior-right-front-three-quarter-73.jpeg'
        },
        {
            id: 6,
            type: 'car',
            name: 'Kia Sonet',
            brand: 'Kia',
            price: 1000000,
            mileage: 18.4,
            fuelType: 'Petrol',
            engine: '1.2L',
            transmission: 'Manual',
            year: 2023,
            image: 'https://imgd.aeplcdn.com/664x374/n/cw/ec/102663/sonet-exterior-right-front-three-quarter-67.jpeg'
        },

        // Bikes
        {
            id: 7,
            type: 'bike',
            name: 'Royal Enfield Classic 350',
            brand: 'Royal Enfield',
            price: 200000,
            mileage: 35.0,
            fuelType: 'Petrol',
            engine: '349cc',
            transmission: 'Manual',
            year: 2023,
            image: 'https://imgd.aeplcdn.com/664x374/n/cw/ec/142515/classic-350-right-side-view-11.jpeg'
        },
        {
            id: 8,
            type: 'bike',
            name: 'Honda CB Shine',
            brand: 'Honda',
            price: 75000,
            mileage: 45.0,
            fuelType: 'Petrol',
            engine: '124cc',
            transmission: 'Manual',
            year: 2023,
            image: 'https://imgd.aeplcdn.com/664x374/n/cw/ec/45951/cb-shine-right-side-view-6.jpeg'
        },
        {
            id: 9,
            type: 'bike',
            name: 'Bajaj Pulsar 220F',
            brand: 'Bajaj',
            price: 130000,
            mileage: 38.0,
            fuelType: 'Petrol',
            engine: '220cc',
            transmission: 'Manual',
            year: 2023,
            image: 'https://imgd.aeplcdn.com/664x374/n/cw/ec/46042/pulsar-220-f-right-side-view-6.jpeg'
        },
        {
            id: 10,
            type: 'bike',
            name: 'TVS Apache RTR 160',
            brand: 'TVS',
            price: 110000,
            mileage: 42.0,
            fuelType: 'Petrol',
            engine: '159cc',
            transmission: 'Manual',
            year: 2023,
            image: 'https://imgd.aeplcdn.com/664x374/n/cw/ec/46086/apache-rtr-160-right-side-view-11.jpeg'
        },
        {
            id: 11,
            type: 'bike',
            name: 'Yamaha MT-15',
            brand: 'Yamaha',
            price: 150000,
            mileage: 40.0,
            fuelType: 'Petrol',
            engine: '155cc',
            transmission: 'Manual',
            year: 2023,
            image: 'https://imgd.aeplcdn.com/664x374/n/cw/ec/103795/mt-15-right-side-view-7.jpeg'
        },
        {
            id: 12,
            type: 'bike',
            name: 'KTM Duke 390',
            brand: 'KTM',
            price: 280000,
            mileage: 28.0,
            fuelType: 'Petrol',
            engine: '373cc',
            transmission: 'Manual',
            year: 2023,
            image: 'https://imgd.aeplcdn.com/664x374/n/cw/ec/1/390-duke-right-side-view-4.jpeg'
        },
        {
            id: 13,
            type: 'bike',
            name: 'Hero Splendor Plus',
            brand: 'Hero',
            price: 65000,
            mileage: 50.0,
            fuelType: 'Petrol',
            engine: '97cc',
            transmission: 'Manual',
            year: 2023,
            image: 'https://imgd.aeplcdn.com/664x374/n/cw/ec/45951/splendor-plus-right-side-view-7.jpeg'
        },
        {
            id: 14,
            type: 'bike',
            name: 'Suzuki Gixxer',
            brand: 'Suzuki',
            price: 125000,
            mileage: 41.0,
            fuelType: 'Petrol',
            engine: '155cc',
            transmission: 'Manual',
            year: 2023,
            image: 'https://imgd.aeplcdn.com/664x374/n/cw/ec/46090/gixxer-right-side-view-12.jpeg'
        }
    ];

    // Initialize filtered vehicles
    filteredVehicles = [...allVehicles];
    
    // Update stats and render vehicles
    updateStats();
    renderVehicles();
    
    // Hide loading spinner
    setTimeout(() => {
        loadingSpinner.style.display = 'none';
    }, 1000);
}

function setupEventListeners() {
    // Filter event listeners
    document.getElementById('vehicleType').addEventListener('change', applyFilters);
    document.getElementById('priceRange').addEventListener('input', updatePriceRange);
    document.getElementById('mileageRange').addEventListener('input', updateMileageRange);
    document.getElementById('sortBy').addEventListener('change', applyFilters);
    document.getElementById('resetFilters').addEventListener('click', resetAllFilters);
    
    // Search event listener
    document.getElementById('searchInput').addEventListener('input', applyFilters);
    document.getElementById('clearSearch').addEventListener('click', clearSearch);
    
    // View toggle
    document.querySelectorAll('.view-btn').forEach(btn => {
        btn.addEventListener('click', (e) => toggleView(e.target.dataset.view));
    });
    
    // Logout button
    document.getElementById('logoutBtn').addEventListener('click', logout);
    
    // Modal close
    document.getElementById('closeModal').addEventListener('click', closeModal);
    document.getElementById('vehicleModal').addEventListener('click', (e) => {
        if (e.target === document.getElementById('vehicleModal')) {
            closeModal();
        }
    });
}

function updatePriceRange() {
    const priceRange = document.getElementById('priceRange');
    const priceValue = document.getElementById('priceValue');
    const value = parseInt(priceRange.value);
    priceValue.textContent = formatCurrency(value);
    applyFilters();
}

function updateMileageRange() {
    const mileageRange = document.getElementById('mileageRange');
    const mileageValue = document.getElementById('mileageValue');
    const value = parseInt(mileageRange.value);
    mileageValue.textContent = `${value} km/l`;
    applyFilters();
}

function applyFilters() {
    const vehicleType = document.getElementById('vehicleType').value;
    const maxPrice = parseInt(document.getElementById('priceRange').value);
    const minMileage = parseInt(document.getElementById('mileageRange').value);
    const sortBy = document.getElementById('sortBy').value;
    const searchTerm = document.getElementById('searchInput').value.toLowerCase().trim();
    
    // Filter vehicles
    filteredVehicles = allVehicles.filter(vehicle => {
        const matchesType = vehicleType === 'all' || vehicle.type === vehicleType;
        const matchesPrice = vehicle.price <= maxPrice;
        const matchesMileage = vehicle.mileage >= minMileage;
        const matchesSearch = !searchTerm || 
            vehicle.name.toLowerCase().includes(searchTerm) ||
            vehicle.brand.toLowerCase().includes(searchTerm) ||
            vehicle.fuelType.toLowerCase().includes(searchTerm);
        
        return matchesType && matchesPrice && matchesMileage && matchesSearch;
    });
    
    // Sort vehicles
    sortVehicles(sortBy);
    
    // Update display
    updateStats();
    renderVehicles();
}

function sortVehicles(sortBy) {
    switch (sortBy) {
        case 'name':
            filteredVehicles.sort((a, b) => a.name.localeCompare(b.name));
            break;
        case 'price-low':
            filteredVehicles.sort((a, b) => a.price - b.price);
            break;
        case 'price-high':
            filteredVehicles.sort((a, b) => b.price - a.price);
            break;
        case 'mileage-low':
            filteredVehicles.sort((a, b) => a.mileage - b.mileage);
            break;
        case 'mileage-high':
            filteredVehicles.sort((a, b) => b.mileage - a.mileage);
            break;
    }
}

function updateStats() {
    const bikeCount = filteredVehicles.filter(v => v.type === 'bike').length;
    const carCount = filteredVehicles.filter(v => v.type === 'car').length;
    const favoriteCount = favorites.size;
    const avgPrice = filteredVehicles.length > 0 
        ? filteredVehicles.reduce((sum, v) => sum + v.price, 0) / filteredVehicles.length 
        : 0;
    
    document.getElementById('bikeCount').textContent = bikeCount;
    document.getElementById('carCount').textContent = carCount;
    document.getElementById('favoriteCount').textContent = favoriteCount;
    document.getElementById('avgPrice').textContent = formatCurrency(Math.round(avgPrice));
    
    // Update results count
    const resultsCount = document.getElementById('resultsCount');
    if (filteredVehicles.length > 0) {
        resultsCount.textContent = `Showing ${filteredVehicles.length} of ${allVehicles.length} vehicles`;
    } else {
        resultsCount.textContent = 'No vehicles found matching your criteria';
    }
}

function renderVehicles() {
    vehiclesGrid.innerHTML = '';
    
    if (filteredVehicles.length === 0) {
        noResults.style.display = 'block';
        return;
    }
    
    noResults.style.display = 'none';
    
    filteredVehicles.forEach(vehicle => {
        const vehicleCard = createVehicleCard(vehicle);
        vehiclesGrid.appendChild(vehicleCard);
    });
}

function createVehicleCard(vehicle) {
    const card = document.createElement('div');
    card.className = 'vehicle-card';
    card.onclick = () => openVehicleModal(vehicle);
    
    const isFavorite = favorites.has(vehicle.id);
    const vehicleIcon = vehicle.type === 'car' ? 'fa-car' : 'fa-motorcycle';
    
    card.innerHTML = `
        <div class="vehicle-image">
            ${vehicle.image ? 
                `<img src="${vehicle.image}" alt="${vehicle.name}" onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';">
                 <div style="display:none; width:100%; height:100%; align-items:center; justify-content:center; background: var(--gradient-primary); color:white; font-size:48px;">
                     <i class="fas ${vehicleIcon}"></i>
                 </div>` : 
                `<i class="fas ${vehicleIcon}"></i>`
            }
            <div class="vehicle-type-badge">${vehicle.type}</div>
            <button class="favorite-btn ${isFavorite ? 'active' : ''}" onclick="event.stopPropagation(); toggleFavorite(${vehicle.id})">
                <i class="fas fa-heart"></i>
            </button>
        </div>
        <div class="vehicle-info">
            <div class="vehicle-header">
                <div>
                    <div class="vehicle-name">${vehicle.name}</div>
                    <div class="vehicle-brand">${vehicle.brand}</div>
                </div>
                <div class="vehicle-price">${formatCurrency(vehicle.price)}</div>
            </div>
            <div class="vehicle-specs">
                <div class="spec-item">
                    <i class="fas fa-gas-pump spec-icon"></i>
                    <span class="spec-value">${vehicle.mileage}</span>
                    <span class="spec-label">km/l</span>
                </div>
                <div class="spec-item">
                    <i class="fas fa-cog spec-icon"></i>
                    <span class="spec-value">${vehicle.engine}</span>
                </div>
                <div class="spec-item">
                    <i class="fas fa-calendar spec-icon"></i>
                    <span class="spec-value">${vehicle.year}</span>
                </div>
                <div class="spec-item">
                    <i class="fas fa-exchange-alt spec-icon"></i>
                    <span class="spec-value">${vehicle.transmission}</span>
                </div>
            </div>
        </div>
    `;
    
    return card;
}

function toggleFavorite(vehicleId) {
    if (favorites.has(vehicleId)) {
        favorites.delete(vehicleId);
        showNotification('Removed from favorites', 'success');
    } else {
        favorites.add(vehicleId);
        showNotification('Added to favorites', 'success');
    }
    
    // Save to localStorage
    localStorage.setItem('autoprice_favorites', JSON.stringify([...favorites]));
    
    // Update stats and re-render to update heart icons
    updateStats();
    renderVehicles();
}

function openVehicleModal(vehicle) {
    const modal = document.getElementById('vehicleModal');
    const modalTitle = document.getElementById('modalTitle');
    const modalBody = document.getElementById('modalBody');
    
    modalTitle.textContent = `${vehicle.brand} ${vehicle.name}`;
    
    const vehicleIcon = vehicle.type === 'car' ? 'fa-car' : 'fa-motorcycle';
    const isFavorite = favorites.has(vehicle.id);
    
    modalBody.innerHTML = `
        <div class="modal-vehicle-image" style="text-align: center; margin-bottom: 24px;">
            ${vehicle.image ? 
                `<img src="${vehicle.image}" alt="${vehicle.name}" style="max-width: 100%; height: 200px; object-fit: cover; border-radius: 12px; box-shadow: var(--shadow-md);" onerror="this.style.display='none'; this.nextElementSibling.style.display='block';">
                 <i class="fas ${vehicleIcon}" style="display: none; font-size: 80px; color: #2563eb; margin-bottom: 20px;"></i>` : 
                `<i class="fas ${vehicleIcon}" style="font-size: 80px; color: #2563eb; margin-bottom: 20px;"></i>`
            }
        </div>
        
        <div class="modal-vehicle-details">
            <div class="detail-grid" style="display: grid; grid-template-columns: 1fr 1fr; gap: 16px; margin-bottom: 24px;">
                <div class="detail-item">
                    <strong>Brand:</strong> ${vehicle.brand}
                </div>
                <div class="detail-item">
                    <strong>Model:</strong> ${vehicle.name}
                </div>
                <div class="detail-item">
                    <strong>Type:</strong> ${vehicle.type.charAt(0).toUpperCase() + vehicle.type.slice(1)}
                </div>
                <div class="detail-item">
                    <strong>Year:</strong> ${vehicle.year}
                </div>
                <div class="detail-item">
                    <strong>Engine:</strong> ${vehicle.engine}
                </div>
                <div class="detail-item">
                    <strong>Fuel Type:</strong> ${vehicle.fuelType}
                </div>
                <div class="detail-item">
                    <strong>Transmission:</strong> ${vehicle.transmission}
                </div>
                <div class="detail-item">
                    <strong>Mileage:</strong> ${vehicle.mileage} km/l
                </div>
            </div>
            
            <div class="price-section" style="text-align: center; padding: 20px; background: #f8fafc; border-radius: 12px; margin-bottom: 20px;">
                <div style="font-size: 14px; color: #64748b; margin-bottom: 4px;">Price</div>
                <div style="font-size: 28px; font-weight: 700; color: #2563eb;">${formatCurrency(vehicle.price)}</div>
            </div>
            
            <div class="modal-actions" style="display: flex; gap: 12px;">
                <button class="btn-primary" style="flex: 1;" onclick="toggleFavorite(${vehicle.id}); renderVehicles(); closeModal();">
                    <i class="fas fa-heart"></i>
                    ${isFavorite ? 'Remove from Favorites' : 'Add to Favorites'}
                </button>
                <button class="btn-primary" style="flex: 1;" onclick="showNotification('Coming soon! Contact feature will be available shortly.', 'success');">
                    <i class="fas fa-phone"></i>
                    Contact Dealer
                </button>
            </div>
        </div>
    `;
    
    modal.classList.add('show');
    document.body.style.overflow = 'hidden';
}

function closeModal() {
    const modal = document.getElementById('vehicleModal');
    modal.classList.remove('show');
    document.body.style.overflow = '';
}

function toggleView(view) {
    currentView = view;
    
    // Update button states
    document.querySelectorAll('.view-btn').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.view === view);
    });
    
    // Update grid class
    vehiclesGrid.classList.toggle('list-view', view === 'list');
    
    // Save preference
    localStorage.setItem('autoprice_view', view);
}

function clearSearch() {
    document.getElementById('searchInput').value = '';
    applyFilters();
}

function resetAllFilters() {
    document.getElementById('vehicleType').value = 'all';
    document.getElementById('priceRange').value = '5000000';
    document.getElementById('mileageRange').value = '5';
    document.getElementById('sortBy').value = 'name';
    document.getElementById('searchInput').value = '';
    
    updatePriceRange();
    updateMileageRange();
    applyFilters();
    
    showNotification('Filters reset successfully', 'success');
}

window.resetAllFilters = resetAllFilters;

function loadUserPreferences() {
    // Load favorites
    const savedFavorites = localStorage.getItem('autoprice_favorites');
    if (savedFavorites) {
        favorites = new Set(JSON.parse(savedFavorites));
    }
    
    // Load view preference
    const savedView = localStorage.getItem('autoprice_view');
    if (savedView) {
        toggleView(savedView);
    }
    
    // Set user name from login
    const savedEmail = localStorage.getItem('autoprice_saved_email');
    if (savedEmail) {
        document.querySelector('.user-name').textContent = `Welcome, ${savedEmail.split('@')[0]}`;
    }
}

function logout() {
    // Clear user session
    localStorage.removeItem('autoprice_saved_email');
    
    showNotification('Logged out successfully', 'success');
    
    // Redirect to login after delay
    setTimeout(() => {
        window.location.href = 'index.html';
    }, 1500);
}

function showNotification(message, type = 'success') {
    const notification = document.getElementById('notification');
    const notificationMessage = document.getElementById('notificationMessage');
    
    notificationMessage.textContent = message;
    notification.className = `notification ${type}`;
    notification.classList.add('show');
    
    // Update icon based on type
    const icon = notification.querySelector('i');
    icon.className = type === 'success' ? 'fas fa-check-circle' : 'fas fa-exclamation-circle';
    
    // Auto hide after 3 seconds
    setTimeout(() => {
        notification.classList.remove('show');
    }, 3000);
}

function formatCurrency(amount) {
    return new Intl.NumberFormat('en-IN', {
        style: 'currency',
        currency: 'INR',
        maximumFractionDigits: 0
    }).format(amount);
}

// Add keyboard shortcuts
document.addEventListener('keydown', function(e) {
    // Ctrl/Cmd + K to focus search
    if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        document.getElementById('searchInput').focus();
    }
    
    // Escape to close modal
    if (e.key === 'Escape') {
        closeModal();
    }
});

// Add some extra interactive features
function addInteractiveFeatures() {
    // Smooth scroll to top button
    const scrollToTop = document.createElement('button');
    scrollToTop.innerHTML = '<i class="fas fa-arrow-up"></i>';
    scrollToTop.className = 'scroll-to-top';
    scrollToTop.style.cssText = `
        position: fixed;
        bottom: 20px;
        right: 20px;
        width: 50px;
        height: 50px;
        background: var(--gradient-primary);
        color: white;
        border: none;
        border-radius: 50%;
        cursor: pointer;
        display: none;
        align-items: center;
        justify-content: center;
        box-shadow: var(--shadow-lg);
        z-index: 1000;
        transition: all 0.3s ease;
    `;
    
    scrollToTop.onclick = () => window.scrollTo({ top: 0, behavior: 'smooth' });
    document.body.appendChild(scrollToTop);
    
    // Show/hide scroll to top button
    window.addEventListener('scroll', () => {
        if (window.scrollY > 300) {
            scrollToTop.style.display = 'flex';
        } else {
            scrollToTop.style.display = 'none';
        }
    });
    
    // Add hover effects to vehicle cards
    document.addEventListener('mouseover', (e) => {
        if (e.target.closest('.vehicle-card')) {
            e.target.closest('.vehicle-card').style.transform = 'translateY(-4px) scale(1.02)';
        }
    });
    
    document.addEventListener('mouseout', (e) => {
        if (e.target.closest('.vehicle-card')) {
            e.target.closest('.vehicle-card').style.transform = '';
        }
    });
}

// Initialize extra features when DOM is ready
document.addEventListener('DOMContentLoaded', addInteractiveFeatures);

console.log('Dashboard JavaScript loaded successfully!');
