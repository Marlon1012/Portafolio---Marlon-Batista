document.addEventListener('DOMContentLoaded', () => {
    // ============================================
    // 1. Mobile Menu Toggle
    // ============================================
    const hamburger = document.getElementById('hamburger');
    const navLinks = document.getElementById('nav-links');

    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navLinks.classList.toggle('active');
    });

    // Close menu when a link is clicked
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navLinks.classList.remove('active');
        });
    });

    // ============================================
    // 2. Dark Mode / Theme Toggle
    // ============================================
    const themeToggle = document.getElementById('theme-toggle');
    const htmlElement = document.documentElement;
    
    // Check saved preference or default to light mode
    const savedTheme = localStorage.getItem('theme') || 'light';
    if (savedTheme === 'dark') {
        htmlElement.classList.add('dark-mode');
        document.body.classList.add('dark-mode');
    }

    themeToggle.addEventListener('click', () => {
        const isDark = htmlElement.classList.contains('dark-mode');
        
        if (isDark) {
            htmlElement.classList.remove('dark-mode');
            document.body.classList.remove('dark-mode');
            localStorage.setItem('theme', 'light');
        } else {
            htmlElement.classList.add('dark-mode');
            document.body.classList.add('dark-mode');
            localStorage.setItem('theme', 'dark');
        }
    });

    // ============================================
    // 3. Smooth Scrolling for Navigation Links
    // ============================================
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const target = document.querySelector(targetId);
            
            if (target) {
                // Close mobile menu if open
                hamburger.classList.remove('active');
                navLinks.classList.remove('active');
                
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // ============================================
    // 4. Scroll to Top Button
    // ============================================
    const scrollToTopBtn = document.getElementById('scroll-to-top');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 300) {
            scrollToTopBtn.classList.add('show');
        } else {
            scrollToTopBtn.classList.remove('show');
        }
    });

    scrollToTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });

    // ============================================
    // 5. Form Validation and Submission
    // ============================================
    const contactForm = document.getElementById('contact-form');
    const submitStatus = document.querySelector('.submit-status');

    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();

        // Clear previous status
        submitStatus.textContent = '';
        submitStatus.className = 'submit-status';

        // Get form data
        const name = document.getElementById('name').value.trim();
        const email = document.getElementById('email').value.trim();
        const subject = document.getElementById('subject').value.trim();
        const message = document.getElementById('message').value.trim();

        // Validate form
        let isValid = true;
        const fields = [
            { element: document.getElementById('name'), value: name, errorMsg: 'El nombre es requerido' },
            { element: document.getElementById('email'), value: email, errorMsg: 'El email es requerido' },
            { element: document.getElementById('subject'), value: subject, errorMsg: 'El asunto es requerido' },
            { element: document.getElementById('message'), value: message, errorMsg: 'El mensaje es requerido' }
        ];

        fields.forEach(field => {
            const errorSpan = field.element.nextElementSibling;
            if (!field.value) {
                field.element.classList.add('error');
                errorSpan.textContent = field.errorMsg;
                errorSpan.classList.add('show');
                isValid = false;
            } else {
                field.element.classList.remove('error');
                errorSpan.textContent = '';
                errorSpan.classList.remove('show');
            }
        });

        // Validate email format
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (email && !emailRegex.test(email)) {
            document.getElementById('email').classList.add('error');
            document.getElementById('email').nextElementSibling.textContent = 'Email inválido';
            document.getElementById('email').nextElementSibling.classList.add('show');
            isValid = false;
        }

        if (!isValid) {
            submitStatus.textContent = '⚠️ Por favor, completa todos los campos correctamente.';
            submitStatus.classList.add('error');
            return;
        }

        // Simulate form submission
        const submitBtn = contactForm.querySelector('.btn-submit');
        const originalText = submitBtn.textContent;
        submitBtn.textContent = 'Enviando...';
        submitBtn.disabled = true;

        // Simulate delay
        setTimeout(() => {
            // In a real application, you would send the data to a server here
            console.log({
                name,
                email,
                subject,
                message,
                timestamp: new Date().toISOString()
            });

            // Success message
            submitStatus.textContent = '✓ ¡Mensaje enviado exitosamente! Me pondré en contacto pronto.';
            submitStatus.classList.add('success');

            // Reset form
            contactForm.reset();
            submitBtn.textContent = originalText;
            submitBtn.disabled = false;

            // Clear success message after 5 seconds
            setTimeout(() => {
                submitStatus.textContent = '';
                submitStatus.className = 'submit-status';
            }, 5000);
        }, 1000);
    });

    // Clear error on input
    document.querySelectorAll('.form-group input, .form-group textarea').forEach(field => {
        field.addEventListener('input', () => {
            field.classList.remove('error');
            field.nextElementSibling.textContent = '';
            field.nextElementSibling.classList.remove('show');
        });
    });

    // ============================================
    // 6. Navbar Shadow on Scroll
    // ============================================
    const header = document.querySelector('.header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.15)';
        } else {
            header.style.boxShadow = '0 2px 8px rgba(0, 0, 0, 0.1)';
        }
    });

    // ============================================
    // 7. Intersection Observer for Animations
    // ============================================
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.animation = 'fadeInUp 0.6s ease-out forwards';
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Observe skill cards and project cards
    document.querySelectorAll('.skill-card, .project-card, .timeline-item').forEach(element => {
        element.style.opacity = '0';
        observer.observe(element);
    });

    // Add animation keyframes dynamically
    const style = document.createElement('style');
    style.textContent = `
        @keyframes fadeInUp {
            from {
                opacity: 0;
                transform: translateY(30px);
            }
            to {
                opacity: 1;
                transform: translateY(0);
            }
        }
    `;
    document.head.appendChild(style);

    // ============================================
    // 8. Active Navigation Link Highlighting
    // ============================================
    const sections = document.querySelectorAll('section[id]');
    const navItems = document.querySelectorAll('.nav-links a');

    window.addEventListener('scroll', () => {
        let current = '';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            if (pageYOffset >= sectionTop - 200) {
                current = section.getAttribute('id');
            }
        });

        navItems.forEach(item => {
            item.style.color = '';
            if (item.getAttribute('href').slice(1) === current) {
                item.style.color = 'var(--primary)';
            }
        });
    });

    // ============================================
    // 9. Contact Info Links
    // ============================================
    // These are placeholder links - update them with actual contact information
    console.log('Portafolio cargado correctamente');
});
