document.addEventListener('DOMContentLoaded', () => {
    // ==========================================================================
    // Auth Modal Functionality (Login / Signup)
    // ==========================================================================
    const authModal = document.getElementById('auth-modal');
    const openAuthBtn = document.getElementById('open-auth-modal');
    const closeAuthBtn = document.getElementById('close-auth-modal');
    const tabLogin = document.getElementById('tab-login');
    const tabSignup = document.getElementById('tab-signup');
    const loginForm = document.getElementById('login-form');
    const signupForm = document.getElementById('signup-form');
    const switchToSignup = document.getElementById('switch-to-signup');
    const switchToLogin = document.getElementById('switch-to-login');
    const modalTermsLink = document.getElementById('modal-terms-link');

    // Open Modal
    openAuthBtn.addEventListener('click', () => {
        authModal.classList.add('active');
        document.body.style.overflow = 'hidden'; // Lock scrolling
    });

    // Close Modal
    const closeModal = () => {
        authModal.classList.remove('active');
        document.body.style.overflow = ''; // Unlock scrolling
    };

    closeAuthBtn.addEventListener('click', closeModal);
    
    // Close Modal by clicking outside content
    authModal.addEventListener('click', (e) => {
        if (e.target === authModal) {
            closeModal();
        }
    });

    // Close modal when pressing Escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && authModal.classList.contains('active')) {
            closeModal();
        }
    });

    // Switch Tabs
    const showLogin = () => {
        tabLogin.classList.add('active');
        tabSignup.classList.remove('active');
        loginForm.classList.add('active');
        signupForm.classList.remove('active');
    };

    const showSignup = () => {
        tabSignup.classList.add('active');
        tabLogin.classList.remove('active');
        signupForm.classList.add('active');
        loginForm.classList.remove('active');
    };

    tabLogin.addEventListener('click', showLogin);
    tabSignup.addEventListener('click', showSignup);
    switchToSignup.addEventListener('click', showSignup);
    switchToLogin.addEventListener('click', showLogin);
    modalTermsLink.addEventListener('click', closeModal);

    // Form Submissions
    loginForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const email = document.getElementById('login-email').value;
        alert(`Successfully logged in as: ${email}`);
        closeModal();
    });

    signupForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = document.getElementById('signup-name').value;
        alert(`Successfully registered account for: ${name}`);
        closeModal();
    });

    // ==========================================================================
    // Register Program Form Handling (Validation & Submission)
    // ==========================================================================
    const regForm = document.getElementById('registration-form');
    const nameInput = document.getElementById('reg-name');
    const emailInput = document.getElementById('reg-email');
    const phoneInput = document.getElementById('reg-phone');
    const villageInput = document.getElementById('reg-village');
    const roleInput = document.getElementById('reg-role');
    const successAlert = document.getElementById('reg-success');

    // Input Validation Helpers
    const validateField = (input, errorId, condition) => {
        const parent = input.parentElement;
        if (!condition) {
            parent.classList.add('has-error');
            return false;
        } else {
            parent.classList.remove('has-error');
            return true;
        }
    };

    regForm.addEventListener('submit', (e) => {
        e.preventDefault();

        // Validation Rules
        const nameValid = validateField(nameInput, 'name-error', nameInput.value.trim().length >= 2);
        const emailValid = validateField(emailInput, 'email-error', /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailInput.value));
        const phoneValid = validateField(phoneInput, 'phone-error', /^[6-9]\d{9}$/.test(phoneInput.value.replace(/\s+/g, '').replace('+91', '')));
        const villageValid = validateField(villageInput, 'village-error', villageInput.value.trim().length >= 2);
        const roleValid = validateField(roleInput, 'role-error', roleInput.value !== '');

        if (nameValid && emailValid && phoneValid && villageValid && roleValid) {
            // Show Success Notification
            successAlert.style.display = 'flex';
            
            // Log form data mock
            console.log('Registration Submitted:', {
                name: nameInput.value,
                email: emailInput.value,
                phone: phoneInput.value,
                village: villageInput.value,
                role: roleInput.value,
                message: document.getElementById('reg-message').value
            });

            // Reset form inputs after timeout
            setTimeout(() => {
                regForm.reset();
                successAlert.style.display = 'none';
            }, 5000);
        }
    });

    // Real-time validation checks on focus out
    nameInput.addEventListener('blur', () => validateField(nameInput, 'name-error', nameInput.value.trim().length >= 2));
    emailInput.addEventListener('blur', () => validateField(emailInput, 'email-error', /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailInput.value)));
    phoneInput.addEventListener('blur', () => validateField(phoneInput, 'phone-error', /^[6-9]\d{9}$/.test(phoneInput.value.replace(/\s+/g, '').replace('+91', ''))));
    villageInput.addEventListener('blur', () => validateField(villageInput, 'village-error', villageInput.value.trim().length >= 2));
    roleInput.addEventListener('change', () => validateField(roleInput, 'role-error', roleInput.value !== ''));

    // ==========================================================================
    // Accordion Control (Terms & Conditions)
    // ==========================================================================
    const accordionItems = document.querySelectorAll('.accordion-item');

    accordionItems.forEach(item => {
        const header = item.querySelector('.accordion-header');
        const content = item.querySelector('.accordion-content');

        // Pre-expand if it is marked active by default
        if (item.classList.contains('active')) {
            content.style.maxHeight = content.scrollHeight + 'px';
        }

        header.addEventListener('click', () => {
            const isActive = item.classList.contains('active');
            
            // Close all items
            accordionItems.forEach(otherItem => {
                otherItem.classList.remove('active');
                otherItem.querySelector('.accordion-content').style.maxHeight = null;
            });

            // If it wasn't active, open it
            if (!isActive) {
                item.classList.add('active');
                content.style.maxHeight = content.scrollHeight + 'px';
            }
        });
    });

    // ==========================================================================
    // Search and Filter Villages
    // ==========================================================================
    const searchInput = document.getElementById('village-search');
    const filterPills = document.querySelectorAll('.filter-pills .pill');
    const villageCards = document.querySelectorAll('#villages-container .village-item-card');

    let currentSearchQuery = '';
    let currentFilterStatus = 'all';

    const filterVillages = () => {
        villageCards.forEach(card => {
            const cardName = card.querySelector('h3').textContent.toLowerCase();
            const cardDistrict = card.querySelector('.detail-row strong').textContent.toLowerCase();
            const cardStatus = card.getAttribute('data-status');

            const matchesSearch = cardName.includes(currentSearchQuery) || cardDistrict.includes(currentSearchQuery);
            const matchesFilter = currentFilterStatus === 'all' || cardStatus === currentFilterStatus;

            if (matchesSearch && matchesFilter) {
                card.style.display = 'block';
                card.style.opacity = '1';
                card.style.transform = 'scale(1)';
            } else {
                card.style.display = 'none';
                card.style.opacity = '0';
                card.style.transform = 'scale(0.95)';
            }
        });
    };

    // Listen to Search Bar Typing
    searchInput.addEventListener('input', (e) => {
        currentSearchQuery = e.target.value.toLowerCase().trim();
        filterVillages();
    });

    // Listen to Filter Pill Clicks
    filterPills.forEach(pill => {
        pill.addEventListener('click', () => {
            // Remove active class from other pills
            filterPills.forEach(p => p.classList.remove('active'));
            // Add active class to current pill
            pill.classList.add('active');

            currentFilterStatus = pill.getAttribute('data-filter');
            filterVillages();
        });
    });
});
