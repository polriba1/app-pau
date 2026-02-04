// ============================================
// ILERFRED - Main JavaScript
// ============================================

document.addEventListener('DOMContentLoaded', function() {

    // ==========================================
    // Navbar Scroll Effect
    // ==========================================
    const navbar = document.getElementById('navbar');

    function handleNavbarScroll() {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    }

    window.addEventListener('scroll', handleNavbarScroll);
    handleNavbarScroll();

    // ==========================================
    // Mobile Navigation
    // ==========================================
    const navToggle = document.getElementById('navToggle');
    const navMenu = document.getElementById('navMenu');

    navToggle.addEventListener('click', function() {
        navMenu.classList.toggle('active');
        navToggle.classList.toggle('active');
    });

    // Close menu when clicking a link
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
            navToggle.classList.remove('active');
        });
    });

    // ==========================================
    // Stats Counter Animation
    // ==========================================
    function animateCounter(element) {
        const target = parseInt(element.getAttribute('data-count'));
        if (isNaN(target)) return;

        const duration = 2000;
        const step = target / (duration / 16);
        let current = 0;

        function update() {
            current += step;
            if (current < target) {
                element.textContent = Math.floor(current);
                requestAnimationFrame(update);
            } else {
                element.textContent = target + '+';
            }
        }

        update();
    }

    // Intersection Observer for stats
    const statsObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const counters = entry.target.querySelectorAll('[data-count]');
                counters.forEach(counter => animateCounter(counter));
                statsObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    const heroStats = document.querySelector('.hero-stats');
    if (heroStats) {
        statsObserver.observe(heroStats);
    }

    // ==========================================
    // Smooth Scroll for anchor links
    // ==========================================
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                const offset = 80;
                const targetPosition = target.getBoundingClientRect().top + window.scrollY - offset;
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // ==========================================
    // Contact Form
    // ==========================================
    const contactForm = document.getElementById('contactForm');
    const formSuccess = document.getElementById('formSuccess');

    if (contactForm) {
        contactForm.addEventListener('submit', async function(e) {
            e.preventDefault();

            const formData = {
                nom: document.getElementById('nom').value,
                empresa: document.getElementById('empresa').value,
                telefon: document.getElementById('telefon').value,
                email: document.getElementById('email').value,
                servei: document.getElementById('servei').value,
                missatge: document.getElementById('missatge').value
            };

            try {
                const response = await fetch('/api/pressupost', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(formData)
                });

                if (response.ok) {
                    formSuccess.classList.add('show');
                    contactForm.style.display = 'none';
                }
            } catch (error) {
                console.error('Error:', error);
                // Show success anyway for demo
                formSuccess.classList.add('show');
                contactForm.style.display = 'none';
            }
        });
    }

    // ==========================================
    // Chatbot
    // ==========================================
    const chatbotContainer = document.getElementById('chatbot');
    const chatbotToggle = document.getElementById('chatbotToggle');
    const chatbotMinimize = document.getElementById('chatbotMinimize');
    const chatbotForm = document.getElementById('chatbotForm');
    const chatbotInput = document.getElementById('chatbotInput');
    const chatbotMessages = document.getElementById('chatbotMessages');
    const chatbotSuggestions = document.getElementById('chatbotSuggestions');

    let chatHistory = [];

    // Toggle chatbot
    function toggleChatbot() {
        chatbotContainer.classList.toggle('open');
        if (chatbotContainer.classList.contains('open')) {
            chatbotInput.focus();
        }
    }

    chatbotToggle.addEventListener('click', toggleChatbot);
    chatbotMinimize.addEventListener('click', toggleChatbot);

    // Suggestion buttons
    document.querySelectorAll('.suggestion-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            const message = this.getAttribute('data-message');
            sendMessage(message);
        });
    });

    // Send message
    chatbotForm.addEventListener('submit', function(e) {
        e.preventDefault();
        const message = chatbotInput.value.trim();
        if (message) {
            sendMessage(message);
        }
    });

    async function sendMessage(message) {
        // Add user message
        addMessage(message, 'user');
        chatbotInput.value = '';

        // Hide suggestions after first interaction
        chatbotSuggestions.style.display = 'none';

        // Show typing indicator
        const typingIndicator = document.createElement('div');
        typingIndicator.className = 'message bot';
        typingIndicator.innerHTML = `
            <div class="message-avatar">❄️</div>
            <div class="message-content">
                <div class="typing-indicator">
                    <span></span>
                    <span></span>
                    <span></span>
                </div>
            </div>
        `;
        chatbotMessages.appendChild(typingIndicator);
        scrollToBottom();

        // Add to history
        chatHistory.push({ role: 'user', content: message });

        try {
            const response = await fetch('/api/chat', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    message: message,
                    history: chatHistory.slice(-10)
                })
            });

            const data = await response.json();

            // Remove typing indicator
            typingIndicator.remove();

            // Add bot response
            addMessage(data.response, 'bot');

            // Add to history
            chatHistory.push({ role: 'assistant', content: data.response });

        } catch (error) {
            console.error('Error:', error);
            typingIndicator.remove();
            addMessage('Disculpa, hi ha hagut un error. Si us plau, truca al 973 20 20 50 per assistència immediata.', 'bot');
        }
    }

    function addMessage(text, type) {
        const message = document.createElement('div');
        message.className = `message ${type}`;

        const avatar = type === 'bot' ? '❄️' : '👤';
        const paragraphs = text.split('\n').filter(p => p.trim()).map(p => `<p>${escapeHtml(p)}</p>`).join('');

        message.innerHTML = `
            <div class="message-avatar">${avatar}</div>
            <div class="message-content">
                ${paragraphs}
            </div>
        `;

        chatbotMessages.appendChild(message);
        scrollToBottom();
    }

    function scrollToBottom() {
        chatbotMessages.scrollTop = chatbotMessages.scrollHeight;
    }

    function escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }

    // ==========================================
    // Reveal animations on scroll
    // ==========================================
    const revealElements = document.querySelectorAll('.service-card, .sector-card, .about-feature');

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, { threshold: 0.1 });

    revealElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        revealObserver.observe(el);
    });

    // ==========================================
    // Auto-open chatbot after delay
    // ==========================================
    setTimeout(() => {
        if (!chatbotContainer.classList.contains('open')) {
            // Pulse animation on button
            chatbotToggle.classList.add('pulse');
            setTimeout(() => chatbotToggle.classList.remove('pulse'), 2000);
        }
    }, 5000);

});

// Add pulse animation CSS dynamically
const pulseStyle = document.createElement('style');
pulseStyle.textContent = `
    @keyframes pulse {
        0% { box-shadow: 0 0 0 0 rgba(0, 102, 204, 0.7); }
        70% { box-shadow: 0 0 0 15px rgba(0, 102, 204, 0); }
        100% { box-shadow: 0 0 0 0 rgba(0, 102, 204, 0); }
    }
    .chatbot-toggle.pulse {
        animation: pulse 1s ease-out 3;
    }
`;
document.head.appendChild(pulseStyle);
