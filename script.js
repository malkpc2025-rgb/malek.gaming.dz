// ============================================
// 3D Scene Setup with Three.js
// ============================================

let scene, camera, renderer, particles = [];

function init3DScene() {
    const canvas = document.getElementById('canvas3d');

    // Scene setup
    scene = new THREE.Scene();

    // Camera setup
    camera = new THREE.PerspectiveCamera(
        75,
        window.innerWidth / window.innerHeight,
        0.1,
        1000
    );
    camera.position.z = 5;

    // Renderer setup
    renderer = new THREE.WebGLRenderer({
        canvas: canvas,
        alpha: true,
        antialias: true
    });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setClearColor(0x000000, 0);
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFShadowShadowMap;

    // Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
    scene.add(ambientLight);

    const pointLight1 = new THREE.PointLight(0x667eea, 1, 100);
    pointLight1.position.set(10, 10, 10);
    pointLight1.castShadow = true;
    scene.add(pointLight1);

    const pointLight2 = new THREE.PointLight(0xf5576c, 0.8, 100);
    pointLight2.position.set(-10, -10, 10);
    pointLight2.castShadow = true;
    scene.add(pointLight2);

    // Create particles
    createParticles();

    // Create rotating cubes
    createRotatingObjects();

    // Handle window resize
    window.addEventListener('resize', onWindowResize);

    // Start animation loop
    animate();
}

function createParticles() {
    const particleGeometry = new THREE.BufferGeometry();
    const particleCount = 500;

    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);

    for (let i = 0; i < particleCount * 3; i += 3) {
        // Position
        positions[i] = (Math.random() - 0.5) * 20;
        positions[i + 1] = (Math.random() - 0.5) * 20;
        positions[i + 2] = (Math.random() - 0.5) * 20;

        // Color
        if (Math.random() > 0.5) {
            colors[i] = 0.4 + Math.random() * 0.3;
            colors[i + 1] = 0.5 + Math.random() * 0.3;
            colors[i + 2] = 0.9 + Math.random() * 0.1;
        } else {
            colors[i] = 0.9 + Math.random() * 0.1;
            colors[i + 1] = 0.3 + Math.random() * 0.3;
            colors[i + 2] = 0.4 + Math.random() * 0.3;
        }
    }

    particleGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    particleGeometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    const particleMaterial = new THREE.PointsMaterial({
        size: 0.1,
        sizeAttenuation: true,
        vertexColors: true,
        transparent: true,
        opacity: 0.8
    });

    const particleSystem = new THREE.Points(particleGeometry, particleMaterial);
    scene.add(particleSystem);

    particles.push({
        mesh: particleSystem,
        originalPositions: positions.slice(),
        velocity: new Float32Array(particleCount * 3)
    });

    // Initialize velocities
    for (let i = 0; i < particles[0].velocity.length; i++) {
        particles[0].velocity[i] = (Math.random() - 0.5) * 0.02;
    }
}

function createRotatingObjects() {
    // Create rotating cube
    const cubeGeometry = new THREE.BoxGeometry(2, 2, 2);
    const cubeMaterial = new THREE.MeshPhongMaterial({
        color: 0x667eea,
        emissive: 0x667eea,
        emissiveIntensity: 0.3,
        shininess: 100
    });
    const cube = new THREE.Mesh(cubeGeometry, cubeMaterial);
    cube.castShadow = true;
    cube.position.set(0, 0, 0);
    scene.add(cube);

    // Create rotating torus
    const torusGeometry = new THREE.TorusGeometry(3, 0.5, 16, 100);
    const torusMaterial = new THREE.MeshPhongMaterial({
        color: 0xf5576c,
        emissive: 0xf5576c,
        emissiveIntensity: 0.2
    });
    const torus = new THREE.Mesh(torusGeometry, torusMaterial);
    torus.castShadow = true;
    torus.rotation.x = Math.PI / 4;
    scene.add(torus);

    // Create octahedron
    const octahedronGeometry = new THREE.OctahedronGeometry(2, 0);
    const octahedronMaterial = new THREE.MeshPhongMaterial({
        color: 0x764ba2,
        emissive: 0x764ba2,
        emissiveIntensity: 0.2,
        wireframe: true
    });
    const octahedron = new THREE.Mesh(octahedronGeometry, octahedronMaterial);
    octahedron.position.z = -3;
    octahedron.castShadow = true;
    scene.add(octahedron);
}

function animate() {
    requestAnimationFrame(animate);

    // Rotate objects
    scene.children.forEach(child => {
        if (child instanceof THREE.Mesh) {
            if (child.geometry instanceof THREE.BoxGeometry) {
                child.rotation.x += 0.01;
                child.rotation.y += 0.01;
            } else if (child.geometry instanceof THREE.TorusGeometry) {
                child.rotation.y += 0.005;
                child.rotation.z += 0.005;
            } else if (child.geometry instanceof THREE.OctahedronGeometry) {
                child.rotation.x += 0.015;
                child.rotation.y += 0.015;
            }
        }
    });

    // Animate particles
    if (particles.length > 0) {
        const particle = particles[0];
        const positions = particle.mesh.geometry.attributes.position.array;
        const velocity = particle.velocity;

        for (let i = 0; i < positions.length; i += 3) {
            positions[i] += velocity[i];
            positions[i + 1] += velocity[i + 1];
            positions[i + 2] += velocity[i + 2];

            // Bounce off boundaries
            if (Math.abs(positions[i]) > 10) velocity[i] *= -1;
            if (Math.abs(positions[i + 1]) > 10) velocity[i + 1] *= -1;
            if (Math.abs(positions[i + 2]) > 10) velocity[i + 2] *= -1;

            // Add slight friction
            velocity[i] *= 0.995;
            velocity[i + 1] *= 0.995;
            velocity[i + 2] *= 0.995;
        }

        particle.mesh.geometry.attributes.position.needsUpdate = true;
    }

    renderer.render(scene, camera);
}

function onWindowResize() {
    const width = window.innerWidth;
    const height = window.innerHeight;

    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    renderer.setSize(width, height);
}

// ============================================
// Navigation and Scroll Effects
// ============================================

const navLinks = document.querySelectorAll('.nav-link');
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();

        navLinks.forEach(l => l.classList.remove('active'));
        link.classList.add('active');

        const targetId = link.getAttribute('href');
        const targetSection = document.querySelector(targetId);

        if (targetSection) {
            targetSection.scrollIntoView({ behavior: 'smooth' });
        }

        navMenu.style.display = 'none';
    });
});

hamburger.addEventListener('click', () => {
    if (navMenu.style.display === 'flex') {
        navMenu.style.display = 'none';
    } else {
        navMenu.style.display = 'flex';
    }
});

// Update active nav link on scroll
window.addEventListener('scroll', () => {
    let current = '';

    const sections = document.querySelectorAll('section');
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        if (pageYOffset >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
});

// ============================================
// Load Games Data
// ============================================

let gamesData = [];

async function loadGamesData() {
    try {
        const response = await fetch('games.json');
        const data = await response.json();
        gamesData = data.games;
        console.log('تم تحميل بيانات الألعاب بنجاح', gamesData);
    } catch (error) {
        console.error('خطأ في تحميل بيانات الألعاب:', error);
    }
}

// ============================================
// Game Card Interactions
// ============================================

const gameCards = document.querySelectorAll('.game-card');
const downloadButtons = document.querySelectorAll('.download-btn');
const modal = document.getElementById('gameModal');
const closeBtn = document.querySelector('.close');

gameCards.forEach(card => {
    card.addEventListener('click', (e) => {
        if (e.target !== e.currentTarget.querySelector('.download-btn')) {
            const gameName = card.querySelector('h3').textContent;
            const rating = card.querySelector('.rating').textContent;
            const desc = card.querySelector('.game-desc').textContent;

            showGameModal(gameName, rating, desc);
        }
    });
});

downloadButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const gameCard = e.target.closest('.game-card');
        const gameId = parseInt(gameCard.getAttribute('data-game'));
        const gameName = gameCard.querySelector('h3').textContent;

        handleDownloadRedirect(gameId, gameName);
    });
});

function showGameModal(name, rating, desc) {
    const modalBody = document.getElementById('modalBody');
    modalBody.innerHTML = `
        <h2>${name}</h2>
        <p style="color: #ffd700; margin: 1rem 0;">${rating}</p>
        <p>${desc}</p>
        <p style="margin-top: 1rem; color: #667eea; font-size: 0.9rem;">
            تم تحديث المعلومات: 10 يونيو 2026
        </p>
    `;
    modal.style.display = 'block';
}

// ============================================
// Download Redirect Handler
// ============================================

function handleDownloadRedirect(gameId, gameName) {
    const game = gamesData.find(g => g.id === gameId);
    
    if (!game || !game.downloadLinks) {
        showNotification('عذراً، لا توجد روابط تحميل متاحة', 'error');
        return;
    }

    // الأولويات: Steam > Epic Games > PlayStation > Xbox > GOG
    const downloadLinks = game.downloadLinks;
    let downloadUrl = null;
    let platform = '';

    if (downloadLinks.steam) {
        downloadUrl = downloadLinks.steam;
        platform = 'Steam';
    } else if (downloadLinks.epicGames) {
        downloadUrl = downloadLinks.epicGames;
        platform = 'Epic Games';
    } else if (downloadLinks.ps) {
        downloadUrl = downloadLinks.ps;
        platform = 'PlayStation Store';
    } else if (downloadLinks.xbox) {
        downloadUrl = downloadLinks.xbox;
        platform = 'Xbox';
    } else if (downloadLinks.gog) {
        downloadUrl = downloadLinks.gog;
        platform = 'GOG';
    } else if (downloadLinks.nintendo) {
        downloadUrl = downloadLinks.nintendo;
        platform = 'Nintendo eShop';
    }

    if (downloadUrl) {
        showDownloadRedirectNotification(gameName, platform, downloadUrl);
    } else {
        showNotification('عذراً، لا توجد روابط تحميل متاحة', 'error');
    }
}

function showDownloadRedirectNotification(gameName, platform, url) {
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        bottom: 20px;
        right: 20px;
        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        color: white;
        padding: 1.5rem;
        border-radius: 10px;
        box-shadow: 0 10px 30px rgba(102, 126, 234, 0.3);
        z-index: 3000;
        animation: slideIn 0.5s ease-out;
        max-width: 350px;
        font-family: 'Segoe UI', sans-serif;
    `;
    notification.innerHTML = `
        <div style="margin-bottom: 1rem;">
            <h3 style="margin: 0 0 0.5rem 0; font-size: 1.1rem;">🎮 التوجيه إلى متجر التحميل</h3>
            <p style="margin: 0.3rem 0; font-size: 0.95rem;">${gameName}</p>
            <p style="margin: 0.3rem 0; font-size: 0.85rem; opacity: 0.9;">المنصة: <strong>${platform}</strong></p>
        </div>
        <div style="display: flex; gap: 10px;">
            <button id="confirmDownload" style="
                flex: 1;
                padding: 0.7rem;
                background: #4caf50;
                color: white;
                border: none;
                border-radius: 5px;
                cursor: pointer;
                font-weight: bold;
                transition: all 0.3s;
            ">✓ افتح الآن</button>
            <button id="cancelDownload" style="
                flex: 1;
                padding: 0.7rem;
                background: rgba(255, 255, 255, 0.2);
                color: white;
                border: 1px solid rgba(255, 255, 255, 0.3);
                border-radius: 5px;
                cursor: pointer;
                font-weight: bold;
                transition: all 0.3s;
            ">✕ إلغاء</button>
        </div>
    `;

    document.body.appendChild(notification);

    const confirmBtn = notification.querySelector('#confirmDownload');
    const cancelBtn = notification.querySelector('#cancelDownload');

    confirmBtn.addEventListener('mouseover', () => {
        confirmBtn.style.background = '#45a049';
        confirmBtn.style.transform = 'scale(1.05)';
    });
    confirmBtn.addEventListener('mouseout', () => {
        confirmBtn.style.background = '#4caf50';
        confirmBtn.style.transform = 'scale(1)';
    });

    confirmBtn.addEventListener('click', () => {
        window.open(url, '_blank');
        removeNotification(notification);
    });

    cancelBtn.addEventListener('click', () => {
        removeNotification(notification);
    });

    // إغلاق تلقائي بعد 10 ثوان
    setTimeout(() => {
        if (notification.parentNode) {
            removeNotification(notification);
        }
    }, 10000);
}

function removeNotification(notification) {
    notification.style.animation = 'slideOut 0.5s ease-out';
    setTimeout(() => {
        if (notification.parentNode) {
            notification.remove();
        }
    }, 500);
}

closeBtn.addEventListener('click', () => {
    modal.style.display = 'none';
});

window.addEventListener('click', (e) => {
    if (e.target === modal) {
        modal.style.display = 'none';
    }
});

// ============================================
// Contact Form Handler
// ============================================

const contactForm = document.getElementById('contactForm');

contactForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const subject = document.getElementById('subject').value;
    const message = document.getElementById('message').value;

    if (!name || !email || !subject || !message) {
        showNotification('الرجاء ملء جميع الحقول', 'error');
        return;
    }

    if (!validateEmail(email)) {
        showNotification('البريد الإلكتروني غير صحيح', 'error');
        return;
    }

    // Simulate form submission
    const submitBtn = contactForm.querySelector('.submit-btn');
    const originalText = submitBtn.textContent;
    submitBtn.textContent = 'جاري الإرسال...';
    submitBtn.disabled = true;

    setTimeout(() => {
        showNotification('تم إرسال رسالتك بنجاح! سنرد عليك قريباً', 'success');
        contactForm.reset();
        submitBtn.textContent = originalText;
        submitBtn.disabled = false;
    }, 1500);
});

function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

function showNotification(message, type) {
    const notification = document.createElement('div');
    const bgColor = type === 'success' ? '#667eea' : '#f5576c';

    notification.style.cssText = `
        position: fixed;
        top: 100px;
        left: 50%;
        transform: translateX(-50%);
        background: ${bgColor};
        color: white;
        padding: 1rem 2rem;
        border-radius: 10px;
        box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
        z-index: 3000;
        animation: slideDown 0.5s ease-out;
        max-width: 90%;
    `;
    notification.textContent = message;

    document.body.appendChild(notification);

    setTimeout(() => {
        notification.style.animation = 'slideUp 0.5s ease-out';
        setTimeout(() => notification.remove(), 500);
    }, 3000);
}

// ============================================
// Add animations to CSS for notifications
// ============================================

const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            opacity: 0;
            transform: translateX(50px);
        }
        to {
            opacity: 1;
            transform: translateX(0);
        }
    }
    
    @keyframes slideOut {
        from {
            opacity: 1;
            transform: translateX(0);
        }
        to {
            opacity: 0;
            transform: translateX(50px);
        }
    }
    
    @keyframes slideDown {
        from {
            opacity: 0;
            transform: translateX(-50%) translateY(-30px);
        }
        to {
            opacity: 1;
            transform: translateX(-50%) translateY(0);
        }
    }
    
    @keyframes slideUp {
        from {
            opacity: 1;
            transform: translateX(-50%) translateY(0);
        }
        to {
            opacity: 0;
            transform: translateX(-50%) translateY(-30px);
        }
    }
`;
document.head.appendChild(style);

// ============================================
// Smooth scroll and mouse effects
// ============================================

document.addEventListener('mousemove', (e) => {
    const x = (e.clientX / window.innerWidth) * 2 - 1;
    const y = -(e.clientY / window.innerHeight) * 2 + 1;

    if (scene) {
        scene.rotation.x = y * 0.05;
        scene.rotation.y = x * 0.05;
    }
});

// ============================================
// Initialize on page load
// ============================================

window.addEventListener('DOMContentLoaded', () => {
    loadGamesData();
    init3DScene();

    // Fade in animations on scroll
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    document.querySelectorAll('.game-card, .review-card, .news-card, .download-method').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'all 0.6s ease-out';
        observer.observe(el);
    });
});

// Performance optimization - disable animations on low-end devices
if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    document.documentElement.style.setProperty('--transition', 'all 0.1s');
}

// ============================================
// Auto-Redirect Download Links
// ============================================

document.querySelectorAll('.download-link').forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const url = link.getAttribute('href');
        if (url) {
            window.open(url, '_blank');
        }
    });
});
