// ----------------------
// Load HTML Components
// ----------------------
function loadComponent(id, file) {
    fetch(file)
        .then(response => response.text())
        .then(data => {
            document.getElementById(id).innerHTML = data;
        })
        .catch(error => console.error('Error loading component:', error));
}

// Load all components when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    // Load components
    loadComponent('navbar-placeholder', 'navbar.html');
    loadComponent('hero-placeholder', 'hero.html');
    loadComponent('services-placeholder', 'services.html');
    loadComponent('how-it-works-placeholder', 'howitworks.html');
    loadComponent('footer-placeholder', 'footer.html');
    loadComponent('auth-placeholder', 'auth.html');

    // Wait a bit for components to load before initializing animations
    setTimeout(initializeAnimations, 700);
});

// ----------------------
// Initialize Animations
// ----------------------
function initializeAnimations() {
    // Function to create particles
    const createParticle = (container, particleClass, animationDelay) => {
        const particle = document.createElement('div');
        particle.classList.add(particleClass);
        particle.style.left = `${Math.random() * 100}%`;
        particle.style.animationDelay = `${animationDelay}s`;
        container.appendChild(particle);
    };

    // --- Network Animation for Hero Section ---
    const heroAnimationContainer = document.querySelector('.hero-animation');
    if (heroAnimationContainer) {
        const aiParticlesContainer = heroAnimationContainer.querySelector('.ai-particles');
        if (aiParticlesContainer) {
            aiParticlesContainer.innerHTML = '';
            for (let i = 0; i < 60; i++) {
                createParticle(aiParticlesContainer, 'particle', Math.random() * 5);
            }
        }
    }

    // --- Network Animation for How It Works Section ---
    const howItWorksSection = document.getElementById('how-it-works');
    if (howItWorksSection) {
        const howItWorksAnimationBg = howItWorksSection.querySelector('.how-it-works-animation-bg');
        if (howItWorksAnimationBg) {
            const howItWorksParticlesContainer = howItWorksAnimationBg.querySelector('.ai-particles');
            if (howItWorksParticlesContainer) {
                howItWorksParticlesContainer.innerHTML = '';
                for (let i = 0; i < 40; i++) {
                    createParticle(howItWorksParticlesContainer, 'particle', Math.random() * 5);
                }
            }
        }
    }

    // --- Fade-In Animation on Scroll ---
    const sectionsToAnimate = document.querySelectorAll('.fade-in-section');

    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    sectionsToAnimate.forEach(section => observer.observe(section));

    // --- Rotating Hero Sentences (Updated Section) ---
    const rotatingTextContainer = document.getElementById("rotating-text");
    const sentenceElement = document.getElementById("sentence");

    if (rotatingTextContainer && sentenceElement) {
        const sentences = [
            "Education tailored to your potential.",
            "Hands-on experience that defines your career.",
            "Financial support when ambition demands it.",
            "Merit-based funding to fuel your growth.",
            "Career opportunities that truly matter.",
            "Flexible work for the modern professional.",
            "Networking events to expand your world.",
            "Innovation challenges that create impact.",
            "Skills for tomorrow's high-demand jobs.",
            "Resources to build your vision, faster.",
            "The network to accelerate your growth."
        ];

        let index = 0;

        function showNextSentence() {
            sentenceElement.classList.remove("fade-in");
            void sentenceElement.offsetWidth; // restart animation
            sentenceElement.textContent = sentences[index];
            sentenceElement.classList.add("fade-in");
            index = (index + 1) % sentences.length;
        }

        showNextSentence();
        setInterval(showNextSentence, 3000);
    }
}

// ----------------------
// Mobile Menu Toggle
// ----------------------
function toggleMobileMenu() {
    const mobileMenu = document.getElementById('mobile-menu');
    if (mobileMenu) {
        mobileMenu.classList.toggle('active');
    }
}

// ----------------------
// Auth Pages Control
// ----------------------
function showSignUpPage() {
    const signupPage = document.getElementById('signup-page');
    const loginPage = document.getElementById('login-page');
    
    if (signupPage && loginPage) {
        if (loginPage.classList.contains('active')) {
            const loginWrapper = loginPage.querySelector('.auth-wrapper');
            if (loginWrapper) loginWrapper.classList.add('slide-away');
            
            setTimeout(() => {
                loginPage.classList.add('hidden');
                loginPage.classList.remove('active');
                if (loginWrapper) loginWrapper.classList.remove('slide-away');
                signupPage.classList.remove('hidden');
                setTimeout(() => signupPage.classList.add('active'), 10);
            }, 400);
        } else {
            loginPage.classList.add('hidden'); 
            loginPage.classList.remove('active');
            signupPage.classList.remove('hidden');
            setTimeout(() => signupPage.classList.add('active'), 50);
        }
    }
}

function showLoginPage() {
    const loginPage = document.getElementById('login-page');
    const signupPage = document.getElementById('signup-page');
    
    if (loginPage && signupPage) {
        if (signupPage.classList.contains('active')) {
            const signupWrapper = signupPage.querySelector('.auth-wrapper');
            if (signupWrapper) signupWrapper.classList.add('slide-away');
            
            setTimeout(() => {
                signupPage.classList.add('hidden');
                signupPage.classList.remove('active');
                if (signupWrapper) signupWrapper.classList.remove('slide-away');
                loginPage.classList.remove('hidden');
                setTimeout(() => loginPage.classList.add('active'), 10);
            }, 400);
        } else {
            signupPage.classList.add('hidden'); 
            signupPage.classList.remove('active');
            loginPage.classList.remove('hidden');
            setTimeout(() => loginPage.classList.add('active'), 50);
        }
    }
}

function hideAuthPages() {
    const signupPage = document.getElementById('signup-page');
    const loginPage = document.getElementById('login-page');
    
    if (signupPage) signupPage.classList.remove('active'); 
    if (loginPage) loginPage.classList.remove('active'); 
    
    setTimeout(() => {
        if (signupPage) signupPage.classList.add('hidden'); 
        if (loginPage) loginPage.classList.add('hidden');
    }, 400);
}
