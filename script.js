
const carsData = [
    {
        id: 1,
        brand: "Ferrari",
        name: "SF90 Stradale",
        category: "supercar",
        badge: "Supercar",
        price: 507000,
        image: "https://mgx-backend-cdn.metadl.com/generate/images/988877/2026-02-25/6268380c-858d-455d-8863-158f70a83a98.png",
        description: "La Ferrari SF90 Stradale est la première supercar hybride rechargeable de Maranello. Avec son V8 biturbo et trois moteurs électriques, elle développe une puissance combinée de 1000 chevaux, propulsant cette merveille de 0 à 100 km/h en seulement 2,5 secondes.",
        specs: {
            "Moteur": "V8 4.0L Biturbo + 3 Électriques",
            "Puissance": "1 000 ch",
            "0-100 km/h": "2.5 secondes",
            "Vitesse Max": "340 km/h",
            "Poids": "1 570 kg",
            "Transmission": "8 rapports DCT"
        }
    },
    {
        id: 2,
        brand: "Lamborghini",
        name: "Revuelto",
        category: "supercar",
        badge: "Supercar",
        price: 517000,
        image: "https://mgx-backend-cdn.metadl.com/generate/images/988877/2026-02-25/3ffd746f-7ddd-48c4-b22b-b3440fa1ac21.png",
        description: "La Lamborghini Revuelto représente une nouvelle ère pour Sant'Agata Bolognese. Premier V12 hybride de la marque, elle combine un moteur atmosphérique de 6,5 litres avec trois moteurs électriques pour une puissance totale de 1015 chevaux.",
        specs: {
            "Moteur": "V12 6.5L + 3 Électriques",
            "Puissance": "1 015 ch",
            "0-100 km/h": "2.5 secondes",
            "Vitesse Max": "350 km/h",
            "Poids": "1 772 kg",
            "Transmission": "8 rapports DCT"
        }
    },
    {
        id: 3,
        brand: "Porsche",
        name: "911 GT3 RS",
        category: "supercar",
        badge: "Supercar",
        price: 233000,
        image: "https://mgx-backend-cdn.metadl.com/generate/images/988877/2026-02-25/a778548c-016b-4147-86bc-c8d1ec83ad89.png",
        description: "La Porsche 911 GT3 RS est l'expression ultime de la performance sur circuit. Son flat-six atmosphérique de 4.0 litres hurle jusqu'à 9 000 tr/min, offrant une expérience de conduite pure et sans compromis, directement inspirée du sport automobile.",
        specs: {
            "Moteur": "Flat-6 4.0L Atmosphérique",
            "Puissance": "525 ch",
            "0-100 km/h": "3.2 secondes",
            "Vitesse Max": "296 km/h",
            "Poids": "1 450 kg",
            "Transmission": "7 rapports PDK"
        }
    },
    {
        id: 4,
        brand: "McLaren",
        name: "750S",
        category: "supercar",
        badge: "Supercar",
        price: 295000,
        image: "https://mgx-backend-cdn.metadl.com/generate/images/988877/2026-02-25/12a91d50-98d3-4dc2-b5bf-92a5e6009ce0.png",
        description: "La McLaren 750S repousse les limites de la performance avec son châssis en fibre de carbone ultra-léger et son V8 biturbo de 750 chevaux. Chaque détail est optimisé pour offrir l'expérience de conduite la plus engageante possible.",
        specs: {
            "Moteur": "V8 4.0L Biturbo",
            "Puissance": "750 ch",
            "0-100 km/h": "2.8 secondes",
            "Vitesse Max": "332 km/h",
            "Poids": "1 389 kg",
            "Transmission": "7 rapports SSG"
        }
    },
    {
        id: 5,
        brand: "Bugatti",
        name: "Chiron Super Sport",
        category: "hypercar",
        badge: "Hypercar",
        price: 3500000,
        image: "https://mgx-backend-cdn.metadl.com/generate/images/988877/2026-02-25/58b2c9ba-b73a-4601-809c-b8210056944c.png",
        description: "La Bugatti Chiron Super Sport est le summum de l'ingénierie automobile. Son légendaire W16 quadri-turbo de 8.0 litres développe 1600 chevaux, permettant d'atteindre une vitesse maximale de 440 km/h. Un chef-d'œuvre d'exclusivité absolue.",
        specs: {
            "Moteur": "W16 8.0L Quadri-Turbo",
            "Puissance": "1 600 ch",
            "0-100 km/h": "2.4 secondes",
            "Vitesse Max": "440 km/h",
            "Poids": "1 995 kg",
            "Transmission": "7 rapports DSG"
        }
    },
    {
        id: 6,
        brand: "Aston Martin",
        name: "DB12",
        category: "gt",
        badge: "Grand Tourisme",
        price: 245000,
        image: "https://mgx-backend-cdn.metadl.com/generate/images/988877/2026-02-25/fbf3bd5e-33d7-4ee0-900a-8d3e454d35c7.png",
        description: "L'Aston Martin DB12 incarne l'élégance britannique à l'état pur. Première véritable Super Tourer au monde, elle allie un luxe raffiné à des performances exceptionnelles grâce à son V8 biturbo de 680 chevaux, pour des voyages inoubliables.",
        specs: {
            "Moteur": "V8 4.0L Biturbo",
            "Puissance": "680 ch",
            "0-100 km/h": "3.6 secondes",
            "Vitesse Max": "325 km/h",
            "Poids": "1 685 kg",
            "Transmission": "8 rapports Auto"
        }
    },
    {
        id: 7,
        brand: "Mercedes-AMG",
        name: "GT Coupé",
        category: "gt",
        badge: "Grand Tourisme",
        price: 198000,
        image: "https://mgx-backend-cdn.metadl.com/generate/images/988877/2026-02-25/b768688b-4c4b-4521-9c3d-8e28f0fba66e.png",
        description: "La Mercedes-AMG GT Coupé est une grand tourisme d'exception qui combine le confort luxueux de Mercedes avec la sportivité radicale d'AMG. Son V8 biturbo de 585 chevaux offre des accélérations foudroyantes dans un écrin de raffinement.",
        specs: {
            "Moteur": "V8 4.0L Biturbo",
            "Puissance": "585 ch",
            "0-100 km/h": "3.2 secondes",
            "Vitesse Max": "315 km/h",
            "Poids": "1 790 kg",
            "Transmission": "9 rapports MCT"
        }
    },
    {
        id: 8,
        brand: "BMW",
        name: "M4 Competition",
        category: "gt",
        badge: "Grand Tourisme",
        price: 116000,
        image: "https://mgx-backend-cdn.metadl.com/generate/images/988877/2026-02-25/bb5c8bfd-067a-4313-98d9-336330607b4e.png",
        description: "La BMW M4 Competition est la sportive bavaroise par excellence. Son six cylindres en ligne biturbo de 510 chevaux offre une expérience de conduite viscérale, combinant performances de haut niveau et utilisabilité quotidienne.",
        specs: {
            "Moteur": "L6 3.0L Biturbo",
            "Puissance": "510 ch",
            "0-100 km/h": "3.9 secondes",
            "Vitesse Max": "290 km/h",
            "Poids": "1 725 kg",
            "Transmission": "8 rapports M Steptronic"
        }
    }
];


const loader = document.getElementById('loader');
const navbar = document.getElementById('navbar');
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');
const hero = document.querySelector('.hero');
const filterBtns = document.querySelectorAll('.filter-btn');
const carCards = document.querySelectorAll('.car-card');
const modal = document.getElementById('carModal');
const modalBackdrop = document.getElementById('modalBackdrop');
const modalClose = document.getElementById('modalClose');
const contactForm = document.getElementById('contactForm');

window.addEventListener('load', () => {
    setTimeout(() => {
        loader.classList.add('hidden');
        hero.classList.add('loaded');
        initRevealAnimations();
        animatePriceValues();
    }, 1800);
});


let lastScroll = 0;
window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;

    if (currentScroll > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }


    const sections = document.querySelectorAll('section[id]');
    sections.forEach(section => {
        const sectionTop = section.offsetTop - 100;
        const sectionHeight = section.offsetHeight;
        const sectionId = section.getAttribute('id');

        if (currentScroll >= sectionTop && currentScroll < sectionTop + sectionHeight) {
            document.querySelectorAll('.nav-link').forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${sectionId}`) {
                    link.classList.add('active');
                }
            });
        }
    });

    lastScroll = currentScroll;
});

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navLinks.classList.toggle('open');
});


document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navLinks.classList.remove('open');
    });
});

window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const heroImg = document.querySelector('.hero-img');
    if (heroImg && scrolled < window.innerHeight) {
        heroImg.style.transform = `scale(${1.1 - scrolled * 0.0001}) translateY(${scrolled * 0.3}px)`;
    }
});


function initRevealAnimations() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');

                
                if (entry.target.querySelector('.stat-number')) {
                    animateStatNumbers(entry.target);
                }

                if (entry.target.querySelector('.price-value')) {
                    const priceEl = entry.target.querySelector('.price-value');
                    animateNumber(priceEl, parseInt(priceEl.dataset.price));
                }
            }
        });
    }, {
        threshold: 0.15,
        rootMargin: '0px 0px -50px 0px'
    });

    document.querySelectorAll('.reveal-up').forEach(el => {
        observer.observe(el);
    });
}

function animateStatNumbers(container) {
    const statNumber = container.querySelector('.stat-number');
    if (!statNumber || statNumber.dataset.animated) return;
    statNumber.dataset.animated = 'true';

    const target = parseInt(statNumber.dataset.target);
    const prefix = statNumber.dataset.prefix || '';
    const suffix = statNumber.dataset.suffix || '';
    const duration = 2000;
    const start = performance.now();

    function update(currentTime) {
        const elapsed = currentTime - start;
        const progress = Math.min(elapsed / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        const current = Math.floor(eased * target);

        statNumber.textContent = prefix + current.toLocaleString('fr-FR') + suffix;

        if (progress < 1) {
            requestAnimationFrame(update);
        }
    }

    requestAnimationFrame(update);
}

function animatePriceValues() {
   
}

function animateNumber(element, target) {
    if (element.dataset.animated) return;
    element.dataset.animated = 'true';

    const duration = 1500;
    const start = performance.now();

    function update(currentTime) {
        const elapsed = currentTime - start;
        const progress = Math.min(elapsed / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        const current = Math.floor(eased * target);

        element.textContent = current.toLocaleString('fr-FR');

        if (progress < 1) {
            requestAnimationFrame(update);
        }
    }

    requestAnimationFrame(update);
}


filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
       
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        const filter = btn.dataset.filter;

        carCards.forEach(card => {
            if (filter === 'all' || card.dataset.category === filter) {
                card.classList.remove('hidden');
                card.style.animation = 'fadeInUp 0.5s ease forwards';
            } else {
                card.classList.add('hidden');
            }
        });
    });
});

const style = document.createElement('style');
style.textContent = `
    @keyframes fadeInUp {
        from { opacity: 0; transform: translateY(20px); }
        to { opacity: 1; transform: translateY(0); }
    }
`;
document.head.appendChild(style);


function openModal(carId) {
    const car = carsData.find(c => c.id === carId);
    if (!car) return;

    document.getElementById('modalImage').src = car.image;
    document.getElementById('modalImage').alt = `${car.brand} ${car.name}`;
    document.getElementById('modalTitle').textContent = car.name;
    document.getElementById('modalBrand').textContent = car.brand;
    document.getElementById('modalBadge').textContent = car.badge;
    document.getElementById('modalDescription').textContent = car.description;
    document.getElementById('modalPrice').textContent = `€ ${car.price.toLocaleString('fr-FR')}`;

    
    const specsGrid = document.getElementById('modalSpecs');
    specsGrid.innerHTML = '';
    Object.entries(car.specs).forEach(([label, value]) => {
        specsGrid.innerHTML += `
            <div class="modal-spec">
                <div class="modal-spec-label">${label}</div>
                <div class="modal-spec-value">${value}</div>
            </div>
        `;
    });

    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeModal() {
    modal.classList.remove('active');
    document.body.style.overflow = '';
}

document.querySelectorAll('.btn-view, .btn-details').forEach(btn => {
    btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const carId = parseInt(btn.dataset.id);
        openModal(carId);
    });
});


carCards.forEach(card => {
    card.addEventListener('click', () => {
        const carId = parseInt(card.dataset.id);
        openModal(carId);
    });
});

modalClose.addEventListener('click', closeModal);
modalBackdrop.addEventListener('click', closeModal);
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeModal();
});

contactForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const btn = contactForm.querySelector('.btn-submit span');
    const originalText = btn.textContent;
    btn.textContent = 'Message Envoyé ✓';
    contactForm.querySelector('.btn-submit').style.background = '#2ecc71';

    setTimeout(() => {
        btn.textContent = originalText;
        contactForm.querySelector('.btn-submit').style.background = '';
        contactForm.reset();
    }, 3000);
});

carCards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        const rotateX = (y - centerY) / 20;
        const rotateY = (centerX - x) / 20;

        card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-8px)`;
    });

    card.addEventListener('mouseleave', () => {
        card.style.transform = '';
    });
});


document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth' });
        }
    });
});