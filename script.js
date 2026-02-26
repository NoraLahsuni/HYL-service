// ==================== BASE DE DONNÉES DES VOITURES ====================
const carsDatabase = [
    {
        id: 1,
        marque: "Toyota",
        modele: "Corolla",
        annee: 2020,
        prix: 15000,
        kilometrage: 50000,
        carburant: "Essence",
        transmission: "Automatique",
        description: "Très bon état, révision complète",
        image: "https://via.placeholder.com/400x300?text=Toyota+Corolla",
        vendeur: "Jean Dupont",
        email: "jean@example.com",
        telephone: "06 12 34 56 78"
    },
    {
        id: 2,
        marque: "Peugeot",
        modele: "308",
        annee: 2019,
        prix: 12000,
        kilometrage: 75000,
        carburant: "Diesel",
        transmission: "Manuelle",
        description: "Bon état général",
        image: "https://via.placeholder.com/400x300?text=Peugeot+308",
        vendeur: "Marie Martin",
        email: "marie@example.com",
        telephone: "06 23 45 67 89"
    },
    {
        id: 3,
        marque: "Renault",
        modele: "Clio",
        annee: 2021,
        prix: 14000,
        kilometrage: 30000,
        carburant: "Essence",
        transmission: "Automatique",
        description: "Excellent état, très peu utilisée",
        image: "https://via.placeholder.com/400x300?text=Renault+Clio",
        vendeur: "Pierre Bernard",
        email: "pierre@example.com",
        telephone: "06 34 56 78 90"
    },
    {
        id: 4,
        marque: "Volkswagen",
        modele: "Golf",
        annee: 2018,
        prix: 13500,
        kilometrage: 90000,
        carburant: "Diesel",
        transmission: "Automatique",
        description: "Fiable, bon entretien",
        image: "https://via.placeholder.com/400x300?text=Volkswagen+Golf",
        vendeur: "Luc Lefebvre",
        email: "luc@example.com",
        telephone: "06 45 67 89 01"
    },
    {
        id: 5,
        marque: "Citroën",
        modele: "C3",
        annee: 2020,
        prix: 11000,
        kilometrage: 60000,
        carburant: "Essence",
        transmission: "Manuelle",
        description: "Parfait pour la ville",
        image: "https://via.placeholder.com/400x300?text=Citroen+C3",
        vendeur: "Sophie Durand",
        email: "sophie@example.com",
        telephone: "06 56 78 90 12"
    }
];
// ==================== MENU DROPDOWN MOBILE ====================

document.addEventListener('DOMContentLoaded', function() {
    const dropdown = document.querySelector('.dropdown');
    const dropdownToggle = document.querySelector('.dropdown-toggle');
    const dropdownMenu = document.querySelector('.dropdown-menu');

    // Pour mobile - click au lieu de hover
    if (window.innerWidth <= 768) {
        dropdownToggle.addEventListener('click', function(e) {
            e.preventDefault();
            dropdown.classList.toggle('active');
        });

        // Fermer le menu si on clique ailleurs
        document.addEventListener('click', function(e) {
            if (!dropdown.contains(e.target)) {
                dropdown.classList.remove('active');
            }
        });
    }
});

// Gestion du dropdown en mode mobile
const style = document.createElement('style');
style.textContent = `
    @media (max-width: 768px) {
        .dropdown.active .dropdown-menu {
            opacity: 1;
            visibility: visible;
            transform: translateY(0);
        }

        .dropdown.active .dropdown-toggle i {
            transform: rotate(180deg);
        }
    }
`;
document.head.appendChild(style);
// ==================== CHARGER LES VOITURES À L'ACCUEIL ====================
function loadFeaturedCars() {
    const container = document.getElementById('featuredCars');
    if (!container) return;

    const featured = carsDatabase.slice(0, 3);
    
    container.innerHTML = featured.map(car => `
        <div class="car-card" onclick="openCarModal(${car.id})">
            <img src="${car.image}" alt="${car.marque} ${car.modele}">
            <div class="car-card-content">
                <h4>${car.marque} ${car.modele}</h4>
                <div class="car-card-price"><i class="fas fa-euro-sign"></i> ${car.prix.toLocaleString()}€</div>
                <div class="car-card-info"><i class="fas fa-calendar"></i> ${car.annee}</div>
                <div class="car-card-info"><i class="fas fa-gas-pump"></i> ${car.carburant}</div>
                <div class="car-card-info"><i class="fas fa-tachometer-alt"></i> ${car.kilometrage.toLocaleString()} km</div>
                <button class="btn btn-primary" onclick="event.stopPropagation(); openCarModal(${car.id})"><i class="fas fa-eye"></i> Voir détails</button>
            </div>
        </div>
    `).join('');
}

// ==================== CHARGER LES VOITURES À ACHETER ====================
function loadAllCars() {
    const container = document.getElementById('carsList');
    if (!container) return;

    container.innerHTML = carsDatabase.map(car => `
        <div class="car-card" onclick="openCarModal(${car.id})">
            <img src="${car.image}" alt="${car.marque} ${car.modele}">
            <div class="car-card-content">
                <h4>${car.marque} ${car.modele}</h4>
                <div class="car-card-price"><i class="fas fa-euro-sign"></i> ${car.prix.toLocaleString()}€</div>
                <div class="car-card-info"><i class="fas fa-calendar"></i> ${car.annee}</div>
                <div class="car-card-info"><i class="fas fa-gas-pump"></i> ${car.carburant}</div>
                <div class="car-card-info"><i class="fas fa-tachometer-alt"></i> ${car.kilometrage.toLocaleString()} km</div>
                <button class="btn btn-primary" onclick="event.stopPropagation(); openCarModal(${car.id})"><i class="fas fa-eye"></i> Voir détails</button>
            </div>
        </div>
    `).join('');
}

// ==================== FILTRER LES VOITURES ====================
function filtrerVoitures() {
    const marque = document.getElementById('marque')?.value.toLowerCase() || '';
    const modele = document.getElementById('modele')?.value.toLowerCase() || '';
    const prixMin = parseInt(document.getElementById('prixMin')?.value) || 0;
    const prixMax = parseInt(document.getElementById('prixMax')?.value) || Infinity;
    const annee = parseInt(document.getElementById('annee')?.value) || 0;

    const filtered = carsDatabase.filter(car => {
        return (
            car.marque.toLowerCase().includes(marque) &&
            car.modele.toLowerCase().includes(modele) &&
            car.prix >= prixMin &&
            car.prix <= prixMax &&
            (annee === 0 || car.annee === annee)
        );
    });

    const container = document.getElementById('carsList');
    if (filtered.length === 0) {
        container.innerHTML = '<p style="grid-column: 1/-1; text-align: center;">❌ Aucune voiture ne correspond à vos critères</p>';
        return;
    }

    container.innerHTML = filtered.map(car => `
        <div class="car-card" onclick="openCarModal(${car.id})">
            <img src="${car.image}" alt="${car.marque} ${car.modele}">
            <div class="car-card-content">
                <h4>${car.marque} ${car.modele}</h4>
                <div class="car-card-price"><i class="fas fa-euro-sign"></i> ${car.prix.toLocaleString()}€</div>
                <div class="car-card-info"><i class="fas fa-calendar"></i> ${car.annee}</div>
                <div class="car-card-info"><i class="fas fa-gas-pump"></i> ${car.carburant}</div>
                <div class="car-card-info"><i class="fas fa-tachometer-alt"></i> ${car.kilometrage.toLocaleString()} km</div>
                <button class="btn btn-primary" onclick="event.stopPropagation(); openCarModal(${car.id})"><i class="fas fa-eye"></i> Voir détails</button>
            </div>
        </div>
    `).join('');
}

// ==================== OUVRIR LA MODAL (DÉTAILS) ====================
function openCarModal(carId) {
    const car = carsDatabase.find(c => c.id === carId);
    if (!car) return;

    const modal = document.getElementById('carModal');
    if (!modal) return;

    const details = document.getElementById('carDetails');
    details.innerHTML = `
        <h2><i class="fas fa-car"></i> ${car.marque} ${car.modele}</h2>
        <img src="${car.image}" alt="${car.marque} ${car.modele}" style="width: 100%; margin: 1rem 0; border-radius: 8px;">
        
        <h3><i class="fas fa-info-circle"></i> Informations</h3>
        <p><strong>💰 Prix:</strong> ${car.prix.toLocaleString()}€</p>
        <p><strong>📅 Année:</strong> ${car.annee}</p>
        <p><strong>📏 Kilométrage:</strong> ${car.kilometrage.toLocaleString()} km</p>
        <p><strong>⛽ Carburant:</strong> ${car.carburant}</p>
        <p><strong>🔧 Transmission:</strong> ${car.transmission}</p>
        <p><strong>📝 Description:</strong> ${car.description}</p>
        
        <h3><i class="fas fa-phone"></i> Contact du vendeur</h3>
        <p><strong>👤 Nom:</strong> ${car.vendeur}</p>
        <p><strong>📧 Email:</strong> <a href="mailto:${car.email}">${car.email}</a></p>
        <p><strong>☎️ Téléphone:</strong> <a href="tel:${car.telephone}">${car.telephone}</a></p>
        
        <button class="btn btn-primary" onclick="contactVendeur('${car.vendeur}', '${car.modele}')"><i class="fas fa-envelope"></i> Contacter le vendeur</button>
    `;

    modal.style.display = 'block';
}

// ==================== FERMER LA MODAL ====================
function closeModal() {
    const modal = document.getElementById('carModal');
    if (modal) modal.style.display = 'none';
}

// ==================== CONTACT VENDEUR ====================
function contactVendeur(vendeur, modele) {
    alert(`✅ Message envoyé à ${vendeur} pour la ${modele}`);
}

// ==================== FORMULAIRE VENDRE ====================
document.addEventListener('DOMContentLoaded', function() {
    const venteForm = document.getElementById('venteForm');
    if (venteForm) {
        venteForm.addEventListener('submit', function(e) {
            e.preventDefault();

            const nouvelleVoiture = {
                id: carsDatabase.length + 1,
                marque: document.getElementById('marque').value,
                modele: document.getElementById('modele').value,
                annee: parseInt(document.getElementById('annee').value),
                prix: parseInt(document.getElementById('prix').value),
                kilometrage: parseInt(document.getElementById('kilometrage').value),
                carburant: document.getElementById('carburant').value,
                transmission: document.getElementById('transmission').value,
                description: document.getElementById('description').value,
                image: "https://via.placeholder.com/400x300?text=" + document.getElementById('marque').value + "+" + document.getElementById('modele').value,
                vendeur: document.getElementById('nom').value,
                email: document.getElementById('email').value,
                telephone: document.getElementById('telephone').value
            };

            carsDatabase.push(nouvelleVoiture);
            alert('✅ Votre annonce a été publiée avec succès !');
            this.reset();
        });
    }

    // ==================== FORMULAIRE REPRISE ====================
    const repriseForm = document.getElementById('repriseForm');
    if (repriseForm) {
        repriseForm.addEventListener('submit', function(e) {
            e.preventDefault();
            alert('✅ Nous avons reçu votre demande d\'évaluation. Nous vous contacterons sous 24h.');
            this.reset();
        });
    }

    // ==================== FORMULAIRE CONTACT ====================
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            alert('✅ Votre message a été envoyé avec succès !');
            this.reset();
        });
    }

    // Charger les voitures selon la page
    if (document.getElementById('featuredCars')) {
        loadFeaturedCars();
    }
    if (document.getElementById('carsList')) {
        loadAllCars();
    }
});

// ==================== FERMER MODAL EN CLIQUANT DEHORS ====================
window.onclick = function(event) {
    const modal = document.getElementById('carModal');
    if (modal && event.target === modal) {
        modal.style.display = 'none';
    }
};

// ==================== FERMER MODAL EN CLIQUANT LE X ====================
document.addEventListener('DOMContentLoaded', function() {
    const closeBtn = document.querySelector('.close');
    if (closeBtn) {
        closeBtn.addEventListener('click', closeModal);
    }
});

// ==================== MODE DARK - CORRECTION COMPLÈTE ====================

document.addEventListener('DOMContentLoaded', function() {
    // Initialiser le mode dark au chargement
    initDarkMode();
    
    // Charger les voitures si on est sur la page correspondante
    if (document.getElementById('featuredCars')) {
        loadFeaturedCars();
    }
    if (document.getElementById('carsList')) {
        loadAllCars();
    }
    
    // Initialiser les autres fonctionnalités
    initFAQAccordion();
    initContactForm();
    initRepriseForm();
    initVenteForm();
    initImageUpload();
    initCharCounter();
    initDropdownMobile();
});

// ==================== FONCTION MODE DARK CORRIGÉE ====================
function initDarkMode() {
    const darkBtn = document.getElementById('darkBtn');
    
    if (!darkBtn) {
        console.log('Bouton dark mode introuvable');
        return;
    }
    
    // Charger la préférence sauvegardée
    const savedMode = localStorage.getItem('darkMode');
    
    // Appliquer le mode sauvegardé
    if (savedMode === 'true') {
        enableDarkMode();
    } else {
        disableDarkMode();
    }

    // Ajouter l'événement au bouton
    darkBtn.addEventListener('click', toggleDarkMode);
}

// Fonction : Activer le mode dark
function enableDarkMode() {
    document.body.classList.add('dark-mode');
    const darkBtn = document.getElementById('darkBtn');
    if (darkBtn) {
        darkBtn.innerHTML = '<i class="fas fa-sun"></i>';
        darkBtn.classList.add('active');
    }
    localStorage.setItem('darkMode', 'true');
}

// Fonction : Désactiver le mode dark
function disableDarkMode() {
    document.body.classList.remove('dark-mode');
    const darkBtn = document.getElementById('darkBtn');
    if (darkBtn) {
        darkBtn.innerHTML = '<i class="fas fa-moon"></i>';
        darkBtn.classList.remove('active');
    }
    localStorage.setItem('darkMode', 'false');
}

// Fonction : Basculer le mode dark
function toggleDarkMode() {
    const isDarkMode = document.body.classList.contains('dark-mode');
    
    if (isDarkMode) {
        disableDarkMode();
    } else {
        enableDarkMode();
    }
}

// ==================== DROPDOWN MOBILE ====================
function initDropdownMobile() {
    const dropdown = document.querySelector('.dropdown');
    const dropdownToggle = document.querySelector('.dropdown-toggle');

    if (!dropdown || !dropdownToggle) return;

    // Pour mobile - click au lieu de hover
    if (window.innerWidth <= 768) {
        dropdownToggle.addEventListener('click', function(e) {
            e.preventDefault();
            dropdown.classList.toggle('active');
        });

        // Fermer le menu si on clique ailleurs
        document.addEventListener('click', function(e) {
            if (!dropdown.contains(e.target)) {
                dropdown.classList.remove('active');
            }
        });
    }
}

// ==================== BASE DE DONNÉES DES VOITURES ====================


// ==================== CHARGER LES VOITURES ====================
function loadFeaturedCars() {
    const container = document.getElementById('featuredCars');
    if (!container) return;

    const featured = carsDatabase.slice(0, 3);
    
    container.innerHTML = featured.map(car => `
        <div class="car-card" onclick="openCarModal(${car.id})">
            <img src="${car.image}" alt="${car.marque} ${car.modele}">
            <div class="car-card-content">
                <h3>${car.marque} ${car.modele}</h3>
                <div class="car-card-price">${car.prix.toLocaleString()}€</div>
                <div class="car-card-info"><i class="fas fa-calendar"></i> ${car.annee}</div>
                <div class="car-card-info"><i class="fas fa-gas-pump"></i> ${car.carburant}</div>
                <div class="car-card-info"><i class="fas fa-tachometer-alt"></i> ${car.kilometrage.toLocaleString()} km</div>
                <button class="btn btn-primary" onclick="event.stopPropagation(); openCarModal(${car.id})">
                    <i class="fas fa-eye"></i> Voir détails
                </button>
            </div>
        </div>
    `).join('');
}

function loadAllCars() {
    const container = document.getElementById('carsList');
    if (!container) return;

    container.innerHTML = carsDatabase.map(car => `
        <div class="car-card" onclick="openCarModal(${car.id})">
            <img src="${car.image}" alt="${car.marque} ${car.modele}">
            <div class="car-card-content">
                <h3>${car.marque} ${car.modele}</h3>
                <div class="car-card-price">${car.prix.toLocaleString()}€</div>
                <div class="car-card-info"><i class="fas fa-calendar"></i> ${car.annee}</div>
                <div class="car-card-info"><i class="fas fa-gas-pump"></i> ${car.carburant}</div>
                <div class="car-card-info"><i class="fas fa-tachometer-alt"></i> ${car.kilometrage.toLocaleString()} km</div>
                <button class="btn btn-primary" onclick="event.stopPropagation(); openCarModal(${car.id})">
                    <i class="fas fa-eye"></i> Voir détails
                </button>
            </div>
        </div>
    `).join('');
}

// ==================== MODAL VOITURE ====================
function openCarModal(carId) {
    const car = carsDatabase.find(c => c.id === carId);
    if (!car) return;

    const modal = document.getElementById('carModal');
    if (!modal) return;

    const details = document.getElementById('carDetails');
    details.innerHTML = `
        <h2>${car.marque} ${car.modele}</h2>
        <img src="${car.image}" alt="${car.marque} ${car.modele}" style="width: 100%; margin: 1rem 0; border-radius: 8px;">
        <p><strong>Prix:</strong> ${car.prix.toLocaleString()}€</p>
        <p><strong>Année:</strong> ${car.annee}</p>
        <p><strong>Kilométrage:</strong> ${car.kilometrage.toLocaleString()} km</p>
        <p><strong>Carburant:</strong> ${car.carburant}</p>
        <p><strong>Description:</strong> ${car.description}</p>
    `;

    modal.style.display = 'block';
}

function closeModal() {
    const modal = document.getElementById('carModal');
    if (modal) modal.style.display = 'none';
}

// ==================== FAQ ACCORDION ====================
function initFAQAccordion() {
    const faqButtons = document.querySelectorAll('.faq-question-btn');
    
    faqButtons.forEach(button => {
        button.addEventListener('click', function() {
            const faqItem = this.parentElement;
            const isActive = faqItem.classList.contains('active');
            
            document.querySelectorAll('.faq-item-accordion').forEach(item => {
                item.classList.remove('active');
            });
            
            if (!isActive) {
                faqItem.classList.add('active');
            }
        });
    });
}

// ==================== FORMULAIRES ====================
function initContactForm() {
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            alert('✅ Message envoyé avec succès !');
            this.reset();
        });
    }
}

function initRepriseForm() {
    const repriseForm = document.getElementById('repriseForm');
    if (repriseForm) {
        repriseForm.addEventListener('submit', function(e) {
            e.preventDefault();
            alert('✅ Demande d\'évaluation envoyée !');
            this.reset();
        });
    }
}

function initVenteForm() {
    const venteForm = document.getElementById('venteForm');
    if (venteForm) {
        venteForm.addEventListener('submit', function(e) {
            e.preventDefault();
            alert('✅ Annonce publiée avec succès !');
            this.reset();
        });
    }
}

function initImageUpload() {
    // Code pour upload d'images
}

function initCharCounter() {
    // Code pour compteur de caractères
}









// ==================== PREVIEW DES IMAGES ==================== 

// Fonction pour prévisualiser l'image principale
document.addEventListener('DOMContentLoaded', function() {
    // Image principale
    const mainImageInput = document.getElementById('mainImage');
    if (mainImageInput) {
        mainImageInput.addEventListener('change', function(e) {
            handleImagePreview(e, 'mainPreview');
        });
    }

    // Images secondaires
    for (let i = 1; i <= 7; i++) {
        const input = document.getElementById(`image${i}`);
        if (input) {
            input.addEventListener('change', function(e) {
                handleImagePreview(e, `preview${i}`);
            });
        }
    }

    // Compteur de caractères pour la description
    const descriptionField = document.getElementById('description');
    if (descriptionField) {
        descriptionField.addEventListener('input', function() {
            const charCount = this.value.length;
            const counter = this.nextElementSibling;
            if (counter && counter.classList.contains('char-count')) {
                counter.textContent = `${charCount} / 1000 caractères`;
                if (charCount > 1000) {
                    counter.style.color = '#e74c3c';
                } else {
                    counter.style.color = 'var(--text-light)';
                }
            }
        });
    }
});

function handleImagePreview(event, previewId) {
    const file = event.target.files[0];
    const preview = document.getElementById(previewId);
    
    if (file && file.type.startsWith('image/')) {
        const reader = new FileReader();
        
        reader.onload = function(e) {
            preview.style.backgroundImage = `url(${e.target.result})`;
            preview.classList.add('active');
            
            // Ajouter un bouton de suppression
            if (!preview.querySelector('.remove-image')) {
                const removeBtn = document.createElement('button');
                removeBtn.className = 'remove-image';
                removeBtn.innerHTML = '<i class="fas fa-times"></i>';
                removeBtn.type = 'button';
                removeBtn.onclick = function() {
                    event.target.value = '';
                    preview.style.backgroundImage = '';
                    preview.classList.remove('active');
                    removeBtn.remove();
                };
                preview.appendChild(removeBtn);
            }
        };
        
        reader.readAsDataURL(file);
    }
}
// Compteur pour le message de contact
document.addEventListener('DOMContentLoaded', function() {
    const messageField = document.getElementById('message');
    if (messageField) {
        messageField.addEventListener('input', function() {
            const charCount = this.value.length;
            const counter = this.nextElementSibling;
            if (counter && counter.classList.contains('char-count')) {
                counter.textContent = `${charCount} / 500 caractères`;
                if (charCount > 500) {
                    counter.style.color = '#e74c3c';
                } else {
                    counter.style.color = 'var(--text-light)';
                }
            }
        });
    }

    // Soumission du formulaire de contact
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Afficher le message de succès
            const successMessage = document.getElementById('successMessage');
            if (successMessage) {
                successMessage.style.display = 'block';
                
                // Réinitialiser le formulaire
                this.reset();
                
                // Masquer le message après 5 secondes
                setTimeout(() => {
                    successMessage.style.display = 'none';
                }, 5000);
            }
        });
    }
});

// ==================== ADMIN LOGIN FUNCTIONALITY ====================

// ==================== ADMIN LOGIN - VERSION CORRIGÉE ==================== //

// Attendre que tout soit chargé
window.addEventListener('load', function() {
    console.log('Admin.js chargé'); // Debug
    
    initAdminLogin();
});

function initAdminLogin() {
    const adminLoginForm = document.getElementById('adminLoginForm');
    const togglePassword = document.querySelector('.toggle-password');
    const passwordInput = document.getElementById('adminPassword');
    const adminDashboard = document.getElementById('adminDashboard');
    const loginSection = document.getElementById('loginSection');

    // Debug - vérifier que les éléments existent
    console.log('Form:', adminLoginForm);
    console.log('Toggle:', togglePassword);
    console.log('Password:', passwordInput);
    console.log('Dashboard:', adminDashboard);
    console.log('LoginSection:', loginSection);

    // Si les éléments n'existent pas, arrêter
    if (!adminLoginForm) {
        console.error('Formulaire de login non trouvé !');
        return;
    }

    // Vérifier si déjà connecté
    const isLoggedIn = sessionStorage.getItem('adminLoggedIn');
    if (isLoggedIn === 'true') {
        console.log('Déjà connecté, affichage du dashboard');
        showDashboard();
        return;
    }

    // Toggle password visibility
    if (togglePassword && passwordInput) {
        togglePassword.addEventListener('click', function() {
            const type = passwordInput.getAttribute('type') === 'password' ? 'text' : 'password';
            passwordInput.setAttribute('type', type);
            
            const icon = this.querySelector('i');
            if (icon) {
                icon.classList.toggle('fa-eye');
                icon.classList.toggle('fa-eye-slash');
            }
        });
    }

    // Login form submission
    adminLoginForm.addEventListener('submit', function(e) {
        e.preventDefault();
        console.log('Formulaire soumis');

        const emailInput = document.getElementById('adminEmail');
        const passwordInput = document.getElementById('adminPassword');
        const rememberInput = document.getElementById('rememberMe');

        if (!emailInput || !passwordInput) {
            alert('Erreur : Champs non trouvés');
            return;
        }

        const email = emailInput.value.trim();
        const password = passwordInput.value.trim();
        const rememberMe = rememberInput ? rememberInput.checked : false;

        console.log('Email:', email);
        console.log('Password:', password ? '****' : 'vide');

        // Liste des comptes admin
        const adminAccounts = [
            { email: 'admin@hylservice.ma', password: 'admin123', role: 'Super Admin' },
            { email: 'manager@hylservice.ma', password: 'manager123', role: 'Manager' },
            { email: 'staff@hylservice.ma', password: 'staff123', role: 'Staff' }
        ];

        // Vérification des identifiants
        const admin = adminAccounts.find(acc => 
            acc.email.toLowerCase() === email.toLowerCase() && 
            acc.password === password
        );

        if (admin) {
            console.log('✅ Connexion réussie!', admin.role);

            // Sauvegarder la session
            sessionStorage.setItem('adminLoggedIn', 'true');
            sessionStorage.setItem('adminEmail', email);
            sessionStorage.setItem('adminRole', admin.role);

            if (rememberMe) {
                localStorage.setItem('adminEmail', email);
            }

            // Animation de succès
            if (adminLoginForm) {
                adminLoginForm.style.animation = 'successPulse 0.5s ease';
            }

            // Afficher le dashboard
            setTimeout(() => {
                showDashboard();
                showNotification('✅ Bienvenue ' + admin.role + ' !', 'success');
            }, 500);

        } else {
            console.log('❌ Identifiants incorrects');
            
            // Animation d'erreur
            if (adminLoginForm) {
                adminLoginForm.style.animation = 'shake 0.5s ease';
                setTimeout(() => {
                    adminLoginForm.style.animation = '';
                }, 500);
            }

            showNotification('❌ Identifiants incorrects !', 'error');
        }
    });

    // Pré-remplir l'email si sauvegardé
    const savedEmail = localStorage.getItem('adminEmail');
    if (savedEmail) {
        const emailInput = document.getElementById('adminEmail');
        const rememberInput = document.getElementById('rememberMe');
        
        if (emailInput) emailInput.value = savedEmail;
        if (rememberInput) rememberInput.checked = true;
    }

    // Fonction pour afficher le dashboard
    function showDashboard() {
        const loginSection = document.getElementById('loginSection');
        const adminDashboard = document.getElementById('adminDashboard');

        console.log('Affichage du dashboard...');

        if (loginSection) {
            loginSection.style.display = 'none';
            console.log('Login section cachée');
        }

        if (adminDashboard) {
            adminDashboard.style.display = 'block';
            console.log('Dashboard affiché');
        }

        // Mettre à jour le nom de l'admin
        const adminRole = sessionStorage.getItem('adminRole');
        const adminNameElement = document.getElementById('adminName');
        
        if (adminNameElement && adminRole) {
            adminNameElement.textContent = adminRole;
        }
    }

    // Fonction pour afficher les notifications
    function showNotification(message, type) {
        const notification = document.createElement('div');
        
        const colors = {
            success: 'linear-gradient(135deg, #4CAF50, #45a049)',
            error: 'linear-gradient(135deg, #e74c3c, #c0392b)',
            info: 'linear-gradient(135deg, #2196F3, #1976D2)'
        };

        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: ${colors[type] || colors.info};
            color: white;
            padding: 1.5rem 2rem;
            border-radius: 12px;
            font-weight: 700;
            box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
            z-index: 10000;
            animation: slideInRight 0.5s ease;
            font-size: 1.1rem;
        `;
        notification.textContent = message;

        document.body.appendChild(notification);

        setTimeout(() => {
            notification.style.animation = 'slideOutRight 0.5s ease';
            setTimeout(() => {
                notification.remove();
            }, 500);
        }, 3000);
    }
}

// Fonction de déconnexion globale
function logout() {
    if (confirm('Voulez-vous vraiment vous déconnecter ?')) {
        sessionStorage.clear();
        localStorage.removeItem('adminLoggedIn');
        
        const logoutMsg = document.createElement('div');
        logoutMsg.style.cssText = `
            position: fixed;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            background: linear-gradient(135deg, #FF9800, #F57C00);
            color: white;
            padding: 2rem 3rem;
            border-radius: 16px;
            font-weight: 700;
            box-shadow: 0 20px 60px rgba(0, 0, 0, 0.5);
            z-index: 10000;
            font-size: 1.3rem;
        `;
        logoutMsg.innerHTML = '<i class="fas fa-sign-out-alt"></i> Déconnexion...';
        document.body.appendChild(logoutMsg);

        setTimeout(() => {
            window.location.reload();
        }, 1000);
    }
}

// Ajouter les animations CSS
const style = document.createElement('style');
style.textContent = `
    @keyframes shake {
        0%, 100% { transform: translateX(0); }
        25% { transform: translateX(-15px); }
        50% { transform: translateX(15px); }
        75% { transform: translateX(-15px); }
    }

    @keyframes successPulse {
        0%, 100% { transform: scale(1); }
        50% { transform: scale(1.02); box-shadow: 0 0 30px rgba(76, 175, 80, 0.5); }
    }

    @keyframes slideInRight {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }

    @keyframes slideOutRight {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

console.log('✅ Admin.js initialisé');






















// ==================== ADMIN LOGIN - VERSION CORRIGÉE ==================== //

// Attendre que tout soit chargé
window.addEventListener('load', function() {
    console.log('Admin.js chargé'); // Debug
    
    initAdminLogin();
});

function initAdminLogin() {
    const adminLoginForm = document.getElementById('adminLoginForm');
    const togglePassword = document.querySelector('.toggle-password');
    const passwordInput = document.getElementById('adminPassword');
    const adminDashboard = document.getElementById('adminDashboard');
    const loginSection = document.getElementById('loginSection');

    // Debug - vérifier que les éléments existent
    console.log('Form:', adminLoginForm);
    console.log('Toggle:', togglePassword);
    console.log('Password:', passwordInput);
    console.log('Dashboard:', adminDashboard);
    console.log('LoginSection:', loginSection);

    // Si les éléments n'existent pas, arrêter
    if (!adminLoginForm) {
        console.error('Formulaire de login non trouvé !');
        return;
    }

    // Vérifier si déjà connecté
    const isLoggedIn = sessionStorage.getItem('adminLoggedIn');
    if (isLoggedIn === 'true') {
        console.log('Déjà connecté, affichage du dashboard');
        showDashboard();
        return;
    }

    // Toggle password visibility
    if (togglePassword && passwordInput) {
        togglePassword.addEventListener('click', function() {
            const type = passwordInput.getAttribute('type') === 'password' ? 'text' : 'password';
            passwordInput.setAttribute('type', type);
            
            const icon = this.querySelector('i');
            if (icon) {
                icon.classList.toggle('fa-eye');
                icon.classList.toggle('fa-eye-slash');
            }
        });
    }

    // Login form submission
    adminLoginForm.addEventListener('submit', function(e) {
        e.preventDefault();
        console.log('Formulaire soumis');

        const emailInput = document.getElementById('adminEmail');
        const passwordInput = document.getElementById('adminPassword');
        const rememberInput = document.getElementById('rememberMe');

        if (!emailInput || !passwordInput) {
            alert('Erreur : Champs non trouvés');
            return;
        }

        const email = emailInput.value.trim();
        const password = passwordInput.value.trim();
        const rememberMe = rememberInput ? rememberInput.checked : false;

        console.log('Email:', email);
        console.log('Password:', password ? '****' : 'vide');

        // Liste des comptes admin
        const adminAccounts = [
            { email: 'admin@hylservice.ma', password: 'admin123', role: 'Super Admin' },
            { email: 'manager@hylservice.ma', password: 'manager123', role: 'Manager' },
            { email: 'staff@hylservice.ma', password: 'staff123', role: 'Staff' }
        ];

        // Vérification des identifiants
        const admin = adminAccounts.find(acc => 
            acc.email.toLowerCase() === email.toLowerCase() && 
            acc.password === password
        );

        if (admin) {
            console.log('✅ Connexion réussie!', admin.role);

            // Sauvegarder la session
            sessionStorage.setItem('adminLoggedIn', 'true');
            sessionStorage.setItem('adminEmail', email);
            sessionStorage.setItem('adminRole', admin.role);

            if (rememberMe) {
                localStorage.setItem('adminEmail', email);
            }

            // Animation de succès
            if (adminLoginForm) {
                adminLoginForm.style.animation = 'successPulse 0.5s ease';
            }

            // Afficher le dashboard
            setTimeout(() => {
                showDashboard();
                showNotification('✅ Bienvenue ' + admin.role + ' !', 'success');
            }, 500);

        } else {
            console.log('❌ Identifiants incorrects');
            
            // Animation d'erreur
            if (adminLoginForm) {
                adminLoginForm.style.animation = 'shake 0.5s ease';
                setTimeout(() => {
                    adminLoginForm.style.animation = '';
                }, 500);
            }

            showNotification('❌ Identifiants incorrects !', 'error');
        }
    });

    // Pré-remplir l'email si sauvegardé
    const savedEmail = localStorage.getItem('adminEmail');
    if (savedEmail) {
        const emailInput = document.getElementById('adminEmail');
        const rememberInput = document.getElementById('rememberMe');
        
        if (emailInput) emailInput.value = savedEmail;
        if (rememberInput) rememberInput.checked = true;
    }

    // Fonction pour afficher le dashboard
    function showDashboard() {
        const loginSection = document.getElementById('loginSection');
        const adminDashboard = document.getElementById('adminDashboard');

        console.log('Affichage du dashboard...');

        if (loginSection) {
            loginSection.style.display = 'none';
            console.log('Login section cachée');
        }

        if (adminDashboard) {
            adminDashboard.style.display = 'block';
            console.log('Dashboard affiché');
        }

        // Mettre à jour le nom de l'admin
        const adminRole = sessionStorage.getItem('adminRole');
        const adminNameElement = document.getElementById('adminName');
        
        if (adminNameElement && adminRole) {
            adminNameElement.textContent = adminRole;
        }
    }

    // Fonction pour afficher les notifications
    function showNotification(message, type) {
        const notification = document.createElement('div');
        
        const colors = {
            success: 'linear-gradient(135deg, #4CAF50, #45a049)',
            error: 'linear-gradient(135deg, #e74c3c, #c0392b)',
            info: 'linear-gradient(135deg, #2196F3, #1976D2)'
        };

        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: ${colors[type] || colors.info};
            color: white;
            padding: 1.5rem 2rem;
            border-radius: 12px;
            font-weight: 700;
            box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
            z-index: 10000;
            animation: slideInRight 0.5s ease;
            font-size: 1.1rem;
        `;
        notification.textContent = message;

        document.body.appendChild(notification);

        setTimeout(() => {
            notification.style.animation = 'slideOutRight 0.5s ease';
            setTimeout(() => {
                notification.remove();
            }, 500);
        }, 3000);
    }
}

// Fonction de déconnexion globale
function logout() {
    if (confirm('Voulez-vous vraiment vous déconnecter ?')) {
        sessionStorage.clear();
        localStorage.removeItem('adminLoggedIn');
        
        const logoutMsg = document.createElement('div');
        logoutMsg.style.cssText = `
            position: fixed;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            background: linear-gradient(135deg, #FF9800, #F57C00);
            color: white;
            padding: 2rem 3rem;
            border-radius: 16px;
            font-weight: 700;
            box-shadow: 0 20px 60px rgba(0, 0, 0, 0.5);
            z-index: 10000;
            font-size: 1.3rem;
        `;
        logoutMsg.innerHTML = '<i class="fas fa-sign-out-alt"></i> Déconnexion...';
        document.body.appendChild(logoutMsg);

        setTimeout(() => {
            window.location.reload();
        }, 1000);
    }
}

// Ajouter les animations CSS
const style = document.createElement('style');
style.textContent = `
    @keyframes shake {
        0%, 100% { transform: translateX(0); }
        25% { transform: translateX(-15px); }
        50% { transform: translateX(15px); }
        75% { transform: translateX(-15px); }
    }

    @keyframes successPulse {
        0%, 100% { transform: scale(1); }
        50% { transform: scale(1.02); box-shadow: 0 0 30px rgba(76, 175, 80, 0.5); }
    }

    @keyframes slideInRight {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }

    @keyframes slideOutRight {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

console.log('✅ Admin.js initialisé');