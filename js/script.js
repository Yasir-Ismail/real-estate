/* ============================================
   RYK Properties — Premium Real Estate JS
   ============================================ */

// ─── Configuration ───
// ⚠️ CHANGE THIS to your actual WhatsApp number (country code without +)
const WHATSAPP_NUMBER = '92XXXXXXXXXX';

// ─── Property Data ───
// ⚠️ Edit this array to add/remove/modify properties
const properties = [
    {
        id: 1,
        title: '5 Marla Luxury House',
        type: 'House',
        price: '1.2 Crore',
        priceRange: '100-200',
        location: 'Model Town, RYK',
        area: 'Model Town',
        bedrooms: 4,
        bathrooms: 3,
        areaSize: '5 Marla',
        badge: 'Featured',
        images: [
            'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80',
            'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=800&q=80',
            'https://images.unsplash.com/photo-1600573472556-e636c2acda9e?w=800&q=80',
            'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&q=80'
        ],
        description: 'A beautifully constructed 5 Marla luxury house in the heart of Model Town. Features modern architecture, imported fittings, spacious bedrooms with attached bathrooms, a stylish kitchen, and a covered car porch. The house is built with high-quality materials and offers a premium living experience.'
    },
    {
        id: 2,
        title: '10 Marla Modern Villa',
        type: 'House',
        price: '2.5 Crore',
        priceRange: '200+',
        location: 'Garden Town, RYK',
        area: 'Garden Town',
        bedrooms: 5,
        bathrooms: 4,
        areaSize: '10 Marla',
        badge: 'New',
        images: [
            'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80',
            'https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=800&q=80',
            'https://images.unsplash.com/photo-1600573472592-401b489a3cdc?w=800&q=80',
            'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=800&q=80'
        ],
        description: 'Stunning 10 Marla modern villa with contemporary design in Garden Town. Features include a grand entrance, double-height lounge, designer kitchen, servant quarters, rooftop terrace, and beautifully landscaped garden. Perfect for families who appreciate luxury living.'
    },
    {
        id: 3,
        title: '3 Marla House in Satellite Town',
        type: 'House',
        price: '65 Lakh',
        priceRange: '50-100',
        location: 'Satellite Town, RYK',
        area: 'Satellite Town',
        bedrooms: 3,
        bathrooms: 2,
        areaSize: '3 Marla',
        badge: 'Sale',
        images: [
            'https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=800&q=80',
            'https://images.unsplash.com/photo-1600566752355-35792bedcfea?w=800&q=80',
            'https://images.unsplash.com/photo-1600585153490-76fb20a32601?w=800&q=80',
            'https://images.unsplash.com/photo-1600573472591-ee6b68d14c68?w=800&q=80'
        ],
        description: 'Well-maintained 3 Marla house in a prime location of Satellite Town. Features 3 comfortable bedrooms, 2 bathrooms, a modern kitchen, and a small courtyard. Ideal for small families or as an investment property. Close to schools, markets, and main road.'
    },
    {
        id: 4,
        title: '1 Kanal Residential Plot',
        type: 'Plot',
        price: '1.8 Crore',
        priceRange: '100-200',
        location: 'Officer Colony, RYK',
        area: 'Officer Colony',
        bedrooms: 0,
        bathrooms: 0,
        areaSize: '1 Kanal',
        badge: 'Featured',
        images: [
            'https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=800&q=80',
            'https://images.unsplash.com/photo-1628624747186-a941c476b7ef?w=800&q=80',
            'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=800&q=80',
            'https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=800&q=80'
        ],
        description: 'Prime 1 Kanal residential plot in the prestigious Officer Colony. Ideal location for building your dream home. The plot is on a wide road with all utilities available including gas, electricity, and sewerage. This is a high-demand area with excellent resale value.'
    },
    {
        id: 5,
        title: 'Commercial Plaza – Main Road',
        type: 'Commercial',
        price: '3.5 Crore',
        priceRange: '200+',
        location: 'Shahi Road, RYK',
        area: 'Shamsabad',
        bedrooms: 0,
        bathrooms: 4,
        areaSize: '8 Marla',
        badge: 'Sale',
        images: [
            'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&q=80',
            'https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=800&q=80',
            'https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&q=80',
            'https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=800&q=80'
        ],
        description: 'Prime commercial plaza on Main Shahi Road with 6 shops on the ground floor and offices on the upper floors. Fully rented with excellent rental income. Perfect investment opportunity with high ROI. The building has a modern design with ample parking space.'
    },
    {
        id: 6,
        title: '7 Marla House – Brand New',
        type: 'House',
        price: '1.5 Crore',
        priceRange: '100-200',
        location: 'Gulshan Colony, RYK',
        area: 'Gulshan Colony',
        bedrooms: 4,
        bathrooms: 3,
        areaSize: '7 Marla',
        badge: 'New',
        images: [
            'https://images.unsplash.com/photo-1600607687644-c7171b42498f?w=800&q=80',
            'https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?w=800&q=80',
            'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80',
            'https://images.unsplash.com/photo-1600573472556-e636c2acda9e?w=800&q=80'
        ],
        description: 'Brand new 7 Marla house in the desirable Gulshan Colony. Modern architecture with premium finishes throughout. Features include a large drawing room, dining area, modular kitchen, and a beautiful lawn. All bedrooms have attached bathrooms with quality sanitary fittings.'
    },
    {
        id: 7,
        title: '5 Marla Plot – Prime Location',
        type: 'Plot',
        price: '45 Lakh',
        priceRange: '0-50',
        location: 'Civil Lines, RYK',
        area: 'Civil Lines',
        bedrooms: 0,
        bathrooms: 0,
        areaSize: '5 Marla',
        badge: 'Sale',
        images: [
            'https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=800&q=80',
            'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=800&q=80',
            'https://images.unsplash.com/photo-1628624747186-a941c476b7ef?w=800&q=80',
            'https://images.unsplash.com/photo-1516156008796-76e8c3ab5543?w=800&q=80'
        ],
        description: 'Affordable 5 Marla residential plot in Civil Lines area. Well-developed neighborhood with all amenities nearby. Ideal for first-time buyers or investors looking for good appreciation. The plot has a clear title and is ready for immediate construction.'
    },
    {
        id: 8,
        title: 'Commercial Shop – Main Market',
        type: 'Commercial',
        price: '90 Lakh',
        priceRange: '50-100',
        location: 'Main Bazaar, RYK',
        area: 'Shamsabad',
        bedrooms: 0,
        bathrooms: 1,
        areaSize: '400 sq ft',
        badge: 'Featured',
        images: [
            'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800&q=80',
            'https://images.unsplash.com/photo-1604328698692-f76ea9498e76?w=800&q=80',
            'https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&q=80',
            'https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=800&q=80'
        ],
        description: 'Ready-to-use commercial shop in the bustling Main Bazaar of Rahim Yar Khan. Ground floor location with excellent foot traffic. The shop has a mezzanine floor doubling the usable area. Currently generating monthly rent, making it a perfect income-generating investment.'
    }
];

// ─── Initialize on DOM load ───
document.addEventListener('DOMContentLoaded', () => {
    initAOS();
    initNavbar();
    initHeroParticles();
    renderProperties();
    initPropertyFilters();
    initPropertySearch();
    initInquiryForm();
    initSmoothScroll();
    initCounterAnimation();
});

// ─── AOS (Animate on Scroll) ───
function initAOS() {
    AOS.init({
        duration: 800,
        easing: 'ease-out-cubic',
        once: true,
        offset: 60,
        disable: 'mobile'
    });
}

// ─── Navbar scroll effect ───
function initNavbar() {
    const navbar = document.getElementById('mainNavbar');
    const navLinks = document.querySelectorAll('.nav-link');

    function onScroll() {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }

        // Active link based on scroll position
        const sections = document.querySelectorAll('section[id]');
        let current = '';
        sections.forEach(section => {
            const top = section.offsetTop - 120;
            if (window.scrollY >= top) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === '#' + current) {
                link.classList.add('active');
            }
        });
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
}

// ─── Hero Floating Particles ───
function initHeroParticles() {
    const container = document.getElementById('heroParticles');
    if (!container) return;

    for (let i = 0; i < 20; i++) {
        const particle = document.createElement('div');
        particle.className = 'hero-particle';
        particle.style.left = Math.random() * 100 + '%';
        particle.style.animationDelay = Math.random() * 8 + 's';
        particle.style.animationDuration = (6 + Math.random() * 6) + 's';
        particle.style.width = (2 + Math.random() * 3) + 'px';
        particle.style.height = particle.style.width;
        container.appendChild(particle);
    }
}

// ─── Render Property Cards ───
function renderProperties(filteredProperties = null) {
    const grid = document.getElementById('propertyGrid');
    if (!grid) return;

    const data = filteredProperties || properties;

    grid.innerHTML = data.map((prop, i) => {
        const badgeClass = prop.badge === 'Featured' ? 'badge-featured'
                         : prop.badge === 'New' ? 'badge-new'
                         : 'badge-sale';

        const bedroomMeta = prop.bedrooms > 0
            ? `<div class="meta-item"><i class="bi bi-door-open"></i>${prop.bedrooms} Beds</div>`
            : '';
        const bathroomMeta = prop.bathrooms > 0
            ? `<div class="meta-item"><i class="bi bi-droplet"></i>${prop.bathrooms} Baths</div>`
            : '';

        return `
            <div class="col-lg-4 col-md-6 property-col" data-type="${prop.type}" data-aos="fade-up" data-aos-delay="${i * 80}">
                <div class="property-card">
                    <div class="property-card-img">
                        <img src="${prop.images[0]}" alt="${prop.title}" loading="lazy">
                        <span class="property-badge ${badgeClass}">${prop.badge}</span>
                        <span class="property-price-tag">${prop.price}</span>
                    </div>
                    <div class="property-card-body">
                        <h3 class="property-card-title">${prop.title}</h3>
                        <div class="property-card-location">
                            <i class="bi bi-geo-alt-fill"></i>
                            <span>${prop.location}</span>
                        </div>
                        <div class="property-card-meta">
                            ${bedroomMeta}
                            ${bathroomMeta}
                            <div class="meta-item"><i class="bi bi-arrows-angle-expand"></i>${prop.areaSize}</div>
                        </div>
                        <button class="btn-view-details" onclick="openPropertyModal(${prop.id})">
                            <i class="bi bi-eye"></i> View Details
                        </button>
                    </div>
                </div>
            </div>
        `;
    }).join('');

    // Re-init AOS for new elements
    if (typeof AOS !== 'undefined') {
        AOS.refresh();
    }
}

// ─── Property Filters ───
function initPropertyFilters() {
    const buttons = document.querySelectorAll('.filter-btn');

    buttons.forEach(btn => {
        btn.addEventListener('click', () => {
            buttons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const filter = btn.dataset.filter;
            const cols = document.querySelectorAll('.property-col');

            cols.forEach(col => {
                if (filter === 'all' || col.dataset.type === filter) {
                    col.classList.remove('hidden');
                    col.style.display = '';
                } else {
                    col.classList.add('hidden');
                    setTimeout(() => { col.style.display = 'none'; }, 400);
                }
            });
        });
    });
}

// ─── Property Search (Hero) ───
function initPropertySearch() {
    const form = document.getElementById('propertySearchForm');
    if (!form) return;

    form.addEventListener('submit', (e) => {
        e.preventDefault();

        const location = document.getElementById('searchLocation').value;
        const price = document.getElementById('searchPrice').value;
        const type = document.getElementById('searchType').value;

        const filtered = properties.filter(prop => {
            let match = true;
            if (location && prop.area !== location) match = false;
            if (price && prop.priceRange !== price) match = false;
            if (type && prop.type !== type) match = false;
            return match;
        });

        // Reset filter buttons
        document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
        document.querySelector('.filter-btn[data-filter="all"]').classList.add('active');

        renderProperties(filtered);

        // Scroll to properties section
        document.getElementById('properties').scrollIntoView({ behavior: 'smooth' });
    });
}

// ─── Property Modal ───
function openPropertyModal(id) {
    const prop = properties.find(p => p.id === id);
    if (!prop) return;

    const modalBody = document.getElementById('modalBody');

    const bedroomMeta = prop.bedrooms > 0
        ? `<div class="modal-meta-item">
               <i class="bi bi-door-open"></i>
               <span class="meta-value">${prop.bedrooms}</span>
               <span class="meta-label">Bedrooms</span>
           </div>`
        : '';
    const bathroomMeta = prop.bathrooms > 0
        ? `<div class="modal-meta-item">
               <i class="bi bi-droplet"></i>
               <span class="meta-value">${prop.bathrooms}</span>
               <span class="meta-label">Bathrooms</span>
           </div>`
        : '';

    const whatsappMessage = encodeURIComponent(
        `Hi, I'm interested in *${prop.title}* located at *${prop.location}* priced at *${prop.price}*. Please share more details.`
    );

    modalBody.innerHTML = `
        <div class="row g-4">
            <div class="col-lg-6">
                <div class="modal-gallery">
                    <img src="${prop.images[0]}" alt="${prop.title}" id="modalMainImage">
                </div>
                <div class="modal-gallery-thumbs">
                    ${prop.images.map((img, i) => `
                        <img src="${img}" alt="View ${i + 1}" class="${i === 0 ? 'active' : ''}" 
                             onclick="changeModalImage('${img}', this)">
                    `).join('')}
                </div>
            </div>
            <div class="col-lg-6">
                <h2 class="modal-property-title">${prop.title}</h2>
                <div class="modal-property-price">${prop.price}</div>
                <div class="modal-property-location">
                    <i class="bi bi-geo-alt-fill"></i>
                    <span>${prop.location}</span>
                </div>

                <div class="modal-meta-grid">
                    ${bedroomMeta}
                    ${bathroomMeta}
                    <div class="modal-meta-item">
                        <i class="bi bi-arrows-angle-expand"></i>
                        <span class="meta-value">${prop.areaSize}</span>
                        <span class="meta-label">Area Size</span>
                    </div>
                    <div class="modal-meta-item">
                        <i class="bi bi-building"></i>
                        <span class="meta-value">${prop.type}</span>
                        <span class="meta-label">Type</span>
                    </div>
                </div>

                <div class="modal-description">
                    <h5>Description</h5>
                    <p>${prop.description}</p>
                </div>

                <div class="modal-actions">
                    <a href="tel:+${WHATSAPP_NUMBER}" class="btn-contact-agent">
                        <i class="bi bi-telephone-fill"></i> Contact Agent
                    </a>
                    <a href="https://wa.me/${WHATSAPP_NUMBER}?text=${whatsappMessage}" 
                       target="_blank" class="btn-whatsapp-inquiry">
                        <i class="bi bi-whatsapp"></i> WhatsApp Inquiry
                    </a>
                </div>
            </div>
        </div>
    `;

    const modal = new bootstrap.Modal(document.getElementById('propertyModal'));
    modal.show();
}

// ─── Modal Image Gallery ───
function changeModalImage(src, thumbEl) {
    const mainImg = document.getElementById('modalMainImage');
    if (mainImg) {
        mainImg.style.opacity = '0';
        setTimeout(() => {
            mainImg.src = src;
            mainImg.style.opacity = '1';
        }, 200);
    }

    document.querySelectorAll('.modal-gallery-thumbs img').forEach(t => t.classList.remove('active'));
    if (thumbEl) thumbEl.classList.add('active');
}

// ─── Inquiry Form → WhatsApp ───
function initInquiryForm() {
    const form = document.getElementById('inquiryForm');
    if (!form) return;

    form.addEventListener('submit', (e) => {
        e.preventDefault();

        // Validation
        const name = document.getElementById('inqName').value.trim();
        const phone = document.getElementById('inqPhone').value.trim();
        const budget = document.getElementById('inqBudget').value;
        const area = document.getElementById('inqArea').value.trim();

        if (!name || !phone || !budget || !area) {
            form.classList.add('was-validated');
            return;
        }

        // Phone validation (Pakistani format)
        const phoneRegex = /^(03\d{9}|\+92\d{10}|92\d{10})$/;
        if (!phoneRegex.test(phone.replace(/[\s-]/g, ''))) {
            alert('Please enter a valid Pakistani phone number (e.g., 03001234567)');
            return;
        }

        const message = encodeURIComponent(
            `🏠 *New Property Inquiry*\n\n` +
            `*Name:* ${name}\n` +
            `*Phone:* ${phone}\n` +
            `*Budget:* ${budget}\n` +
            `*Preferred Area:* ${area}\n\n` +
            `_Sent from RYK Properties website_`
        );

        // Redirect to WhatsApp
        window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${message}`, '_blank');

        // Reset form
        form.reset();
        form.classList.remove('was-validated');
    });
}

// ─── Smooth Scrolling ───
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({ behavior: 'smooth' });

                // Close mobile navbar
                const navCollapse = document.getElementById('navbarNav');
                if (navCollapse && navCollapse.classList.contains('show')) {
                    const bsCollapse = bootstrap.Collapse.getInstance(navCollapse);
                    if (bsCollapse) bsCollapse.hide();
                }
            }
        });
    });
}

// ─── Counter Animation ───
function initCounterAnimation() {
    const counters = document.querySelectorAll('.stat-number[data-count]');
    let animated = false;

    function animateCounters() {
        if (animated) return;

        const triggerPoint = window.innerHeight * 0.85;

        counters.forEach(counter => {
            const rect = counter.getBoundingClientRect();
            if (rect.top < triggerPoint) {
                animated = true;
                const target = parseInt(counter.dataset.count);
                const duration = 2000;
                const start = performance.now();

                function update(now) {
                    const elapsed = now - start;
                    const progress = Math.min(elapsed / duration, 1);
                    // Ease out cubic
                    const eased = 1 - Math.pow(1 - progress, 3);
                    counter.textContent = Math.floor(eased * target);

                    if (progress < 1) {
                        requestAnimationFrame(update);
                    } else {
                        counter.textContent = target;
                    }
                }

                requestAnimationFrame(update);
            }
        });
    }

    window.addEventListener('scroll', animateCounters, { passive: true });
    animateCounters(); // Check on load
}

/* ============================================
   INSTRUCTIONS FOR CUSTOMIZATION
   ============================================

   📱 CHANGE WHATSAPP NUMBER:
   - Find the line: const WHATSAPP_NUMBER = '92XXXXXXXXXX';
   - Replace with your number (country code without +)
   - Example: '923001234567' for +92 300 1234567

   🏠 MODIFY PROPERTIES:
   - Find the "properties" array above
   - Each property object has these fields:
     - id: Unique number
     - title: Property title
     - type: 'House', 'Plot', or 'Commercial'
     - price: Display price string
     - priceRange: '0-50', '50-100', '100-200', or '200+' (in lakhs)
     - location: Display location
     - area: Must match dropdown options for search
     - bedrooms: Number (0 for plots)
     - bathrooms: Number (0 for plots)
     - areaSize: Display size string
     - badge: 'Featured', 'New', or 'Sale'
     - images: Array of 4 image URLs
     - description: Full text description

   🖼️ CHANGE IMAGES:
   - Replace Unsplash URLs with your own image paths
   - Example: 'images/property-1.jpg'
   - Recommended size: 800x600px minimum
   - For hero background, edit the CSS file:
     .hero-section { background: url('your-image.jpg') ... }

   📍 CHANGE MAP:
   - Go to Google Maps → Search your location
   - Click Share → Embed → Copy iframe src URL
   - Replace the iframe src in index.html

   ============================================ */
