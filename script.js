// SoundSense Interactive JavaScript

// Audio Context for sound generation
let audioContext;
let oscillator;
let gainNode;

// Initialize audio context
function initAudioContext() {
    if (!audioContext) {
        audioContext = new (window.AudioContext || window.webkitAudioContext)();
    }
}

// Play intro sound
function playIntroSound() {
    initAudioContext();

    if (audioContext.state === 'suspended') {
        audioContext.resume();
    }

    // Create a pleasant intro melody
    const frequencies = [523.25, 587.33, 659.25, 698.46]; // C5, D5, E5, F5
    let currentNote = 0;

    function playNote() {
        if (currentNote < frequencies.length) {
            const oscillator = audioContext.createOscillator();
            const gainNode = audioContext.createGain();

            oscillator.connect(gainNode);
            gainNode.connect(audioContext.destination);

            oscillator.frequency.setValueAtTime(frequencies[currentNote], audioContext.currentTime);
            oscillator.type = 'sine';

            gainNode.gain.setValueAtTime(0, audioContext.currentTime);
            gainNode.gain.linearRampToValueAtTime(0.3, audioContext.currentTime + 0.1);
            gainNode.gain.linearRampToValueAtTime(0, audioContext.currentTime + 0.5);

            oscillator.start(audioContext.currentTime);
            oscillator.stop(audioContext.currentTime + 0.5);

            currentNote++;
            setTimeout(playNote, 200);
        }
    }

    playNote();
}

// Play tone with specific frequency
function playTone() {
    initAudioContext();

    if (audioContext.state === 'suspended') {
        audioContext.resume();
    }

    const frequency = parseFloat(document.getElementById('frequency').value);

    if (oscillator) {
        oscillator.stop();
    }

    oscillator = audioContext.createOscillator();
    gainNode = audioContext.createGain();

    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);

    oscillator.frequency.setValueAtTime(frequency, audioContext.currentTime);
    oscillator.type = 'sine';

    gainNode.gain.setValueAtTime(0, audioContext.currentTime);
    gainNode.gain.linearRampToValueAtTime(0.2, audioContext.currentTime + 0.1);

    oscillator.start(audioContext.currentTime);

    // Stop after 2 seconds
    setTimeout(() => {
        if (oscillator) {
            gainNode.gain.linearRampToValueAtTime(0, audioContext.currentTime + 0.5);
            oscillator.stop(audioContext.currentTime + 0.5);
        }
    }, 2000);
}

// Update frequency display
function updateFrequency(value) {
    document.getElementById('freq-value').textContent = value;
}

// Stop current tone
function stopTone() {
    if (oscillator) {
        oscillator.stop();
        oscillator = null;
    }
}

// Smooth scrolling to sections
function scrollToSection(sectionId) {
    const element = document.getElementById(sectionId);
    if (element) {
        element.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    }
}

// Mobile navigation toggle
function toggleMobileMenu() {
    const navMenu = document.querySelector('.nav-menu');
    const hamburger = document.querySelector('.hamburger');

    navMenu.classList.toggle('active');
    hamburger.classList.toggle('active');
}

// Close mobile menu when clicking on a link
function closeMobileMenu() {
    const navMenu = document.querySelector('.nav-menu');
    const hamburger = document.querySelector('.hamburger');

    navMenu.classList.remove('active');
    hamburger.classList.remove('active');
}

// Update active navigation link based on scroll position
function updateActiveNavLink() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');

    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (window.scrollY >= (sectionTop - 200)) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
}

// Animate elements on scroll
function animateOnScroll() {
    const elements = document.querySelectorAll('.content-section, .video-container, .interactive-demo');

    elements.forEach(element => {
        const elementTop = element.getBoundingClientRect().top;
        const elementVisible = 150;

        if (elementTop < window.innerHeight - elementVisible) {
            element.style.opacity = '1';
            element.style.transform = 'translateY(0)';
        }
    });
}

// Initialize waveform visualization (simplified for static images)
function initWaveformVisualization() {
    // Waveform visualization is now handled by static images
    // This function is kept for compatibility but does nothing
    console.log('Waveform visualization initialized with static images');
}

// Initialize mixer controls
function initMixerControls() {
    const volumeSliders = document.querySelectorAll('.volume-slider');

    volumeSliders.forEach(slider => {
        slider.addEventListener('input', function () {
            // Visual feedback for slider movement
            this.style.background = `linear-gradient(to right, #4a90e2 0%, #4a90e2 ${this.value}%, #ddd ${this.value}%, #ddd 100%)`;
        });
    });
}

// Add sound effects to buttons
function addButtonSoundEffects() {
    const buttons = document.querySelectorAll('.btn');

    buttons.forEach(button => {
        button.addEventListener('click', function () {
            // Create a short click sound
            initAudioContext();

            if (audioContext.state === 'suspended') {
                audioContext.resume();
            }

            const oscillator = audioContext.createOscillator();
            const gainNode = audioContext.createGain();

            oscillator.connect(gainNode);
            gainNode.connect(audioContext.destination);

            oscillator.frequency.setValueAtTime(800, audioContext.currentTime);
            oscillator.type = 'sine';

            gainNode.gain.setValueAtTime(0, audioContext.currentTime);
            gainNode.gain.linearRampToValueAtTime(0.1, audioContext.currentTime + 0.01);
            gainNode.gain.linearRampToValueAtTime(0, audioContext.currentTime + 0.1);

            oscillator.start(audioContext.currentTime);
            oscillator.stop(audioContext.currentTime + 0.1);
        });
    });
}

// Initialize video error handling
function initVideoHandling() {
    const videos = document.querySelectorAll('video');

    videos.forEach((video, index) => {
        // Add error handling
        video.addEventListener('error', function (e) {
            console.error(`خطأ في تحميل الفيديو ${index + 1}:`, e);
            const errorDiv = document.createElement('div');
            errorDiv.className = 'video-error';
            errorDiv.innerHTML = `
                <div style="background: #ff6b6b; color: white; padding: 20px; border-radius: 10px; text-align: center;">
                    <h4>خطأ في تحميل الفيديو</h4>
                    <p>لا يمكن تشغيل هذا الفيديو. تأكد من أن الملف موجود وأن المتصفح يدعم تنسيق MP4.</p>
                    <a href="${video.querySelector('source').src}" download style="color: white; text-decoration: underline;">
                        اضغط هنا لتحميل الفيديو
                    </a>
                </div>
            `;
            video.parentNode.replaceChild(errorDiv, video);
        });

        // Add loading indicator
        video.addEventListener('loadstart', function () {
            console.log(`بدء تحميل الفيديو ${index + 1}`);
        });

        video.addEventListener('canplay', function () {
            console.log(`الفيديو ${index + 1} جاهز للتشغيل`);
        });

        // Add keyboard controls for better accessibility
        video.addEventListener('keydown', function (e) {
            if (e.code === 'Space') {
                e.preventDefault();
                if (video.paused) {
                    video.play().catch(e => console.error('خطأ في تشغيل الفيديو:', e));
                } else {
                    video.pause();
                }
            }
        });

        // Add focus styling
        video.addEventListener('focus', function () {
            this.style.outline = '3px solid #4a90e2';
        });

        video.addEventListener('blur', function () {
            this.style.outline = 'none';
        });
    });
}

// Initialize everything when DOM is loaded
document.addEventListener('DOMContentLoaded', function () {
    // Initialize all components
    initWaveformVisualization();
    initMixerControls();
    addButtonSoundEffects();
    initVideoHandling();

    // Set initial styles for animations
    const elements = document.querySelectorAll('.content-section, .video-container, .interactive-demo');
    elements.forEach(element => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(30px)';
        element.style.transition = 'opacity 0.8s ease-out, transform 0.8s ease-out';
    });

    // Show first section immediately
    const heroSection = document.querySelector('.hero-section');
    if (heroSection) {
        heroSection.style.opacity = '1';
        heroSection.style.transform = 'translateY(0)';
    }

    // Add event listeners
    window.addEventListener('scroll', function () {
        updateActiveNavLink();
        animateOnScroll();
    });

    // Mobile menu toggle
    const hamburger = document.querySelector('.hamburger');
    if (hamburger) {
        hamburger.addEventListener('click', toggleMobileMenu);
    }

    // Close mobile menu when clicking on links
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            scrollToSection(targetId);
            closeMobileMenu();
        });
    });

    // Add keyboard navigation
    document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape') {
            closeMobileMenu();
            stopTone();
        }
    });

    // Initialize scroll animations
    animateOnScroll();
});

// Add CSS for mobile menu animation
const style = document.createElement('style');
style.textContent = `
    .nav-menu {
        transition: left 0.3s ease;
    }
    
    .hamburger.active .bar:nth-child(2) {
        opacity: 0;
    }
    
    .hamburger.active .bar:nth-child(1) {
        transform: translateY(8px) rotate(45deg);
    }
    
    .hamburger.active .bar:nth-child(3) {
        transform: translateY(-8px) rotate(-45deg);
    }
    
    @keyframes wave-animation {
        0%, 100% { 
            transform: scaleX(0.3); 
            opacity: 0.5; 
        }
        50% { 
            transform: scaleX(1); 
            opacity: 1; 
        }
    }
`;
document.head.appendChild(style);
