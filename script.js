// MOBILE NAVIGATION TOGGLE
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// CLOSE MOBILE MENU WHEN CLICKING ON A LINK
document.querySelectorAll('.nav-menu a').forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

// BACK TO TOP BUTTON FUNCTIONALITY
const backToTopButton = document.getElementById('backToTop');

window.addEventListener('scroll', () => {
    if (window.pageYOffset > 300) {
        backToTopButton.classList.add('show');
    } else {
        backToTopButton.classList.remove('show');
    }
});

backToTopButton.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// NAVBAR BACKGROUND CHANGE ON SCROLL
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 100) {
        navbar.style.backgroundColor = 'rgba(30, 30, 30, 0.95)';
        navbar.style.padding = '10px 0';
    } else {
        navbar.style.backgroundColor = 'rgba(30, 30, 30, 0.9)';
        navbar.style.padding = '15px 0';
    }
});

// SMOOTH SCROLLING FOR ANCHOR LINKS
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;
        
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            window.scrollTo({
                top: targetElement.offsetTop - 80,
                behavior: 'smooth'
            });
        }
    });
});

// ANIMATION ON SCROLL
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

// OBSERVE ELEMENTS FOR ANIMATION
document.querySelectorAll('.info-box, .timeline-content, .equipment-category, .gallery-item, .tip-card, .maps-info').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.5s, transform 0.5s';
    observer.observe(el);
});

// ADD ACTIVE CLASS TO CURRENT SECTION IN NAVIGATION
const sections = document.querySelectorAll('section');
const navLinks = document.querySelectorAll('.nav-menu a');

window.addEventListener('scroll', () => {
    let current = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        
        if (scrollY >= (sectionTop - 100)) {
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

// EQUIPMENT CHECKLIST FUNCTIONALITY
document.addEventListener('DOMContentLoaded', () => {
    const equipmentItems = document.querySelectorAll('.equipment-category li');
    
    equipmentItems.forEach(item => {
        item.addEventListener('click', () => {
            item.classList.toggle('checked');
            
            // SIMPAN STATUS KE LOCAL STORAGE
            const itemText = item.textContent;
            const isChecked = item.classList.contains('checked');
            localStorage.setItem(itemText, isChecked);
        });
    });
    
    // LOAD CHECKED STATUS DARI LOCAL STORAGE
    equipmentItems.forEach(item => {
        const itemText = item.textContent;
        const isChecked = localStorage.getItem(itemText) === 'true';
        if (isChecked) {
            item.classList.add('checked');
        }
    });
});

// GALLERY LIGHTBOX FUNCTIONALITY (OPTIONAL)
const galleryItems = document.querySelectorAll('.gallery-item');

galleryItems.forEach(item => {
    item.addEventListener('click', () => {
        const imgSrc = item.querySelector('img').src;
        const imgAlt = item.querySelector('img').alt;
        
        // BUAT LIGHTBOX
        const lightbox = document.createElement('div');
        lightbox.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0,0,0,0.8);
            display: flex;
            justify-content: center;
            align-items: center;
            z-index: 2000;
            cursor: pointer;
        `;
        
        const img = document.createElement('img');
        img.src = imgSrc;
        img.alt = imgAlt;
        img.style.cssText = `
            max-width: 90%;
            max-height: 90%;
            border-radius: 10px;
            box-shadow: 0 0 20px rgba(0,0,0,0.5);
        `;
        
        lightbox.appendChild(img);
        document.body.appendChild(lightbox);
        
        // TUTUP LIGHTBOX SAAT DIKLIK
        lightbox.addEventListener('click', () => {
            document.body.removeChild(lightbox);
        });
    });
});

// WEATHER API INTEGRATION (OPTIONAL)
async function getWeather() {
    try {
        // COORDINATES UNTUK GUNUNG BUTHAK
        const lat = -7.8893132;
        const lon = 112.4969959;
        
        // INI ADALAH CONTOH, ANDA PERLU API KEY DARI OPENWEATHERMAP
        // const response = await fetch(`https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=YOUR_API_KEY&units=metric&lang=id`);
        // const data = await response.json();
        
        // console.log('Weather data:', data);
    } catch (error) {
        console.log('Error fetching weather data:', error);
    }
}

// PANGGIL FUNGSI WEATHER SAAT HALAMAN DIMUAT
// getWeather();

// COUNTDOWN TIMER UNTUK JADWAL PENDAKIAN (OPTIONAL)
function startCountdown(targetDate) {
    const countdownElement = document.createElement('div');
    countdownElement.style.cssText = `
        position: fixed;
        bottom: 100px;
        right: 30px;
        background: var(--primary-color);
        color: white;
        padding: 15px;
        border-radius: 10px;
        box-shadow: var(--shadow);
        z-index: 999;
        font-size: 14px;
    `;
    
    document.body.appendChild(countdownElement);
    
    function updateCountdown() {
        const now = new Date().getTime();
        const distance = targetDate - now;
        
        const days = Math.floor(distance / (1000 * 60 * 60 * 24));
        const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((distance % (1000 * 60)) / 1000);
        
        countdownElement.innerHTML = `
            <strong>Menuju Pendakian:</strong><br>
            ${days} hari ${hours} jam ${minutes} menit ${seconds} detik
        `;
        
        if (distance < 0) {
            clearInterval(countdownInterval);
            countdownElement.innerHTML = "Waktu pendakian telah tiba!";
        }
    }
    
    const countdownInterval = setInterval(updateCountdown, 1000);
    updateCountdown();
}

// CONTOH PENGGUNAAN COUNTDOWN (UNCOMMENT JIKA DIPERLUKAN)
// const targetDate = new Date("2024-12-01").getTime();
// startCountdown(targetDate);