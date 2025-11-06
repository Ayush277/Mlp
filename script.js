document.addEventListener('DOMContentLoaded', function() {
    // Elements
    const loginForm = document.getElementById('loginForm');
    const emailInput = document.getElementById('email');
    const passwordInput = document.getElementById('password');
    const togglePassword = document.getElementById('togglePassword');
    const rememberMeCheckbox = document.getElementById('rememberMe');
    const loginBtn = document.querySelector('.login-btn');
    const loader = document.getElementById('loader');
    const notification = document.getElementById('notification');
    const notificationMessage = document.getElementById('notificationMessage');

    // Initialize
    init();

    function init() {
        // Load saved preferences
        loadSavedCredentials();
        
        // Add event listeners
        addEventListeners();
        
        // Add input animations
        addInputAnimations();
    }

    function addEventListeners() {
        // Form submission
        loginForm.addEventListener('submit', handleLogin);
        
        // Password toggle
        togglePassword.addEventListener('click', togglePasswordVisibility);
        
        // Social login buttons
        document.querySelector('.google-btn').addEventListener('click', () => handleSocialLogin('google'));
        document.querySelector('.microsoft-btn').addEventListener('click', () => handleSocialLogin('microsoft'));
        
        // Input validation
        emailInput.addEventListener('blur', validateEmail);
        passwordInput.addEventListener('blur', validatePassword);
        
        // Remember me functionality
        rememberMeCheckbox.addEventListener('change', handleRememberMe);
        
        // Forgot password
        document.querySelector('.forgot-password').addEventListener('click', handleForgotPassword);
        
        // Sign up link
        document.querySelector('.signup-link a').addEventListener('click', handleSignUp);
        
        // Keyboard shortcuts
        document.addEventListener('keydown', handleKeyboardShortcuts);
    }

    function addInputAnimations() {
        const inputs = document.querySelectorAll('input[type="email"], input[type="password"]');
        
        inputs.forEach(input => {
            input.addEventListener('focus', function() {
                this.parentElement.classList.add('focused');
            });
            
            input.addEventListener('blur', function() {
                if (!this.value) {
                    this.parentElement.classList.remove('focused');
                }
            });
            
            // Check if input has value on load
            if (input.value) {
                input.parentElement.classList.add('focused');
            }
        });
    }

    async function handleLogin(e) {
        e.preventDefault();
        
        const email = emailInput.value.trim();
        const password = passwordInput.value;
        
        // Validate inputs
        if (!validateEmail() || !validatePassword()) {
            return;
        }
        
        // Show loading state
        setLoadingState(true);
        
        try {
            // Simulate API call
            const response = await mockLogin(email, password);
            
            if (response.success) {
                // Save credentials if remember me is checked
                if (rememberMeCheckbox.checked) {
                    saveCredentials(email);
                }
                
                showNotification('Login successful! Welcome back.', 'success');
                
                // Redirect after delay
                setTimeout(() => {
                    window.location.href = 'dashboard.html';
                }, 1500);
            } else {
                throw new Error(response.message || 'Login failed');
            }
        } catch (error) {
            showNotification(error.message || 'Login failed. Please try again.', 'error');
        } finally {
            setLoadingState(false);
        }
    }

    function mockLogin(email, password) {
        return new Promise((resolve) => {
            setTimeout(() => {
                // Mock validation
                const validCredentials = [
                    { email: 'admin@autoprice.com', password: 'admin123' },
                    { email: 'user@example.com', password: 'password123' },
                    { email: 'demo@autoprice.com', password: 'demo123' }
                ];
                
                const user = validCredentials.find(cred => 
                    cred.email === email && cred.password === password
                );
                
                if (user) {
                    resolve({ success: true, user: { email: user.email } });
                } else {
                    resolve({ success: false, message: 'Invalid email or password' });
                }
            }, 1500); // Simulate network delay
        });
    }

    function togglePasswordVisibility() {
        const type = passwordInput.getAttribute('type') === 'password' ? 'text' : 'password';
        passwordInput.setAttribute('type', type);
        
        // Update icon
        togglePassword.classList.toggle('fa-eye');
        togglePassword.classList.toggle('fa-eye-slash');
    }

    function validateEmail() {
        const email = emailInput.value.trim();
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        
        if (!email) {
            showInputError(emailInput, 'Email is required');
            return false;
        }
        
        if (!emailRegex.test(email)) {
            showInputError(emailInput, 'Please enter a valid email address');
            return false;
        }
        
        clearInputError(emailInput);
        return true;
    }

    function validatePassword() {
        const password = passwordInput.value;
        
        if (!password) {
            showInputError(passwordInput, 'Password is required');
            return false;
        }
        
        if (password.length < 6) {
            showInputError(passwordInput, 'Password must be at least 6 characters');
            return false;
        }
        
        clearInputError(passwordInput);
        return true;
    }

    function showInputError(input, message) {
        clearInputError(input);
        
        input.style.borderColor = 'var(--error-color)';
        
        const errorElement = document.createElement('div');
        errorElement.className = 'input-error';
        errorElement.textContent = message;
        errorElement.style.cssText = `
            color: var(--error-color);
            font-size: 12px;
            margin-top: 4px;
            animation: slideDown 0.3s ease;
        `;
        
        input.parentElement.parentElement.appendChild(errorElement);
    }

    function clearInputError(input) {
        input.style.borderColor = '';
        const errorElement = input.parentElement.parentElement.querySelector('.input-error');
        if (errorElement) {
            errorElement.remove();
        }
    }

    function setLoadingState(loading) {
        if (loading) {
            loginBtn.classList.add('loading');
            loginBtn.disabled = true;
        } else {
            loginBtn.classList.remove('loading');
            loginBtn.disabled = false;
        }
    }

    function showNotification(message, type = 'success') {
        notificationMessage.textContent = message;
        notification.className = `notification ${type}`;
        notification.classList.add('show');
        
        // Update icon based on type
        const icon = notification.querySelector('i');
        icon.className = type === 'success' ? 'fas fa-check-circle' : 'fas fa-exclamation-circle';
        
        // Auto hide after 5 seconds
        setTimeout(() => {
            notification.classList.remove('show');
        }, 5000);
    }

    function handleSocialLogin(provider) {
        showNotification(`Redirecting to ${provider} login...`, 'success');
        
        // Simulate social login redirect
        setTimeout(() => {
            // In a real app, this would redirect to the OAuth provider
            console.log(`Redirecting to ${provider} OAuth`);
            // window.location.href = `https://oauth.${provider}.com/authorize?...`;
        }, 1000);
    }

    function handleRememberMe() {
        if (!rememberMeCheckbox.checked) {
            // Clear saved credentials if unchecked
            localStorage.removeItem('autoprice_saved_email');
        }
    }

    function saveCredentials(email) {
        localStorage.setItem('autoprice_saved_email', email);
    }

    function loadSavedCredentials() {
        const savedEmail = localStorage.getItem('autoprice_saved_email');
        if (savedEmail) {
            emailInput.value = savedEmail;
            rememberMeCheckbox.checked = true;
            emailInput.parentElement.classList.add('focused');
        }
    }

    function handleForgotPassword(e) {
        e.preventDefault();
        showNotification('Password reset link sent to your email!', 'success');
        
        // In a real app, this would open a forgot password modal or redirect
        // For demo purposes, we'll just show a notification
    }

    function handleSignUp(e) {
        e.preventDefault();
        showNotification('Redirecting to sign up page...', 'success');
        
        // In a real app, this would redirect to the sign up page
        setTimeout(() => {
            // window.location.href = '/signup.html';
        }, 1000);
    }

    function handleKeyboardShortcuts(e) {
        // Enter key on email input focuses password input
        if (e.key === 'Enter' && document.activeElement === emailInput) {
            e.preventDefault();
            passwordInput.focus();
        }
    }

    // Add some extra animations and effects
    function addExtraEffects() {
        // Parallax effect for background circles
        document.addEventListener('mousemove', (e) => {
            const circles = document.querySelectorAll('.circle');
            const mouseX = e.clientX / window.innerWidth;
            const mouseY = e.clientY / window.innerHeight;
            
            circles.forEach((circle, index) => {
                const speed = (index + 1) * 0.5;
                const x = (mouseX - 0.5) * speed * 20;
                const y = (mouseY - 0.5) * speed * 20;
                
                circle.style.transform = `translate(${x}px, ${y}px)`;
            });
        });
        
        // Add ripple effect to buttons
        const buttons = document.querySelectorAll('button');
        buttons.forEach(button => {
            button.addEventListener('click', createRippleEffect);
        });
    }

    function createRippleEffect(e) {
        const button = e.currentTarget;
        const rect = button.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = e.clientX - rect.left - size / 2;
        const y = e.clientY - rect.top - size / 2;
        
        const ripple = document.createElement('span');
        ripple.style.cssText = `
            position: absolute;
            width: ${size}px;
            height: ${size}px;
            left: ${x}px;
            top: ${y}px;
            background: rgba(255, 255, 255, 0.3);
            border-radius: 50%;
            transform: scale(0);
            animation: ripple 0.6s ease-out;
            pointer-events: none;
        `;
        
        button.style.position = 'relative';
        button.style.overflow = 'hidden';
        button.appendChild(ripple);
        
        // Remove ripple after animation
        setTimeout(() => {
            ripple.remove();
        }, 600);
    }

    // Initialize extra effects
    addExtraEffects();

    // Add CSS for ripple animation
    const style = document.createElement('style');
    style.textContent = `
        @keyframes ripple {
            to {
                transform: scale(4);
                opacity: 0;
            }
        }
        
        @keyframes slideDown {
            from {
                opacity: 0;
                transform: translateY(-10px);
            }
            to {
                opacity: 1;
                transform: translateY(0);
            }
        }
        
        .input-wrapper.focused .input-icon {
            color: var(--primary-color);
        }
        
        .input-wrapper.focused input {
            border-color: var(--primary-color);
        }
    `;
    document.head.appendChild(style);
    
    console.log('AutoPrice Compass Login System Initialized');
    console.log('Demo Credentials:');
    console.log('Email: admin@autoprice.com, Password: admin123');
    console.log('Email: demo@autoprice.com, Password: demo123');
});
