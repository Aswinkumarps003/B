// ============================================
// LENXY'S BIRTHDAY WEBSITE - INTERACTIVE SCRIPT
// ============================================

// Image data with funny notes
const imageData = [
    { src: 'images/dbf77331-8189-43cb-a71e-deb8be5c7554.jpg', note: 'Look at that smile! 😄' },
    { src: 'images/WhatsApp Image 2025-11-07 at 7.15.27 PM.jpeg', note: 'Absolutely stunning! ✨' },
    { src: 'images/WhatsApp Image 2025-11-07 at 7.15.29 PM (1).jpeg', note: 'Queen energy! 👑' },
    { src: 'images/WhatsApp Image 2025-11-07 at 7.15.29 PM.jpeg', note: 'Too beautiful! 💫' },
    { src: 'images/WhatsApp Image 2025-11-07 at 7.15.30 PM (1).jpeg', note: 'Gorgeous as always! 🌟' },
    { src: 'images/WhatsApp Image 2025-11-07 at 7.15.30 PM.jpeg', note: 'Radiant beauty! ☀️' },
    { src: 'images/WhatsApp Image 2025-11-07 at 7.15.31 PM (1).jpeg', note: 'Perfection! 💎' },
    { src: 'images/WhatsApp Image 2025-11-07 at 7.15.31 PM.jpeg', note: 'Absolutely amazing! 🎯' }
];

// Funny notes for random images
const funnyNotes = [
    'Look at you! 😍',
    'So beautiful! ✨',
    'Stunning! 💫',
    'Gorgeous! 🌟',
    'Amazing! 💎',
    'Perfect! 🎯',
    'Queen! 👑',
    'Radiant! ☀️',
    'Beautiful! 💖',
    'Wow! 😮',
    'Incredible! 🚀',
    'Fantastic! 🎉'
];

// Wait for DOM to load
document.addEventListener('DOMContentLoaded', function() {
    initScrollAnimations();
    initAgeButton();
    initMusicButton();
    initGallery();
    initBlowCandle();
    initRandomImages();
    initInteractiveButtons();
    initFloatingName();
    initConfetti();
});

// ============================================
// SCROLL ANIMATIONS
// ============================================

function initScrollAnimations() {
    const reveals = document.querySelectorAll('.reveal');
    
    const revealOnScroll = () => {
        reveals.forEach(element => {
            const windowHeight = window.innerHeight;
            const elementTop = element.getBoundingClientRect().top;
            const elementVisible = 150;
            
            if (elementTop < windowHeight - elementVisible) {
                element.classList.add('active');
            }
        });
    };
    
    window.addEventListener('scroll', revealOnScroll);
    revealOnScroll(); // Check on load
}

// ============================================
// AGE BUTTON - "Click to Get Older"
// ============================================

function initAgeButton() {
    const ageButton = document.getElementById('age-button');
    const ageDisplay = document.getElementById('age-display');
    
    if (ageButton && ageDisplay) {
        ageButton.addEventListener('click', function() {
            // Add shake animation
            ageDisplay.classList.add('shake');
            
            // Change age to 84 temporarily
            ageDisplay.textContent = '84';
            ageDisplay.style.color = '#ff6b6b';
            ageDisplay.style.transform = 'scale(1.5)';
            
            // Change button text
            const btnText = ageButton.querySelector('.btn-text');
            if (btnText) {
                btnText.textContent = 'Oops! Too Old! 😱';
            }
            
            // After 1.5 seconds, snap back
            setTimeout(() => {
                ageDisplay.textContent = '24';
                ageDisplay.style.color = '';
                ageDisplay.style.transform = '';
                ageDisplay.classList.remove('shake');
                
                if (btnText) {
                    btnText.textContent = 'Click to Get Older! 👵';
                }
                
                // Add celebration effect
                createCelebrationEffect(ageButton);
            }, 1500);
        });
    }
}

// ============================================
// MUSIC BUTTON
// ============================================

function initMusicButton() {
    const musicButton = document.getElementById('music-button');
    const audio = document.getElementById('birthday-audio');
    let isPlaying = false;
    
    if (musicButton && audio) {
        musicButton.addEventListener('click', function() {
            if (!isPlaying) {
                audio.play().catch(err => {
                    console.log('Audio play failed:', err);
                    alert('Click anywhere on the page first to enable audio!');
                });
                isPlaying = true;
                const btnText = musicButton.querySelector('.btn-text');
                if (btnText) {
                    btnText.textContent = '🔇 Stop Music';
                }
            } else {
                audio.pause();
                audio.currentTime = 0;
                isPlaying = false;
                const btnText = musicButton.querySelector('.btn-text');
                if (btnText) {
                    btnText.textContent = '🎵 Play Birthday Tune';
                }
            }
        });
    }
}

// ============================================
// GALLERY - LOAD IMAGES WITH FUNNY NOTES
// ============================================

function initGallery() {
    const galleryGrid = document.getElementById('gallery-grid');
    
    if (!galleryGrid) return;
    
    // Shuffle images for variety
    const shuffledImages = [...imageData].sort(() => Math.random() - 0.5);
    
    shuffledImages.forEach((imgData, index) => {
        const galleryItem = document.createElement('div');
        galleryItem.className = 'gallery-item reveal';
        
        const wrapper = document.createElement('div');
        wrapper.className = 'gallery-image-wrapper';
        
        const img = document.createElement('img');
        img.src = imgData.src;
        img.alt = `Lenxy Photo ${index + 1}`;
        img.className = 'gallery-image';
        img.onerror = function() {
            this.style.display = 'none';
        };
        
        const overlay = document.createElement('div');
        overlay.className = 'image-overlay';
        overlay.innerHTML = `<span class="overlay-text">Beautiful! ✨</span>`;
        
        const note = document.createElement('div');
        note.className = 'gallery-item-note';
        note.textContent = imgData.note;
        
        wrapper.appendChild(img);
        wrapper.appendChild(overlay);
        galleryItem.appendChild(wrapper);
        galleryItem.appendChild(note);
        
        // Add click interaction
        galleryItem.addEventListener('click', function() {
            this.style.transform = 'scale(0.95)';
            setTimeout(() => {
                this.style.transform = '';
            }, 200);
            createSparkles(this);
        });
        
        galleryGrid.appendChild(galleryItem);
    });
}

// ============================================
// BLOW CANDLE FUNCTION
// ============================================

function initBlowCandle() {
    const blowBtn = document.getElementById('blow-candle-btn');
    const blowMessage = document.getElementById('blow-message');
    const flames = document.querySelectorAll('.flame');
    
    if (blowBtn && flames.length > 0) {
        let candlesBlown = false;
        
        blowBtn.addEventListener('click', function() {
            if (candlesBlown) return;
            
            candlesBlown = true;
            
            // Blow out each candle with delay
            flames.forEach((flame, index) => {
                setTimeout(() => {
                    flame.classList.add('blown');
                    // Create smoke effect
                    createSmoke(flame);
                }, index * 200);
            });
            
            // Launch confetti after all candles are blown
            setTimeout(() => {
                if (window.launchConfetti) {
                    window.launchConfetti();
                }
                
                // Show message
                if (blowMessage) {
                    blowMessage.classList.add('show');
                }
                
                // Update button
                const btnText = blowBtn.querySelector('.btn-text');
                if (btnText) {
                    btnText.textContent = '🎉 Candles Blown! 🎉';
                }
                blowBtn.style.opacity = '0.5';
                blowBtn.style.cursor = 'not-allowed';
            }, flames.length * 200 + 500);
        });
    }
}

function createSmoke(element) {
    const rect = element.getBoundingClientRect();
    for (let i = 0; i < 5; i++) {
        setTimeout(() => {
            const smoke = document.createElement('div');
            smoke.style.position = 'fixed';
            smoke.style.left = (rect.left + rect.width / 2) + 'px';
            smoke.style.top = (rect.top) + 'px';
            smoke.style.width = '10px';
            smoke.style.height = '10px';
            smoke.style.background = 'rgba(200, 200, 200, 0.6)';
            smoke.style.borderRadius = '50%';
            smoke.style.pointerEvents = 'none';
            smoke.style.zIndex = '10000';
            smoke.style.animation = 'smoke-rise 2s ease-out forwards';
            document.body.appendChild(smoke);
            
            setTimeout(() => smoke.remove(), 2000);
        }, i * 100);
    }
    
    // Add smoke animation if not exists
    if (!document.getElementById('smoke-keyframes')) {
        const style = document.createElement('style');
        style.id = 'smoke-keyframes';
        style.textContent = `
            @keyframes smoke-rise {
                0% {
                    opacity: 0.6;
                    transform: translateY(0) scale(1);
                }
                100% {
                    opacity: 0;
                    transform: translateY(-100px) scale(2);
                }
            }
        `;
        document.head.appendChild(style);
    }
}

// ============================================
// RANDOM IMAGES THROUGHOUT WEBSITE
// ============================================

function initRandomImages() {
    const container = document.getElementById('random-images-container');
    if (!container) return;
    
    // Place 4-6 random images
    const numImages = Math.floor(Math.random() * 3) + 4; // 4-6 images
    const usedImages = [];
    
    for (let i = 0; i < numImages; i++) {
        setTimeout(() => {
            // Get random image
            let randomImg;
            do {
                randomImg = imageData[Math.floor(Math.random() * imageData.length)];
            } while (usedImages.includes(randomImg.src) && usedImages.length < imageData.length);
            
            usedImages.push(randomImg.src);
            
            // Create image element
            const imgWrapper = document.createElement('div');
            imgWrapper.style.position = 'fixed';
            imgWrapper.style.zIndex = '50';
            
            const img = document.createElement('img');
            img.src = randomImg.src;
            img.className = 'random-image';
            img.onerror = function() {
                this.parentElement.remove();
            };
            
            // Random position
            const maxX = window.innerWidth - 200;
            const maxY = window.innerHeight * 3; // Cover scrollable area
            const x = Math.random() * maxX;
            const y = Math.random() * maxY + window.innerHeight; // Start below viewport
            
            imgWrapper.style.left = x + 'px';
            imgWrapper.style.top = y + 'px';
            
            // Add funny note
            const note = document.createElement('div');
            note.className = 'random-image-note';
            note.textContent = funnyNotes[Math.floor(Math.random() * funnyNotes.length)];
            imgWrapper.appendChild(img);
            imgWrapper.appendChild(note);
            
            container.appendChild(imgWrapper);
            
            // Show note on hover
            imgWrapper.addEventListener('mouseenter', function() {
                note.style.opacity = '1';
            });
            
            imgWrapper.addEventListener('mouseleave', function() {
                note.style.opacity = '0.7';
            });
            
            // Add click interaction
            img.addEventListener('click', function() {
                createSparkles(this);
                this.style.transform = 'scale(1.5) rotate(360deg)';
                setTimeout(() => {
                    this.style.transform = '';
                }, 500);
            });
            
            // Store initial position for parallax
            const initialY = y;
            let scrollHandler = function() {
                const scrollOffset = window.scrollY;
                imgWrapper.style.top = (initialY - scrollOffset * 0.3) + 'px'; // Parallax effect
            };
            window.addEventListener('scroll', scrollHandler);
        }, i * 500); // Stagger appearance
    }
}

// ============================================
// INTERACTIVE BUTTONS
// ============================================

function initInteractiveButtons() {
    const confettiBtn = document.getElementById('confetti-btn');
    const danceBtn = document.getElementById('dance-btn');
    const glowBtn = document.getElementById('glow-btn');
    const surpriseBtn = document.getElementById('surprise-btn');
    const funDisplay = document.getElementById('fun-display');
    
    // Confetti Button
    if (confettiBtn) {
        confettiBtn.addEventListener('click', function() {
            launchConfetti();
            updateFunDisplay('🎊 Confetti launched! Happy Birthday! 🎊', funDisplay);
        });
    }
    
    // Dance Button
    if (danceBtn) {
        danceBtn.addEventListener('click', function() {
            makeItDance();
            updateFunDisplay('💃 Everything is dancing now! 💃', funDisplay);
        });
    }
    
    // Glow Button
    if (glowBtn) {
        glowBtn.addEventListener('click', function() {
            activateGlowMode();
            updateFunDisplay('✨ GLOW MODE ACTIVATED! ✨', funDisplay);
        });
    }
    
    // Surprise Button
    if (surpriseBtn) {
        surpriseBtn.addEventListener('click', function() {
            showSurprise();
            updateFunDisplay('🎁 SURPRISE! You\'re amazing, Lindsy! 🎁', funDisplay);
        });
    }
}

function updateFunDisplay(message, display) {
    if (display) {
        display.innerHTML = `<p class="fun-message">${message}</p>`;
        display.classList.add('active');
        setTimeout(() => {
            display.classList.remove('active');
        }, 3000);
    }
}

// ============================================
// FLOATING NAME DRAGGABLE
// ============================================

function initFloatingName() {
    const floatingName = document.getElementById('floating-name');
    
    if (floatingName) {
        let isDragging = false;
        let currentX;
        let currentY;
        let initialX;
        let initialY;
        let xOffset = 0;
        let yOffset = 0;
        
        floatingName.addEventListener('mousedown', dragStart);
        floatingName.addEventListener('touchstart', dragStart);
        
        document.addEventListener('mousemove', drag);
        document.addEventListener('touchmove', drag);
        
        document.addEventListener('mouseup', dragEnd);
        document.addEventListener('touchend', dragEnd);
        
        function dragStart(e) {
            if (e.type === 'touchstart') {
                initialX = e.touches[0].clientX - xOffset;
                initialY = e.touches[0].clientY - yOffset;
            } else {
                initialX = e.clientX - xOffset;
                initialY = e.clientY - yOffset;
            }
            
            if (e.target === floatingName || floatingName.contains(e.target)) {
                isDragging = true;
                floatingName.classList.add('dragging');
            }
        }
        
        function drag(e) {
            if (isDragging) {
                e.preventDefault();
                
                if (e.type === 'touchmove') {
                    currentX = e.touches[0].clientX - initialX;
                    currentY = e.touches[0].clientY - initialY;
                } else {
                    currentX = e.clientX - initialX;
                    currentY = e.clientY - initialY;
                }
                
                xOffset = currentX;
                yOffset = currentY;
                
                setTranslate(currentX, currentY, floatingName);
            }
        }
        
        function dragEnd() {
            initialX = currentX;
            initialY = currentY;
            isDragging = false;
            floatingName.classList.remove('dragging');
        }
        
        function setTranslate(xPos, yPos, el) {
            el.style.transform = `translate3d(${xPos}px, ${yPos}px, 0)`;
        }
    }
}

// ============================================
// CONFETTI SYSTEM
// ============================================

function initConfetti() {
    const canvas = document.getElementById('confetti-canvas');
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    
    window.addEventListener('resize', () => {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    });
    
    window.launchConfetti = function() {
        const confettiCount = 200;
        const confetti = [];
        
        for (let i = 0; i < confettiCount; i++) {
            confetti.push({
                x: Math.random() * canvas.width,
                y: -10,
                width: Math.random() * 10 + 5,
                height: Math.random() * 10 + 5,
                speed: Math.random() * 3 + 2,
                rotation: Math.random() * 360,
                rotationSpeed: Math.random() * 10 - 5,
                color: getRandomColor()
            });
        }
        
        function getRandomColor() {
            const colors = ['#87CEEB', '#ffffff', '#6BB6D6', '#B0E0E6'];
            return colors[Math.floor(Math.random() * colors.length)];
        }
        
        function animate() {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            
            confetti.forEach((particle, index) => {
                ctx.save();
                ctx.translate(particle.x, particle.y);
                ctx.rotate(particle.rotation * Math.PI / 180);
                ctx.fillStyle = particle.color;
                ctx.fillRect(-particle.width / 2, -particle.height / 2, particle.width, particle.height);
                ctx.restore();
                
                particle.y += particle.speed;
                particle.x += Math.sin(particle.y * 0.01) * 2;
                particle.rotation += particle.rotationSpeed;
                
                if (particle.y > canvas.height) {
                    confetti.splice(index, 1);
                }
            });
            
            if (confetti.length > 0) {
                requestAnimationFrame(animate);
            }
        }
        
        animate();
    };
}

// ============================================
// SPECIAL EFFECTS
// ============================================

function createCelebrationEffect(element) {
    const emojis = ['🎉', '🎊', '🎈', '🎂', '✨', '🌟'];
    for (let i = 0; i < 10; i++) {
        setTimeout(() => {
            const emoji = document.createElement('div');
            emoji.textContent = emojis[Math.floor(Math.random() * emojis.length)];
            emoji.style.position = 'absolute';
            emoji.style.left = element.getBoundingClientRect().left + 'px';
            emoji.style.top = element.getBoundingClientRect().top + 'px';
            emoji.style.fontSize = '2rem';
            emoji.style.pointerEvents = 'none';
            emoji.style.zIndex = '10000';
            emoji.style.animation = 'float-away 2s ease-out forwards';
            document.body.appendChild(emoji);
            
            setTimeout(() => emoji.remove(), 2000);
        }, i * 100);
    }
}

function createSparkles(element) {
    for (let i = 0; i < 20; i++) {
        setTimeout(() => {
            const sparkle = document.createElement('div');
            sparkle.textContent = '✨';
            sparkle.style.position = 'absolute';
            const rect = element.getBoundingClientRect();
            sparkle.style.left = (rect.left + Math.random() * rect.width) + 'px';
            sparkle.style.top = (rect.top + Math.random() * rect.height) + 'px';
            sparkle.style.fontSize = '1.5rem';
            sparkle.style.pointerEvents = 'none';
            sparkle.style.zIndex = '10000';
            sparkle.style.animation = 'sparkle-fade 1s ease-out forwards';
            document.body.appendChild(sparkle);
            
            setTimeout(() => sparkle.remove(), 1000);
        }, i * 50);
    }
}

function makeItDance() {
    const elements = document.querySelectorAll('.hero-title, .main-name, .section-title');
    elements.forEach(el => {
        el.style.animation = 'dance 0.5s ease-in-out 5';
    });
    
    // Add dance keyframes dynamically
    if (!document.getElementById('dance-keyframes')) {
        const style = document.createElement('style');
        style.id = 'dance-keyframes';
        style.textContent = `
            @keyframes dance {
                0%, 100% { transform: rotate(0deg) translateY(0); }
                25% { transform: rotate(-5deg) translateY(-10px); }
                50% { transform: rotate(5deg) translateY(10px); }
                75% { transform: rotate(-5deg) translateY(-10px); }
            }
            @keyframes float-away {
                to {
                    transform: translateY(-100px) rotate(360deg);
                    opacity: 0;
                }
            }
            @keyframes sparkle-fade {
                to {
                    transform: scale(0) rotate(360deg);
                    opacity: 0;
                }
            }
        `;
        document.head.appendChild(style);
    }
}

function activateGlowMode() {
    document.body.style.animation = 'glow-pulse-body 2s ease-in-out infinite';
    
    // Add glow keyframes
    if (!document.getElementById('glow-keyframes')) {
        const style = document.createElement('style');
        style.id = 'glow-keyframes';
        style.textContent = `
            @keyframes glow-pulse-body {
                0%, 100% { 
                    box-shadow: inset 0 0 100px rgba(135, 206, 235, 0.1);
                }
                50% { 
                    box-shadow: inset 0 0 200px rgba(135, 206, 235, 0.3);
                }
            }
        `;
        document.head.appendChild(style);
    }
    
    setTimeout(() => {
        document.body.style.animation = '';
    }, 5000);
}

function showSurprise() {
    launchConfetti();
    
    // Create a surprise message
    const surprise = document.createElement('div');
    surprise.innerHTML = `
        <div style="
            position: fixed;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            background: rgba(0, 0, 0, 0.9);
            border: 3px solid #87CEEB;
            border-radius: 20px;
            padding: 40px;
            z-index: 10001;
            text-align: center;
            animation: surprise-pop 0.5s ease-out;
        ">
            <h2 style="color: #87CEEB; font-size: 2.5rem; margin-bottom: 20px;">🎁 SURPRISE! 🎁</h2>
            <p style="color: white; font-size: 1.5rem; margin-bottom: 15px;">You're absolutely amazing, Lindsy!</p>
            <p style="color: #87CEEB; font-size: 1.2rem;">Hope your 24th year is filled with joy! ✨</p>
            <button onclick="this.parentElement.remove()" style="
                margin-top: 20px;
                padding: 10px 30px;
                background: #87CEEB;
                color: black;
                border: none;
                border-radius: 25px;
                font-size: 1rem;
                font-weight: 600;
                cursor: pointer;
            ">Close</button>
        </div>
    `;
    
    // Add surprise pop animation
    if (!document.getElementById('surprise-keyframes')) {
        const style = document.createElement('style');
        style.id = 'surprise-keyframes';
        style.textContent = `
            @keyframes surprise-pop {
                0% { transform: translate(-50%, -50%) scale(0); opacity: 0; }
                50% { transform: translate(-50%, -50%) scale(1.1); }
                100% { transform: translate(-50%, -50%) scale(1); opacity: 1; }
            }
        `;
        document.head.appendChild(style);
    }
    
    document.body.appendChild(surprise);
    
    setTimeout(() => {
        if (surprise.parentElement) {
            surprise.remove();
        }
    }, 5000);
}

// Enable audio on first user interaction
document.addEventListener('click', function enableAudio() {
    const audio = document.getElementById('birthday-audio');
    if (audio) {
        audio.play().catch(() => {});
        audio.pause();
        audio.currentTime = 0;
    }
    document.removeEventListener('click', enableAudio);
}, { once: true });
