// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Form submission handler
const contactForm = document.querySelector('.contact-form');
if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        const message = document.getElementById('message').value;
        
        // Simple validation
        if (name && email && message) {
            alert('Thank you for your message! I will get back to you soon.');
            contactForm.reset();
        } else {
            alert('Please fill in all fields.');
        }
    });
}

// Animate elements on scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe skill cards
document.querySelectorAll('.skill-card').forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(20px)';
    card.style.transition = 'opacity 0.5s, transform 0.5s';
    observer.observe(card);
});

// Observe certificate cards
document.querySelectorAll('.certificate-card').forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(30px)';
    card.style.transition = 'opacity 0.6s, transform 0.6s';
    observer.observe(card);
});

// Tech icon hover effect
document.querySelectorAll('.tech-icon').forEach(icon => {
    icon.addEventListener('mouseenter', function() {
        this.style.transition = 'all 0.3s ease';
    });
});

// Certificate card click to enlarge image (optional feature)
document.querySelectorAll('.certificate-card').forEach(card => {
    const overlay = card.querySelector('.certificate-overlay');
    if (overlay) {
        overlay.addEventListener('click', function() {
            const img = card.querySelector('.certificate-image img');
            if (img) {
                // Create modal to show full image
                const modal = document.createElement('div');
                modal.style.cssText = `
                    position: fixed;
                    top: 0;
                    left: 0;
                    width: 100%;
                    height: 100%;
                    background: rgba(0, 0, 0, 0.9);
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    z-index: 9999;
                    cursor: pointer;
                `;
                
                const modalImg = document.createElement('img');
                modalImg.src = img.src;
                modalImg.style.cssText = `
                    max-width: 90%;
                    max-height: 90%;
                    border-radius: 10px;
                    box-shadow: 0 10px 50px rgba(245, 166, 35, 0.3);
                `;
                
                modal.appendChild(modalImg);
                document.body.appendChild(modal);
                
                // Close modal on click
                modal.addEventListener('click', function() {
                    document.body.removeChild(modal);
                });
            }
        });
    }
});

// Add typing effect to the name (optional enhancement)
const nameElement = document.querySelector('.name');
if (nameElement) {
    const nameText = nameElement.textContent;
    nameElement.textContent = '';
    let i = 0;
    
    function typeWriter() {
        if (i < nameText.length) {
            nameElement.textContent += nameText.charAt(i);
            i++;
            setTimeout(typeWriter, 100);
        }
    }
    
    // Start typing effect after page load
    setTimeout(typeWriter, 500);
}

// Parallax effect for sidebar on scroll (desktop only)
if (window.innerWidth > 968) {
    const sidebar = document.querySelector('.sidebar');
    const mainContent = document.querySelector('.main-content');
    
    if (mainContent) {
        mainContent.addEventListener('scroll', function() {
            const scrolled = this.scrollTop;
            if (sidebar) {
                sidebar.style.transform = `translateY(${scrolled * 0.1}px)`;
            }
        });
    }
}

// Active section highlight
const sections = document.querySelectorAll('.section');

function highlightActiveSection() {
    const mainContent = document.querySelector('.main-content');
    if (!mainContent) return;
    
    const scrollPosition = mainContent.scrollTop;

    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.offsetHeight;
        const sectionId = section.getAttribute('id');

        if (scrollPosition >= sectionTop - 100 && scrollPosition < sectionTop + sectionHeight - 100) {
            console.log(`Active section: ${sectionId}`);
        }
    });
}

// Listen for scroll on main content
const mainContent = document.querySelector('.main-content');
if (mainContent) {
    mainContent.addEventListener('scroll', highlightActiveSection);
}

// Add animation to profile image on load
window.addEventListener('load', function() {
    const profileImage = document.querySelector('.profile-image');
    if (profileImage) {
        profileImage.style.animation = 'fadeInScale 1s ease-in-out';
    }
});

// CSS animation keyframes
const style = document.createElement('style');
style.textContent = `
    @keyframes fadeInScale {
        from {
            opacity: 0;
            transform: scale(0.8);
        }
        to {
            opacity: 1;
            transform: scale(1);
        }
    }
`;
document.head.appendChild(style);

// Download CV button handler
const downloadCVBtn = document.querySelector('.download-cv');
if (downloadCVBtn) {
    downloadCVBtn.addEventListener('click', function(e) {
        e.preventDefault();
        alert('CV download will start shortly!');
        // In production, link this to your actual CV file
        // window.location.href = 'path/to/your/cv.pdf';
    });
}

// Certificate card stagger animation
setTimeout(() => {
    document.querySelectorAll('.certificate-card').forEach((card, index) => {
        card.style.transitionDelay = `${index * 0.1}s`;
    });
}, 100);

// Console message for developers
console.log('%c👋 Hello Developer!', 'color: #f5a623; font-size: 20px; font-weight: bold;');
console.log('%cInterested in the code? Feel free to reach out!', 'color: #999; font-size: 14px;');