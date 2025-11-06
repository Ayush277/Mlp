// Vehicle data - will be loaded from the same source as dashboard
let allVehicles = [];
let selectedVehicle1 = null;
let selectedVehicle2 = null;

// Payment system variables
let currentVehicleToPurchase = null;
let paymentModal = null;

// DOM elements
let notification;

// Helper function for currency formatting
function formatCurrency(amount) {
    return new Intl.NumberFormat('en-IN', {
        style: 'currency',
        currency: 'INR',
        maximumFractionDigits: 0
    }).format(amount);
}

// Initialize the compare page
document.addEventListener('DOMContentLoaded', function() {
    initializeComparePage();
    // Add a small delay to ensure other systems are initialized first
    setTimeout(initializePaymentSystem, 500);
});

function initializeComparePage() {
    // Get DOM elements
    notification = document.getElementById('notification');
    
    // Load vehicle data
    loadVehicleData();
    
    // Setup event listeners
    setupEventListeners();
    
    // Load user preferences
    loadUserPreferences();
    
    // Ensure dropdowns are populated after DOM is ready
    setTimeout(() => {
        updateVehicleDropdown(1);
        updateVehicleDropdown(2);
    }, 100);
    
    console.log('AutoPrice Compass Compare Page Initialized');
}

function loadVehicleData() {
    // Same vehicle data as dashboard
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

    // Initialize vehicle dropdowns with all vehicles initially
    console.log('Initializing vehicle dropdowns with', allVehicles.length, 'vehicles');
    
    // Populate both dropdowns with all vehicles initially
    const dropdown1 = document.getElementById('vehicle1Select');
    const dropdown2 = document.getElementById('vehicle2Select');
    
    if (dropdown1) {
        dropdown1.innerHTML = '<option value="">Select a vehicle...</option>';
        allVehicles.forEach(vehicle => {
            const option = document.createElement('option');
            option.value = vehicle.id;
            option.textContent = `${vehicle.brand} ${vehicle.name} - ${formatCurrency(vehicle.price)}`;
            dropdown1.appendChild(option);
        });
    }
    
    if (dropdown2) {
        dropdown2.innerHTML = '<option value="">Select a vehicle...</option>';
        allVehicles.forEach(vehicle => {
            const option = document.createElement('option');
            option.value = vehicle.id;
            option.textContent = `${vehicle.brand} ${vehicle.name} - ${formatCurrency(vehicle.price)}`;
            dropdown2.appendChild(option);
        });
    }
    
    console.log('Initial dropdowns populated with all vehicles');
}

function setupEventListeners() {
    // Vehicle type filters
    document.getElementById('vehicleType1').addEventListener('change', () => updateVehicleDropdown(1));
    document.getElementById('vehicleType2').addEventListener('change', () => updateVehicleDropdown(2));
    
    // Price range filters
    document.getElementById('priceRange1').addEventListener('change', () => updateVehicleDropdown(1));
    document.getElementById('priceRange2').addEventListener('change', () => updateVehicleDropdown(2));
    
    // Mileage range filters
    document.getElementById('mileageRange1').addEventListener('change', () => updateVehicleDropdown(1));
    document.getElementById('mileageRange2').addEventListener('change', () => updateVehicleDropdown(2));
    
    // Vehicle selection
    document.getElementById('vehicle1Select').addEventListener('change', (e) => selectVehicle(1, e.target.value));
    document.getElementById('vehicle2Select').addEventListener('change', (e) => selectVehicle(2, e.target.value));
    
    // Compare button
    document.getElementById('compareBtn').addEventListener('click', compareVehicles);
    
    // Reset comparison
    document.getElementById('resetComparison').addEventListener('click', resetComparison);
    
    // Logout button
    document.getElementById('logoutBtn').addEventListener('click', logout);
}

function updateVehicleDropdown(vehicleNumber) {
    const vehicleTypeSelect = document.getElementById(`vehicleType${vehicleNumber}`);
    const priceRangeSelect = document.getElementById(`priceRange${vehicleNumber}`);
    const mileageRangeSelect = document.getElementById(`mileageRange${vehicleNumber}`);
    const dropdown = document.getElementById(`vehicle${vehicleNumber}Select`);
    
    if (!vehicleTypeSelect || !priceRangeSelect || !mileageRangeSelect || !dropdown) {
        console.error('One or more filter elements not found for vehicle', vehicleNumber);
        return;
    }
    
    const vehicleType = vehicleTypeSelect.value;
    const priceRange = priceRangeSelect.value;
    const mileageRange = mileageRangeSelect.value;
    
    console.log(`Updating dropdown ${vehicleNumber}:`, { vehicleType, priceRange, mileageRange });
    
    // Filter vehicles based on criteria
    let filteredVehicles = allVehicles.filter(vehicle => {
        const matchesType = vehicleType === 'all' || vehicle.type === vehicleType;
        const matchesPrice = checkPriceRange(vehicle.price, priceRange);
        const matchesMileage = checkMileageRange(vehicle.mileage, mileageRange);
        
        return matchesType && matchesPrice && matchesMileage;
    });
    
    console.log(`Filtered vehicles for dropdown ${vehicleNumber}:`, filteredVehicles.length);
    
    // Store current selection
    const currentSelection = dropdown.value;
    
    // Clear and populate dropdown
    dropdown.innerHTML = '<option value="">Select a vehicle...</option>';
    
    filteredVehicles.forEach(vehicle => {
        const option = document.createElement('option');
        option.value = vehicle.id;
        option.textContent = `${vehicle.brand} ${vehicle.name} - ${formatCurrency(vehicle.price)}`;
        dropdown.appendChild(option);
    });
    
    // Restore selection if it still exists in filtered list
    if (currentSelection && filteredVehicles.some(v => v.id == currentSelection)) {
        dropdown.value = currentSelection;
    }
    
    console.log(`Added ${filteredVehicles.length} options to dropdown ${vehicleNumber}`);
}

function checkPriceRange(price, range) {
    if (range === 'all') return true;
    
    const [min, max] = range.split('-').map(Number);
    return price >= min && (max ? price <= max : true);
}

function checkMileageRange(mileage, range) {
    if (range === 'all') return true;
    
    const [min, max] = range.split('-').map(Number);
    return mileage >= min && (max ? mileage <= max : true);
}

function selectVehicle(vehicleNumber, vehicleId) {
    if (!vehicleId) {
        // Clear selection
        if (vehicleNumber === 1) {
            selectedVehicle1 = null;
        } else {
            selectedVehicle2 = null;
        }
        updateVehiclePreview(vehicleNumber, null);
        updateCompareButton();
        return;
    }
    
    const vehicle = allVehicles.find(v => v.id == vehicleId);
    if (!vehicle) return;
    
    if (vehicleNumber === 1) {
        selectedVehicle1 = vehicle;
    } else {
        selectedVehicle2 = vehicle;
    }
    
    updateVehiclePreview(vehicleNumber, vehicle);
    updateCompareButton();
}

function updateVehiclePreview(vehicleNumber, vehicle) {
    const container = document.getElementById(`selectedVehicle${vehicleNumber}`);
    
    if (!vehicle) {
        container.innerHTML = `
            <div class="placeholder">
                <i class="fas fa-plus-circle"></i>
                <p>No vehicle selected</p>
            </div>
        `;
        container.classList.remove('has-vehicle');
        return;
    }
    
    const vehicleIcon = vehicle.type === 'car' ? 'fa-car' : 'fa-motorcycle';
    
    container.innerHTML = `
        <div class="vehicle-preview">
            ${vehicle.image ? 
                `<img src="${vehicle.image}" alt="${vehicle.name}" onerror="this.style.display='none'; this.nextElementSibling.style.display='block';">
                 <i class="fas ${vehicleIcon}" style="display: none; font-size: 48px; color: #2563eb; margin-bottom: 12px;"></i>` : 
                `<i class="fas ${vehicleIcon}" style="font-size: 48px; color: #2563eb; margin-bottom: 12px;"></i>`
            }
            <h4>${vehicle.name}</h4>
            <p>${vehicle.brand} • ${vehicle.year}</p>
            <div class="price">${formatCurrency(vehicle.price)}</div>
        </div>
    `;
    
    container.classList.add('has-vehicle');
}

function updateCompareButton() {
    const compareBtn = document.getElementById('compareBtn');
    const canCompare = selectedVehicle1 && selectedVehicle2;
    
    compareBtn.disabled = !canCompare;
    
    if (canCompare) {
        compareBtn.innerHTML = '<i class="fas fa-balance-scale"></i> Compare Vehicles';
    } else {
        compareBtn.innerHTML = '<i class="fas fa-balance-scale"></i> Select Both Vehicles to Compare';
    }
}

function compareVehicles() {
    if (!selectedVehicle1 || !selectedVehicle2) {
        showNotification('Please select both vehicles to compare', 'error');
        return;
    }
    
    // Show comparison section
    document.getElementById('comparisonSection').style.display = 'block';
    
    // Populate comparison cards
    populateComparisonCard(1, selectedVehicle1);
    populateComparisonCard(2, selectedVehicle2);
    
    // Update comparison stats
    updateComparisonStats();
    
    // Generate recommendation
    generateRecommendation();
    
    // Show buy buttons
    showBuyButtons();
    
    // Smooth scroll to results
    document.getElementById('comparisonSection').scrollIntoView({
        behavior: 'smooth',
        block: 'start'
    });
    
    showNotification('Comparison completed! Check the results below.', 'success');
}

function populateComparisonCard(cardNumber, vehicle) {
    const card = document.getElementById(`comparisonCard${cardNumber}`);
    const vehicleIcon = vehicle.type === 'car' ? 'fa-car' : 'fa-motorcycle';
    
    card.innerHTML = `
        ${vehicle.image ? 
            `<img src="${vehicle.image}" alt="${vehicle.name}" onerror="this.style.display='none'; this.nextElementSibling.style.display='block';">
             <i class="fas ${vehicleIcon}" style="display: none; font-size: 80px; color: #2563eb; margin-bottom: 16px;"></i>` : 
            `<i class="fas ${vehicleIcon}" style="font-size: 80px; color: #2563eb; margin-bottom: 16px;"></i>`
        }
        <h3>${vehicle.name}</h3>
        <div class="brand">${vehicle.brand}</div>
        
        <div class="comparison-specs">
            <div class="spec-row">
                <span class="spec-label">Type</span>
                <span class="spec-value">${vehicle.type.charAt(0).toUpperCase() + vehicle.type.slice(1)}</span>
            </div>
            <div class="spec-row">
                <span class="spec-label">Engine</span>
                <span class="spec-value">${vehicle.engine}</span>
            </div>
            <div class="spec-row">
                <span class="spec-label">Fuel Type</span>
                <span class="spec-value">${vehicle.fuelType}</span>
            </div>
            <div class="spec-row">
                <span class="spec-label">Transmission</span>
                <span class="spec-value">${vehicle.transmission}</span>
            </div>
            <div class="spec-row">
                <span class="spec-label">Mileage</span>
                <span class="spec-value">${vehicle.mileage} km/l</span>
            </div>
            <div class="spec-row">
                <span class="spec-label">Year</span>
                <span class="spec-value">${vehicle.year}</span>
            </div>
        </div>
        
        <div class="comparison-price">${formatCurrency(vehicle.price)}</div>
    `;
}

function updateComparisonStats() {
    // Price comparison
    const maxPrice = Math.max(selectedVehicle1.price, selectedVehicle2.price);
    const price1Percent = (selectedVehicle1.price / maxPrice) * 100;
    const price2Percent = (selectedVehicle2.price / maxPrice) * 100;
    
    document.getElementById('priceProgress1').style.width = `${price1Percent}%`;
    document.getElementById('priceProgress2').style.width = `${price2Percent}%`;
    document.getElementById('priceValue1').textContent = formatCurrency(selectedVehicle1.price);
    document.getElementById('priceValue2').textContent = formatCurrency(selectedVehicle2.price);
    
    // Mileage comparison
    const maxMileage = Math.max(selectedVehicle1.mileage, selectedVehicle2.mileage);
    const mileage1Percent = (selectedVehicle1.mileage / maxMileage) * 100;
    const mileage2Percent = (selectedVehicle2.mileage / maxMileage) * 100;
    
    document.getElementById('mileageProgress1').style.width = `${mileage1Percent}%`;
    document.getElementById('mileageProgress2').style.width = `${mileage2Percent}%`;
    document.getElementById('mileageValue1').textContent = `${selectedVehicle1.mileage} km/l`;
    document.getElementById('mileageValue2').textContent = `${selectedVehicle2.mileage} km/l`;
    
    // Determine winner cards
    const winner = determineWinner();
    document.querySelectorAll('.comparison-card').forEach(card => card.classList.remove('winner'));
    
    if (winner === 1) {
        document.getElementById('comparisonCard1').classList.add('winner');
    } else if (winner === 2) {
        document.getElementById('comparisonCard2').classList.add('winner');
    }
}

function determineWinner() {
    let score1 = 0;
    let score2 = 0;
    
    // Price scoring (lower is better)
    if (selectedVehicle1.price < selectedVehicle2.price) {
        score1 += 2;
    } else if (selectedVehicle2.price < selectedVehicle1.price) {
        score2 += 2;
    } else {
        score1 += 1;
        score2 += 1;
    }
    
    // Mileage scoring (higher is better)
    if (selectedVehicle1.mileage > selectedVehicle2.mileage) {
        score1 += 2;
    } else if (selectedVehicle2.mileage > selectedVehicle1.mileage) {
        score2 += 2;
    } else {
        score1 += 1;
        score2 += 1;
    }
    
    // Additional factors
    // Newer year gets bonus point
    if (selectedVehicle1.year >= selectedVehicle2.year) {
        score1 += 0.5;
    } else {
        score2 += 0.5;
    }
    
    // Electric vehicles get bonus for eco-friendliness
    if (selectedVehicle1.fuelType === 'Electric') score1 += 1;
    if (selectedVehicle2.fuelType === 'Electric') score2 += 1;
    
    if (score1 > score2) return 1;
    if (score2 > score1) return 2;
    return 0; // Tie
}

function generateRecommendation() {
    const winner = determineWinner();
    const recommendedVehicle = winner === 1 ? selectedVehicle1 : winner === 2 ? selectedVehicle2 : null;
    const card = document.getElementById('recommendationCard');
    
    if (!recommendedVehicle) {
        card.innerHTML = `
            <h3><i class="fas fa-balance-scale"></i> It's a Tie!</h3>
            <p>Both vehicles have their own strengths. The choice depends on your personal preferences and specific needs.</p>
            <div class="recommendation-reasons">
                <div class="reason-item">
                    <i class="fas fa-heart"></i>
                    <h4>Personal Choice</h4>
                    <p>Consider your lifestyle and preferences</p>
                </div>
                <div class="reason-item">
                    <i class="fas fa-road"></i>
                    <h4>Usage Pattern</h4>
                    <p>Think about your daily driving needs</p>
                </div>
            </div>
        `;
        return;
    }
    
    const reasons = [];
    
    // Price advantage
    if (recommendedVehicle.price < (winner === 1 ? selectedVehicle2.price : selectedVehicle1.price)) {
        const savings = Math.abs(recommendedVehicle.price - (winner === 1 ? selectedVehicle2.price : selectedVehicle1.price));
        reasons.push({
            icon: 'fas fa-rupee-sign',
            title: 'Better Value',
            description: `Save ${formatCurrency(savings)} compared to the other option`
        });
    }
    
    // Mileage advantage
    if (recommendedVehicle.mileage > (winner === 1 ? selectedVehicle2.mileage : selectedVehicle1.mileage)) {
        const mileageDiff = (recommendedVehicle.mileage - (winner === 1 ? selectedVehicle2.mileage : selectedVehicle1.mileage)).toFixed(1);
        reasons.push({
            icon: 'fas fa-gas-pump',
            title: 'Better Fuel Economy',
            description: `${mileageDiff} km/l more efficient than the alternative`
        });
    }
    
    // Environmental factor
    if (recommendedVehicle.fuelType === 'Electric') {
        reasons.push({
            icon: 'fas fa-leaf',
            title: 'Eco-Friendly',
            description: 'Zero emissions for a cleaner environment'
        });
    }
    
    // Default reasons if none above
    if (reasons.length === 0) {
        reasons.push({
            icon: 'fas fa-star',
            title: 'Overall Performance',
            description: 'Best balance of price and features'
        });
    }
    
    card.innerHTML = `
        <h3><i class="fas fa-trophy"></i> Recommended: ${recommendedVehicle.brand} ${recommendedVehicle.name}</h3>
        <p>Based on our analysis of price, mileage, and other factors, this vehicle offers the best value for your money.</p>
        <div class="recommendation-reasons">
            ${reasons.map(reason => `
                <div class="reason-item">
                    <i class="${reason.icon}"></i>
                    <h4>${reason.title}</h4>
                    <p>${reason.description}</p>
                </div>
            `).join('')}
        </div>
    `;
}

function showBuyButtons() {
    const winner = determineWinner();
    
    // Show all buy buttons
    document.getElementById('buyVehicle1').style.display = 'flex';
    document.getElementById('buyVehicle2').style.display = 'flex';
    
    // Update button texts
    document.getElementById('buyVehicle1').innerHTML = `
        <i class="fas fa-shopping-cart"></i>
        Buy ${selectedVehicle1.name}
    `;
    document.getElementById('buyVehicle2').innerHTML = `
        <i class="fas fa-shopping-cart"></i>
        Buy ${selectedVehicle2.name}
    `;
    
    // Show and style recommended button
    const recommendedBtn = document.getElementById('buyRecommended');
    if (winner !== 0) {
        const recommendedVehicle = winner === 1 ? selectedVehicle1 : selectedVehicle2;
        recommendedBtn.style.display = 'flex';
        recommendedBtn.innerHTML = `
            <i class="fas fa-star"></i>
            Buy Recommended (${recommendedVehicle.name})
        `;
    } else {
        recommendedBtn.style.display = 'none';
    }
    
    // Add event listeners
    document.getElementById('buyVehicle1').onclick = () => buyVehicle(selectedVehicle1);
    document.getElementById('buyVehicle2').onclick = () => buyVehicle(selectedVehicle2);
    document.getElementById('buyRecommended').onclick = () => {
        const recommendedVehicle = winner === 1 ? selectedVehicle1 : selectedVehicle2;
        buyVehicle(recommendedVehicle);
    };
}

function buyVehicle(vehicle) {
    currentVehicleToPurchase = vehicle;
    openPaymentModal();
}

function resetComparison() {
    // Clear selections
    selectedVehicle1 = null;
    selectedVehicle2 = null;
    
    // Reset form values
    document.getElementById('vehicleType1').value = 'all';
    document.getElementById('vehicleType2').value = 'all';
    document.getElementById('priceRange1').value = 'all';
    document.getElementById('priceRange2').value = 'all';
    document.getElementById('mileageRange1').value = 'all';
    document.getElementById('mileageRange2').value = 'all';
    document.getElementById('vehicle1Select').value = '';
    document.getElementById('vehicle2Select').value = '';
    
    // Reset vehicle previews
    updateVehiclePreview(1, null);
    updateVehiclePreview(2, null);
    
    // Update dropdowns
    updateVehicleDropdown(1);
    updateVehicleDropdown(2);
    
    // Update compare button
    updateCompareButton();
    
    // Hide comparison section
    document.getElementById('comparisonSection').style.display = 'none';
    
    // Scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });
    
    showNotification('Comparison reset. Select vehicles to compare again.', 'success');
}

function loadUserPreferences() {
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

// Add keyboard shortcuts
document.addEventListener('keydown', function(e) {
    // Escape to reset comparison
    if (e.key === 'Escape') {
        resetComparison();
    }
    
    // Enter to compare if both vehicles selected
    if (e.key === 'Enter' && selectedVehicle1 && selectedVehicle2) {
        compareVehicles();
    }
});

console.log('Compare JavaScript loaded successfully!');

// Payment system initialization
function initializePaymentSystem() {
    paymentModal = document.getElementById('paymentModal');
    
    // Payment method selection
    document.querySelectorAll('.payment-option').forEach(option => {
        option.addEventListener('click', () => selectPaymentMethod(option.dataset.method));
    });
    
    // Payment modal close
    document.getElementById('closePaymentModal').addEventListener('click', closePaymentModal);
    paymentModal.addEventListener('click', (e) => {
        if (e.target === paymentModal) closePaymentModal();
    });
    
    // Payment form handlers
    setupPaymentHandlers();
    
    console.log('Payment system initialized');
}

function selectPaymentMethod(method) {
    // Update active payment option
    document.querySelectorAll('.payment-option').forEach(opt => opt.classList.remove('active'));
    document.querySelector(`[data-method="${method}"]`).classList.add('active');
    
    // Show corresponding payment section
    document.querySelectorAll('.payment-section').forEach(section => section.classList.remove('active'));
    document.getElementById(`${method}Payment`).classList.add('active');
    
    // Generate QR code if QR method is selected
    if (method === 'qr') {
        generateQRCode();
    }
}

function generateQRCode() {
    const qrContainer = document.getElementById('qrCode');
    const vehicle = currentVehicleToPurchase;
    
    if (!vehicle) return;
    
    // Create QR code content (UPI payment string)
    const upiString = `upi://pay?pa=8789019185@pthdfc&pn=AutoPrice%20Compass&am=${vehicle.price}&cu=INR&tn=Purchase%20${encodeURIComponent(vehicle.brand)}%20${encodeURIComponent(vehicle.name)}`;
    
    // Display real Paytm QR code with timer
    qrContainer.innerHTML = `
        <div class="qr-code-container">
            <div class="payment-timer" id="paymentTimer">
                <div class="timer-display">
                    <i class="fas fa-clock"></i>
                    <span id="timerText">05:00</span>
                </div>
                <div class="timer-message">Complete payment within</div>
            </div>
            <div class="qr-code-image" onclick="simulateQRPayment()">
                <img src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAfAAAAHwCAYAAABJmFZ1AAAABHNCSVQICAgIfAhkiAAAAAlwSFlzAAAKywAACssBDQ" 
                     alt="Paytm QR Code" class="paytm-qr" />
                <div class="qr-overlay">
                    <div class="scan-animation"></div>
                    <p>Scan with any UPI app</p>
                </div>
            </div>
            <div class="payment-details">
                <div class="upi-id">
                    <i class="fas fa-copy" onclick="copyUPIId()"></i>
                    <span>8789019185@pthdfc</span>
                </div>
                <div class="amount-display">${formatCurrency(vehicle.price)}</div>
            </div>
        </div>
    `;
    
    // Start the payment timer
    startPaymentTimer();
}

function setupPaymentHandlers() {
    // UPI Payment
    document.getElementById('payWithUPI').addEventListener('click', () => {
        const upiId = document.getElementById('upiId').value;
        if (!upiId) {
            showNotification('Please enter UPI ID', 'error');
            return;
        }
        processPayment('upi');
    });
    
    document.getElementById('upiPayBtn').addEventListener('click', () => {
        const upiId = document.getElementById('upiIdInput').value;
        if (!upiId) {
            showNotification('Please enter UPI ID', 'error');
            return;
        }
        processPayment('upi');
    });
    
    // Card Payment
    document.getElementById('cardPayBtn').addEventListener('click', () => {
        if (validateCardForm()) {
            processPayment('card');
        }
    });
    
    // Net Banking
    document.getElementById('netbankingPayBtn').addEventListener('click', () => {
        const bank = document.getElementById('bankSelect').value;
        if (!bank) {
            showNotification('Please select your bank', 'error');
            return;
        }
        processPayment('netbanking');
    });
    
    // Card number formatting
    document.getElementById('cardNumber').addEventListener('input', formatCardNumber);
    document.getElementById('expiryDate').addEventListener('input', formatExpiryDate);
    
    // Success actions
    document.getElementById('downloadReceipt').addEventListener('click', downloadReceipt);
    document.getElementById('backToDashboard').addEventListener('click', () => {
        closePaymentModal();
        window.location.href = 'dashboard.html';
    });
}

function openPaymentModal() {
    if (!currentVehicleToPurchase) return;
    
    const vehicle = currentVehicleToPurchase;
    
    // Update modal title
    document.getElementById('paymentModalTitle').textContent = `Purchase ${vehicle.brand} ${vehicle.name}`;
    
    // Update purchase summary
    const summaryContainer = document.getElementById('purchaseSummary');
    const vehicleIcon = vehicle.type === 'car' ? 'fa-car' : 'fa-motorcycle';
    
    summaryContainer.innerHTML = `
        ${vehicle.image ? 
            `<img src="${vehicle.image}" alt="${vehicle.name}" onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';">
             <div style="display: none; width: 120px; height: 80px; background: rgba(255,255,255,0.2); border-radius: 8px; align-items: center; justify-content: center; color: white; font-size: 36px;">
                 <i class="fas ${vehicleIcon}"></i>
             </div>` : 
            `<div style="width: 120px; height: 80px; background: rgba(255,255,255,0.2); border-radius: 8px; display: flex; align-items: center; justify-content: center; color: white; font-size: 36px;">
                 <i class="fas ${vehicleIcon}"></i>
             </div>`
        }
        <div class="purchase-info">
            <h3>${vehicle.brand} ${vehicle.name}</h3>
            <p><i class="fas fa-calendar"></i> ${vehicle.year} Model</p>
            <p><i class="fas fa-cog"></i> ${vehicle.engine} Engine</p>
            <p><i class="fas fa-gas-pump"></i> ${vehicle.mileage} km/l</p>
            <div class="purchase-price">${formatCurrency(vehicle.price)}</div>
        </div>
    `;
    
    // Set amounts in payment forms
    document.getElementById('upiAmount').value = formatCurrency(vehicle.price);
    
    // Reset payment sections
    selectPaymentMethod('qr');
    hidePaymentSteps();
    
    // Show modal
    paymentModal.classList.add('show');
    document.body.style.overflow = 'hidden';
    
    showNotification('Complete your purchase using your preferred payment method', 'success');
}

function closePaymentModal() {
    paymentModal.classList.remove('show');
    document.body.style.overflow = '';
    currentVehicleToPurchase = null;
    
    // Reset forms
    resetPaymentForms();
}

function simulateQRPayment() {
    showNotification('QR Code scanned! Redirecting to payment app...', 'success');
    setTimeout(() => {
        processPayment('qr');
    }, 1500);
}

function processPayment(method) {
    if (!currentVehicleToPurchase) return;
    
    // Show processing state
    showPaymentProcessing();
    
    // Simulate payment processing
    setTimeout(() => {
        // Simulate success (in real app, this would be based on actual payment response)
        const success = Math.random() > 0.1; // 90% success rate for demo
        
        if (success) {
            showPaymentSuccess();
        } else {
            showPaymentError();
        }
    }, 3000); // 3 second processing time
}

function showPaymentProcessing() {
    hidePaymentSteps();
    document.getElementById('paymentProcessing').style.display = 'block';
}

function showPaymentSuccess() {
    const vehicle = currentVehicleToPurchase;
    const orderId = generateOrderId();
    
    // Update order details
    document.getElementById('orderDetails').innerHTML = `
        <div class="order-row">
            <span>Order ID:</span>
            <span>${orderId}</span>
        </div>
        <div class="order-row">
            <span>Vehicle:</span>
            <span>${vehicle.brand} ${vehicle.name}</span>
        </div>
        <div class="order-row">
            <span>Model Year:</span>
            <span>${vehicle.year}</span>
        </div>
        <div class="order-row">
            <span>Payment Date:</span>
            <span>${new Date().toLocaleDateString()}</span>
        </div>
        <div class="order-row">
            <span>Total Amount:</span>
            <span>${formatCurrency(vehicle.price)}</span>
        </div>
    `;
    
    hidePaymentSteps();
    document.getElementById('paymentSuccess').style.display = 'block';
    
    // Save purchase to localStorage for order history
    savePurchaseToHistory(vehicle, orderId);
    
    showNotification('🎉 Vehicle purchased successfully!', 'success');
}

function showPaymentError() {
    hidePaymentSteps();
    showNotification('Payment failed. Please try again.', 'error');
    
    setTimeout(() => {
        selectPaymentMethod('qr');
    }, 2000);
}

function hidePaymentSteps() {
    document.getElementById('paymentProcessing').style.display = 'none';
    document.getElementById('paymentSuccess').style.display = 'none';
    document.querySelectorAll('.payment-section').forEach(section => {
        section.style.display = 'none';
    });
    document.querySelector('.payment-methods').style.display = 'none';
}

function validateCardForm() {
    const cardNumber = document.getElementById('cardNumber').value;
    const expiryDate = document.getElementById('expiryDate').value;
    const cvv = document.getElementById('cvv').value;
    const cardholderName = document.getElementById('cardholderName').value;
    
    if (!cardNumber || cardNumber.replace(/\s/g, '').length < 16) {
        showNotification('Please enter a valid card number', 'error');
        return false;
    }
    
    if (!expiryDate || !expiryDate.match(/^\d{2}\/\d{2}$/)) {
        showNotification('Please enter valid expiry date (MM/YY)', 'error');
        return false;
    }
    
    if (!cvv || cvv.length < 3) {
        showNotification('Please enter a valid CVV', 'error');
        return false;
    }
    
    if (!cardholderName || cardholderName.length < 2) {
        showNotification('Please enter cardholder name', 'error');
        return false;
    }
    
    return true;
}

function formatCardNumber(e) {
    let value = e.target.value.replace(/\D/g, '');
    value = value.substring(0, 16);
    value = value.replace(/(\d{4})(?=\d)/g, '$1 ');
    e.target.value = value;
}

function formatExpiryDate(e) {
    let value = e.target.value.replace(/\D/g, '');
    value = value.substring(0, 4);
    if (value.length >= 2) {
        value = value.substring(0, 2) + '/' + value.substring(2);
    }
    e.target.value = value;
}

function generateOrderId() {
    return 'APC' + Date.now().toString().slice(-8) + Math.floor(Math.random() * 1000);
}

function savePurchaseToHistory(vehicle, orderId) {
    const purchases = JSON.parse(localStorage.getItem('autoprice_purchases') || '[]');
    
    const purchase = {
        orderId,
        vehicle,
        purchaseDate: new Date().toISOString(),
        amount: vehicle.price,
        status: 'completed'
    };
    
    purchases.unshift(purchase);
    localStorage.setItem('autoprice_purchases', JSON.stringify(purchases));
}

function downloadReceipt() {
    const vehicle = currentVehicleToPurchase;
    const orderId = document.querySelector('.order-row span:nth-child(2)').textContent;
    
    // Create receipt content
    const receiptContent = `
        AutoPrice Compass - Purchase Receipt
        ===================================
        
        Order ID: ${orderId}
        Date: ${new Date().toLocaleDateString()}
        
        Vehicle Details:
        ---------------
        Brand: ${vehicle.brand}
        Model: ${vehicle.name}
        Year: ${vehicle.year}
        Engine: ${vehicle.engine}
        Mileage: ${vehicle.mileage} km/l
        Fuel Type: ${vehicle.fuelType}
        Transmission: ${vehicle.transmission}
        
        Payment Details:
        ---------------
        Amount: ${formatCurrency(vehicle.price)}
        Status: Completed
        
        Thank you for choosing AutoPrice Compass!
        
        For support: support@autopricecompass.com
        Website: www.autopricecompass.com
    `;
    
    // Create and download receipt file
    const blob = new Blob([receiptContent], { type: 'text/plain' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `AutoPrice_Receipt_${orderId}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    window.URL.revokeObjectURL(url);
    
    showNotification('Receipt downloaded successfully!', 'success');
}

function resetPaymentForms() {
    // Reset all form inputs
    document.querySelectorAll('.payment-section input').forEach(input => {
        input.value = '';
    });
    
    document.getElementById('bankSelect').value = '';
    
    // Show payment methods again
    document.querySelector('.payment-methods').style.display = 'block';
    
    // Hide processing/success screens
    hidePaymentSteps();
}
