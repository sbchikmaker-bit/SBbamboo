// ==================== DOM ELEMENTS ====================

const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const navMobile = document.getElementById('navMobile');
const navLinks = document.querySelectorAll('.nav-link');
const loginBtn = document.getElementById('loginBtn');
const contactFormElement = document.getElementById('contactFormElement');
const adminLoginForm = document.getElementById('adminLoginForm');

// ==================== MOBILE MENU TOGGLE ====================

mobileMenuBtn.addEventListener('click', () => {
    mobileMenuBtn.classList.toggle('active');
    navMobile.classList.toggle('active');
});

// Close mobile menu when link is clicked
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        mobileMenuBtn.classList.remove('active');
        navMobile.classList.remove('active');
    });
});

// ==================== SMOOTH SCROLL & ACTIVE LINK ====================

window.addEventListener('scroll', () => {
    updateActiveLink();
});

function updateActiveLink() {
    const sections = document.querySelectorAll('section');
    let current = '';

    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (scrollY >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').slice(1) === current) {
            link.classList.add('active');
        }
    });
}

// ==================== CATEGORY MODAL ====================

const categoryData = {
    huts: {
        title: '🛏️ Bamboo Huts',
        description: 'Premium Custom-Designed Bamboo Huts',
        content: `
            <h3>Bamboo Huts</h3>
            <p>Our luxury bamboo huts are custom-designed structures perfect for:</p>
            <ul style="text-align: left; margin: 20px 0; color: #666;">
                <li>✓ Luxury Resorts & Hotels</li>
                <li>✓ Glamping Sites</li>
                <li>✓ Boutique Accommodations</li>
                <li>✓ Private Retreats</li>
                <li>✓ Commercial Properties</li>
            </ul>
            <p><strong>Features:</strong></p>
            <ul style="text-align: left; margin: 20px 0; color: #666;">
                <li>✓ Weather-resistant construction</li>
                <li>✓ Sustainable bamboo material</li>
                <li>✓ Custom sizes and designs</li>
                <li>✓ Professional installation</li>
                <li>✓ Long-lasting durability</li>
            </ul>
            <button class="btn btn-primary" style="width: 100%; margin-top: 20px;" onclick="closeCategoryModal(); document.getElementById('contact').scrollIntoView({behavior: 'smooth'});">
                Get Quote Now →
            </button>
        `
    },
    blinds: {
        title: '🪟 Roll-Up Blinds',
        description: 'Elegant Bamboo Roll-Up Blinds',
        content: `
            <h3>Roll-Up Blinds</h3>
            <p>Elegant bamboo roll-up blinds for windows and outdoor spaces.</p>
            <ul style="text-align: left; margin: 20px 0; color: #666;">
                <li>✓ Indoor & Outdoor Use</li>
                <li>✓ Smooth Operation</li>
                <li>✓ Various Sizes Available</li>
                <li>✓ Natural Aesthetic</li>
                <li>✓ Light Control Options</li>
            </ul>
            <p><strong>Perfect For:</strong></p>
            <ul style="text-align: left; margin: 20px 0; color: #666;">
                <li>✓ Windows & Doors</li>
                <li>✓ Patios & Balconies</li>
                <li>✓ Restaurants & Cafes</li>
                <li>✓ Offices & Retail Spaces</li>
                <li>✓ Home Decor</li>
            </ul>
            <button class="btn btn-primary" style="width: 100%; margin-top: 20px;" onclick="closeCategoryModal(); document.getElementById('contact').scrollIntoView({behavior: 'smooth'});">
                Get Quote Now →
            </button>
        `
    },
    custom: {
        title: '🌿 Custom Designs',
        description: 'Bespoke Bamboo Solutions',
        content: `
            <h3>Custom Designs</h3>
            <p>Bespoke bamboo solutions tailored to your unique specifications.</p>
            <ul style="text-align: left; margin: 20px 0; color: #666;">
                <li>✓ Partition Screens</li>
                <li>✓ Decorative Panels</li>
                <li>✓ Ceiling Solutions</li>
                <li>✓ Wall Coverings</li>
                <li>✓ Furniture & Fixtures</li>
            </ul>
            <p><strong>Our Process:</strong></p>
            <ul style="text-align: left; margin: 20px 0; color: #666;">
                <li>✓ Understand your vision</li>
                <li>✓ Create custom designs</li>
                <li>✓ Get your approval</li>
                <li>✓ Expert fabrication</li>
                <li>✓ Professional installation</li>
            </ul>
            <button class="btn btn-primary" style="width: 100%; margin-top: 20px;" onclick="closeCategoryModal(); document.getElementById('contact').scrollIntoView({behavior: 'smooth'});">
                Get Quote Now →
            </button>
        `
    }
};

function showCategoryModal(category) {
    const modal = document.getElementById('categoryModal');
    const body = document.getElementById('categoryModalBody');
    
    const data = categoryData[category];
    body.innerHTML = `
        <h2>${data.title}</h2>
        <p style="color: #666; margin-bottom: 20px;">${data.description}</p>
        ${data.content}
    `;
    
    modal.classList.add('show');
}

function closeCategoryModal() {
    document.getElementById('categoryModal').classList.remove('show');
}

// ==================== GALLERY MODAL ====================

const galleryData = {
    'project-1': {
        title: '🏨 Luxury Resort Project',
        description: 'Complete bamboo hut installation at a 5-star resort in Goa',
        details: 'This premium resort features our custom-designed bamboo huts with stunning ocean views. The installation includes custom bamboo blinds and decorative panels throughout the property.'
    },
    'project-2': {
        title: '🏡 Villa Installation',
        description: 'Elegant bamboo blinds installed in a luxury villa',
        details: 'Beautiful roll-up bamboo blinds installed in a private villa in Bangalore. The custom blinds perfectly match the villa\'s aesthetic and provide excellent light control.'
    },
    'project-3': {
        title: '🏢 Commercial Space',
        description: 'Modern bamboo design for commercial premises',
        details: 'Professional bamboo installation in a corporate office space. The design enhances the workspace while maintaining a natural, eco-friendly aesthetic.'
    },
    'project-4': {
        title: '🌴 Resort Restaurant',
        description: 'Bamboo installations for restaurant ambiance',
        details: 'Complete bamboo design setup including screens, ceiling panels, and decorative elements. The installation creates an inviting, natural atmosphere for diners.'
    },
    'project-5': {
        title: '🏊 Pool Area Design',
        description: 'Bamboo structures around resort pool area',
        details: 'Custom bamboo huts and shades around the pool area. The installation provides comfort while maintaining the resort\'s luxurious aesthetic.'
    },
    'project-6': {
        title: '🎪 Event Space Setup',
        description: 'Temporary bamboo structures for events',
        details: 'Custom bamboo event setup for corporate functions and wedding ceremonies. The installation creates an elegant outdoor venue with natural ambiance.'
    }
};

function showGalleryModal(projectId) {
    const modal = document.getElementById('galleryModal');
    const body = document.getElementById('galleryModalBody');
    
    const data = galleryData[projectId];
    body.innerHTML = `
        <div style="text-align: center;">
            <div style="width: 100%; height: 300px; background: linear-gradient(135deg, #8B5A2B, #5C3A1A); border-radius: 10px; display: flex; align-items: center; justify-content: center; font-size: 120px; margin-bottom: 20px;">
                ${data.title.split(' ')[0]}
            </div>
            <h2>${data.title}</h2>
            <p style="color: #666; margin: 15px 0; font-size: 16px;">${data.description}</p>
            <p style="color: #555; line-height: 1.8; margin: 20px 0;">${data.details}</p>
            <button class="btn btn-primary" style="margin-top: 20px; width: 100%;" onclick="closeGalleryModal(); document.getElementById('contact').scrollIntoView({behavior: 'smooth'});">
                Interested? Get Quote Now →
            </button>
        </div>
    `;
    
    modal.classList.add('show');
}

function closeGalleryModal() {
    document.getElementById('galleryModal').classList.remove('show');
}

// ==================== ADMIN LOGIN MODAL ====================

function showLoginModal() {
    document.getElementById('adminLoginModal').classList.add('show');
}

function closeLoginModal() {
    document.getElementById('adminLoginModal').classList.remove('show');
}

loginBtn.addEventListener('click', (e) => {
    e.preventDefault();
    showLoginModal();
});

// ==================== ADMIN LOGIN FORM ====================

adminLoginForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const username = document.getElementById('adminUsername').value;
    const password = document.getElementById('adminPassword').value;
    const loginMessage = document.getElementById('loginMessage');
    
    // Simple frontend validation
    if (username === 'admin' && password === 'admin123') {
        loginMessage.textContent = '✅ Login successful! Redirecting...';
        loginMessage.classList.add('success');
        loginMessage.classList.remove('error');
        
        setTimeout(() => {
            window.location.href = 'admin-dashboard.html';
        }, 1500);
    } else {
        loginMessage.textContent = '❌ Invalid username or password';
        loginMessage.classList.add('error');
        loginMessage.classList.remove('success');
    }
    
    // Clear fields
    document.getElementById('adminUsername').value = '';
    document.getElementById('adminPassword').value = '';
});

// ==================== CONTACT FORM SUBMISSION ====================

contactFormElement.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const name = document.querySelector('input[name="name"]').value;
    const email = document.querySelector('input[name="email"]').value;
    const phone = document.querySelector('input[name="phone"]').value;
    const projectDetails = document.querySelector('textarea[name="project_details"]').value;
    const formMessage = document.getElementById('formMessage');
    
    const submitBtn = contactFormElement.querySelector('button[type="submit"]');
    const originalText = submitBtn.textContent;
    submitBtn.disabled = true;
    submitBtn.textContent = '📨 Sending...';
    
    try {
        // For now, just show success message (Backend integration later)
        formMessage.textContent = '✅ Thank you! We received your inquiry and will contact you soon.';
        formMessage.classList.add('success');
        formMessage.classList.remove('error');
        
        // Reset form
        contactFormElement.reset();
        
        // Reset button after 3 seconds
        setTimeout(() => {
            submitBtn.disabled = false;
            submitBtn.textContent = originalText;
            formMessage.textContent = '';
        }, 3000);
        
    } catch (error) {
        formMessage.textContent = '❌ Error sending message. Please try again.';
        formMessage.classList.add('error');
        formMessage.classList.remove('success');
        
        submitBtn.disabled = false;
        submitBtn.textContent = originalText;
    }
});

// ==================== MODAL CLOSE ON OUTSIDE CLICK ====================

window.addEventListener('click', (e) => {
    const categoryModal = document.getElementById('categoryModal');
    const galleryModal = document.getElementById('galleryModal');
    const adminLoginModal = document.getElementById('adminLoginModal');
    
    if (e.target === categoryModal) {
        categoryModal.classList.remove('show');
    }
    if (e.target === galleryModal) {
        galleryModal.classList.remove('show');
    }
    if (e.target === adminLoginModal) {
        adminLoginModal.classList.remove('show');
    }
});

// ==================== SCROLL ANIMATIONS ====================

const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animation = `fadeInUp 0.6s ease forwards`;
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe all category cards, feature cards, testimonial cards
document.querySelectorAll('.category-card, .feature-card, .testimonial-card, .gallery-item').forEach(el => {
    observer.observe(el);
});

// ==================== KEYBOARD SHORTCUTS ====================

document.addEventListener('keydown', (e) => {
    // ESC to close modals
    if (e.key === 'Escape') {
        document.getElementById('categoryModal').classList.remove('show');
        document.getElementById('galleryModal').classList.remove('show');
        document.getElementById('adminLoginModal').classList.remove('show');
    }
});

// ==================== PRELOADER ====================

window.addEventListener('load', () => {
    const preloader = document.getElementById('preloader');
    setTimeout(() => {
        preloader.style.display = 'none';
    }, 2000);
});

// ==================== SCROLL TO TOP BUTTON ====================

// Create scroll to top button
const scrollTopBtn = document.createElement('button');
scrollTopBtn.id = 'scrollTopBtn';
scrollTopBtn.innerHTML = '⬆️';
scrollTopBtn.style.cssText = `
    position: fixed;
    bottom: 30px;
    right: 30px;
    width: 50px;
    height: 50px;
    border-radius: 50%;
    background: linear-gradient(135deg, #8B5A2B, #5C3A1A);
    color: white;
    border: none;
    cursor: pointer;
    display: none;
    align-items: center;
    justify-content: center;
    font-size: 20px;
    z-index: 99;
    transition: all 0.3s ease;
    box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2);
`;

document.body.appendChild(scrollTopBtn);

window.addEventListener('scroll', () => {
    if (window.scrollY > 300) {
        scrollTopBtn.style.display = 'flex';
    } else {
        scrollTopBtn.style.display = 'none';
    }
});

scrollTopBtn.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// ==================== UTILITY FUNCTIONS ====================

// Format phone number
function formatPhoneNumber(phone) {
    return phone.replace(/\D/g, '').replace(/(\d{2})(\d{5})(\d{4})/, '+91 $1 $2 $3');
}

// Validate email
function validateEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Validate phone
function validatePhone(phone) {
    const phoneRegex = /^[6-9]\d{9}$/;
    return phoneRegex.test(phone.replace(/\D/g, ''));
}

// ==================== INITIALIZATION ====================

document.addEventListener('DOMContentLoaded', () => {
    console.log('✅ Shri Balaji Website Loaded Successfully!');
    
    // Set current year in footer
    const currentYear = new Date().getFullYear();
    document.querySelectorAll('footer').forEach(footer => {
        footer.innerHTML = footer.innerHTML.replace(/2024/g, currentYear);
    });
});

// ==================== ANALYTICS TRACKING (Optional) ====================

// Track link clicks
document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', (e) => {
        const targetId = link.getAttribute('href').slice(1);
        console.log(`🔗 Navigating to: ${targetId}`);
    });
});

// Track form submissions
contactFormElement.addEventListener('submit', () => {
    console.log('📝 Contact form submitted');
});

// ==================== ERROR HANDLING ====================

window.addEventListener('error', (e) => {
    console.error('❌ Error:', e.error);
});

window.addEventListener('unhandledrejection', (e) => {
    console.error('❌ Unhandled Promise Rejection:', e.reason);
});