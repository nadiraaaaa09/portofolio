document.addEventListener('DOMContentLoaded', () => {
    // 1. Sticky Header Navigation
    const header = document.querySelector('.header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // 2. Mobile Navigation Toggle Menu
    const mobileToggle = document.querySelector('.mobile-toggle');
    const mobileNav = document.querySelector('.mobile-nav');
    
    mobileToggle.addEventListener('click', () => {
        mobileNav.classList.toggle('open');
        // Toggle animation for hamburger menu lines
        const spans = mobileToggle.querySelectorAll('span');
        if (mobileNav.classList.contains('open')) {
            spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
            spans[1].style.opacity = '0';
            spans[2].style.transform = 'rotate(-45deg) translate(6px, -6px)';
        } else {
            spans[0].style.transform = 'none';
            spans[1].style.opacity = '1';
            spans[2].style.transform = 'none';
        }
    });

    // Close mobile nav when clicking on nav links
    const mobileLinks = document.querySelectorAll('.mobile-link');
    mobileLinks.forEach(link => {
        link.addEventListener('click', () => {
            mobileNav.classList.remove('open');
            const spans = mobileToggle.querySelectorAll('span');
            spans[0].style.transform = 'none';
            spans[1].style.opacity = '1';
            spans[2].style.transform = 'none';
        });
    });

    // 3. Project Case Studies Interactive Tabs
    const tabButtons = document.querySelectorAll('.tab-btn');
    tabButtons.forEach(button => {
        button.addEventListener('click', () => {
            const tabId = button.getAttribute('data-tab');
            const container = button.closest('.project-details-side');
            
            // Remove active classes from buttons in this project card
            container.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));
            // Remove active classes from panes in this project card
            container.querySelectorAll('.tab-pane').forEach(pane => pane.classList.remove('active'));
            
            // Add active class to clicked button
            button.classList.add('active');
            // Show corresponding tab content
            container.querySelector(`#${tabId}`).classList.add('active');
        });
    });

    // 4. Scroll Reveal Animations & Skills Progress Bars
    const revealElements = document.querySelectorAll('.scroll-reveal');
    const skillsSection = document.querySelector('#skills');
    const progressBars = document.querySelectorAll('.progress');
    
    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                
                // If it is the skills section, animate progress bars
                if (entry.target.id === 'skills') {
                    animateProgressBars();
                }
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.15,
        rootMargin: '0px 0px -50px 0px'
    });

    revealElements.forEach(el => revealObserver.observe(el));

    function animateProgressBars() {
        progressBars.forEach(bar => {
            const width = bar.getAttribute('data-width');
            bar.style.width = width;
        });
    }

    // 5. Design Process Timeline Sequential Highlight on Scroll
    const processSteps = document.querySelectorAll('.process-step');
    const processSection = document.querySelector('#process');
    
    const processObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                processSteps.forEach((step, idx) => {
                    setTimeout(() => {
                        // Deactivate others, activate this one
                        processSteps.forEach(s => s.classList.remove('active'));
                        step.classList.add('active');
                    }, idx * 600); // 600ms sequence delay per step
                });
            }
        });
    }, {
        threshold: 0.3
    });

    if (processSection) {
        processObserver.observe(processSection);
    }

    // 6. Back-to-Top Button
    const backToTopBtn = document.getElementById('back-to-top');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 400) {
            backToTopBtn.classList.add('show');
        } else {
            backToTopBtn.classList.remove('show');
        }
    });

    backToTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });

    // 7. Contact Form Simulation Handlers
    const contactForm = document.getElementById('contact-form');
    const formFeedback = document.getElementById('form-feedback');
    
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const submitBtn = contactForm.querySelector('button[type="submit"]');
            const originalBtnText = submitBtn.innerHTML;
            
            // Simulating loading state
            submitBtn.disabled = true;
            submitBtn.innerHTML = 'Sending...';
            
            // Extract values
            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;
            
            setTimeout(() => {
                // Mock success response
                formFeedback.textContent = `Thank you, ${name}! Your message has been sent successfully. Nadira will get back to you at ${email} shortly.`;
                formFeedback.className = 'form-feedback-message success';
                
                // Reset form fields
                contactForm.reset();
                
                // Restore button
                submitBtn.disabled = false;
                submitBtn.innerHTML = originalBtnText;
                
                // Hide message after 5 seconds
                setTimeout(() => {
                    formFeedback.style.display = 'none';
                }, 5000);
            }, 1500);
        });
    }
});
