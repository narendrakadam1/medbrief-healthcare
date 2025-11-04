// Global state management (in-memory storage)
const appState = {
    currentUser: null,
    userType: null, // 'patient' or 'doctor'
    currentPage: 'landingPage',
    bookingStep: 1,
    bookingData: {
        costTier: null,
        specialization: null,
        doctor: null,
        date: null,
        time: null,
        symptoms: null
    }
};

// Page navigation
function showPage(pageId, userType = 'patient') {
    // Hide all pages
    document.querySelectorAll('.page').forEach(page => {
        page.classList.remove('active');
    });
    
    // Show selected page
    const page = document.getElementById(pageId);
    if (page) {
        page.classList.add('active');
        appState.currentPage = pageId;
        
        // If showing login page, set the user type tab
        if (pageId === 'loginPage') {
            switchLoginTab(userType);
        }
    }
}

// Login/Signup tab switching
function switchLoginTab(type) {
    const patientTab = document.getElementById('patientTab');
    const doctorTab = document.getElementById('doctorTab');
    const doctorFields = document.getElementById('doctorFields');
    const patientFields = document.getElementById('patientFields');
    
    if (type === 'patient') {
        patientTab.classList.add('bg-blue-600', 'text-white');
        patientTab.classList.remove('bg-gray-200', 'text-gray-700');
        doctorTab.classList.remove('bg-blue-600', 'text-white');
        doctorTab.classList.add('bg-gray-200', 'text-gray-700');
        if (doctorFields) doctorFields.style.display = 'none';
        if (patientFields) patientFields.style.display = 'block';
    } else {
        doctorTab.classList.add('bg-blue-600', 'text-white');
        doctorTab.classList.remove('bg-gray-200', 'text-gray-700');
        patientTab.classList.remove('bg-blue-600', 'text-white');
        patientTab.classList.add('bg-gray-200', 'text-gray-700');
        if (doctorFields) doctorFields.style.display = 'block';
        if (patientFields) patientFields.style.display = 'none';
    }
    appState.userType = type;
}

// Auth mode switching (login/signup)
function switchAuthMode(mode) {
    const loginForm = document.getElementById('loginForm');
    const signupForm = document.getElementById('signupForm');
    const loginBtn = document.getElementById('loginBtn');
    const signupBtn = document.getElementById('signupBtn');
    
    if (mode === 'login') {
        loginForm.style.display = 'block';
        signupForm.style.display = 'none';
        loginBtn.classList.add('border-b-2', 'border-blue-600', 'text-blue-600');
        loginBtn.classList.remove('text-gray-600');
        signupBtn.classList.remove('border-b-2', 'border-blue-600', 'text-blue-600');
        signupBtn.classList.add('text-gray-600');
    } else {
        loginForm.style.display = 'none';
        signupForm.style.display = 'block';
        signupBtn.classList.add('border-b-2', 'border-blue-600', 'text-blue-600');
        signupBtn.classList.remove('text-gray-600');
        loginBtn.classList.remove('border-b-2', 'border-blue-600', 'text-blue-600');
        loginBtn.classList.add('text-gray-600');
    }
}

// Handle login
function handleLogin(event) {
    event.preventDefault();
    
    // Simulate login success
    if (appState.userType === 'patient') {
        showPage('patientDashboard');
    } else {
        showPage('doctorDashboard');
    }
    
    showSuccessMessage('Login successful! Welcome to MedBrief+');
}

// Handle signup
function handleSignup(event) {
    event.preventDefault();
    
    // Simulate signup success
    showSuccessMessage('Account created successfully! Please login to continue.');
    switchAuthMode('login');
}

// Dashboard section navigation
function showDashboardSection(dashboardType, sectionName) {
    // Update sidebar active state
    const sidebar = document.querySelector(`#${dashboardType}Dashboard .sidebar`);
    if (sidebar) {
        sidebar.querySelectorAll('.sidebar-item').forEach(item => {
            item.classList.remove('active');
        });
        event.target.classList.add('active');
    }
    
    // Hide all sections
    const sections = document.querySelectorAll(`#${dashboardType}Dashboard .dashboard-section`);
    sections.forEach(section => {
        section.style.display = 'none';
    });
    
    // Show selected section
    const targetSection = document.getElementById(`${dashboardType}${sectionName.charAt(0).toUpperCase() + sectionName.slice(1)}`);
    if (targetSection) {
        targetSection.style.display = 'block';
    }
}

// Booking wizard navigation
function nextStep() {
    if (appState.bookingStep < 5) {
        // Hide current step
        document.getElementById(`step${appState.bookingStep}`).style.display = 'none';
        
        // Move to next step
        appState.bookingStep++;
        document.getElementById(`step${appState.bookingStep}`).style.display = 'block';
        
        // Update progress
        updateBookingProgress();
    }
}

function previousStep() {
    if (appState.bookingStep > 1) {
        // Hide current step
        document.getElementById(`step${appState.bookingStep}`).style.display = 'none';
        
        // Move to previous step
        appState.bookingStep--;
        document.getElementById(`step${appState.bookingStep}`).style.display = 'block';
        
        // Update progress
        updateBookingProgress();
    }
}

function updateBookingProgress() {
    const currentStepEl = document.getElementById('currentStep');
    const progressFill = document.getElementById('progressFill');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    const confirmBtn = document.getElementById('confirmBtn');
    
    if (currentStepEl) currentStepEl.textContent = appState.bookingStep;
    if (progressFill) progressFill.style.width = `${(appState.bookingStep / 5) * 100}%`;
    
    // Show/hide buttons based on step
    if (prevBtn) prevBtn.style.display = appState.bookingStep > 1 ? 'block' : 'none';
    if (nextBtn) nextBtn.style.display = appState.bookingStep < 5 ? 'block' : 'none';
    if (confirmBtn) confirmBtn.style.display = appState.bookingStep === 5 ? 'block' : 'none';
}

// Booking selections
function selectCostTier(tier) {
    appState.bookingData.costTier = tier;
    showSuccessMessage(`${tier.charAt(0).toUpperCase() + tier.slice(1)} tier selected`);
    setTimeout(() => nextStep(), 500);
}

function selectSpecialization(specialization) {
    appState.bookingData.specialization = specialization;
    showSuccessMessage(`${specialization} selected`);
    setTimeout(() => nextStep(), 500);
}

function selectDoctor(doctor) {
    appState.bookingData.doctor = doctor;
    showSuccessMessage(`${doctor} selected`);
    setTimeout(() => nextStep(), 500);
}

function confirmBooking() {
    showSuccessMessage('Appointment booked successfully! You will receive a confirmation email shortly.');
    
    // Reset booking wizard
    appState.bookingStep = 1;
    appState.bookingData = {
        costTier: null,
        specialization: null,
        doctor: null,
        date: null,
        time: null,
        symptoms: null
    };
    
    // Go back to dashboard
    setTimeout(() => {
        showDashboardSection('patient', 'overview');
    }, 2000);
}

// Voice input
function startVoiceInput() {
    const voiceIndicator = document.getElementById('voiceIndicator');
    if (voiceIndicator) {
        voiceIndicator.style.display = 'flex';
        
        // Simulate voice recording
        setTimeout(() => {
            voiceIndicator.style.display = 'none';
            showSuccessMessage('Voice input recorded successfully');
        }, 3000);
    }
}

function activateVoiceAssistant() {
    const voiceAssistantActive = document.getElementById('voiceAssistantActive');
    if (voiceAssistantActive) {
        voiceAssistantActive.style.display = 'block';
        
        // Simulate voice assistant listening
        setTimeout(() => {
            showSuccessMessage('Voice command processed. How can I help you today?');
        }, 3000);
    }
}

// Emergency functions
function setSeverity(level) {
    showSuccessMessage(`Emergency severity set to: ${level}`);
}

function activateEmergency() {
    showSuccessMessage('EMERGENCY ALERT ACTIVATED! All available doctors are being notified...');
    
    // Simulate doctor notification
    setTimeout(() => {
        showSuccessMessage('Dr. Prashant Dond has accepted your emergency case. Consultation starting in 30 seconds...');
    }, 3000);
}

function acceptEmergency() {
    showSuccessMessage('Emergency case accepted. Starting consultation...');
    
    // Hide emergency banner
    const emergencyBanner = document.getElementById('emergencyBanner');
    if (emergencyBanner) {
        emergencyBanner.style.display = 'none';
    }
    
    // Navigate to consultation room
    setTimeout(() => {
        showDashboardSection('doctor', 'consultation');
    }, 1500);
}

function startConsultation(patientName) {
    showSuccessMessage(`Starting consultation with ${patientName}...`);
    setTimeout(() => {
        showDashboardSection('doctor', 'consultation');
    }, 1000);
}

// Modal functions
function showSuccessMessage(message) {
    const modal = document.getElementById('successModal');
    const messageEl = document.getElementById('successMessage');
    
    if (modal && messageEl) {
        messageEl.textContent = message;
        modal.classList.add('active');
        
        // Auto-close after 3 seconds
        setTimeout(() => {
            closeModal('successModal');
        }, 3000);
    }
}

function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.remove('active');
    }
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', () => {
    // Show landing page by default
    showPage('landingPage');
    
    // Add smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            if (href !== '#' && document.querySelector(href)) {
                e.preventDefault();
                document.querySelector(href).scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // Close modals when clicking outside
    document.querySelectorAll('.modal').forEach(modal => {
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                modal.classList.remove('active');
            }
        });
    });
    
    // Simulate random emergency alerts for doctor dashboard (demo purposes)
    setInterval(() => {
        if (appState.currentPage === 'doctorDashboard') {
            const emergencyBanner = document.getElementById('emergencyBanner');
            if (emergencyBanner && Math.random() > 0.95) {
                emergencyBanner.style.display = 'block';
            }
        }
    }, 10000);
});