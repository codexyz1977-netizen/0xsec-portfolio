// Global variables
let matrixCanvas, matrixCtx;
let matrixDrops = [];
let isTyping = false;

// Initialize everything when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    initMatrixRain();
    initTypingAnimations();
    initScrollAnimations();
    initNavigation();
    initContactForm();
    animateCounters();
});

// Matrix Rain Effect
function initMatrixRain() {
    matrixCanvas = document.getElementById('matrix-rain');
    matrixCtx = matrixCanvas.getContext('2d');
    
    // Set canvas size
    function resizeCanvas() {
        matrixCanvas.width = window.innerWidth;
        matrixCanvas.height = window.innerHeight;
        
        // Initialize drops array
        const columns = matrixCanvas.width / 20;
        matrixDrops.length = 0;
        for (let i = 0; i < columns; i++) {
            matrixDrops[i] = Math.random() * matrixCanvas.height;
        }
    }
    
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);
    
    // Matrix characters
    const matrixChars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%^&*()_+-=[]{}|;:,.<>?";
    
    function drawMatrix() {
        // Semi-transparent black background for fade effect
        matrixCtx.fillStyle = 'rgba(0, 0, 0, 0.05)';
        matrixCtx.fillRect(0, 0, matrixCanvas.width, matrixCanvas.height);
        
        // Green text
        matrixCtx.fillStyle = '#00ff00';
        matrixCtx.font = '15px monospace';
        
        for (let i = 0; i < matrixDrops.length; i++) {
            // Random character
            const char = matrixChars[Math.floor(Math.random() * matrixChars.length)];
            
            // Draw character
            matrixCtx.fillText(char, i * 20, matrixDrops[i]);
            
            // Reset drop to top randomly
            if (matrixDrops[i] > matrixCanvas.height && Math.random() > 0.975) {
                matrixDrops[i] = 0;
            }
            
            // Move drop down
            matrixDrops[i] += 20;
        }
    }
    
    // Start matrix animation
    setInterval(drawMatrix, 50);
}

// Typing Animation
function initTypingAnimations() {
    // Logo typing animation
    const logoText = document.getElementById('logo-text');
    const logoString = "cybersec_terminal";
    typeText(logoText, logoString, 100);
    
    // Hero command typing animation
    setTimeout(() => {
        const heroCommand = document.getElementById('hero-command');
        const commandString = "./scan_network.py --target all --stealth";
        typeText(heroCommand, commandString, 80);
    }, 2000);
}

function typeText(element, text, speed) {
    if (isTyping) return;
    isTyping = true;
    
    element.textContent = '';
    let i = 0;
    
    const typeTimer = setInterval(() => {
        if (i < text.length) {
            element.textContent += text.charAt(i);
            i++;
        } else {
            clearInterval(typeTimer);
            isTyping = false;
        }
    }, speed);
}

// Scroll Animations
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);
    
    // Add fade-in class to elements that should animate
    const animateElements = document.querySelectorAll('.script-card, .blog-post, .terminal-box');
    animateElements.forEach(el => {
        el.classList.add('fade-in');
        observer.observe(el);
    });
}

// Navigation
function initNavigation() {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    
    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });
    
    // Smooth scrolling for navigation links
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                targetSection.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
            
            // Close mobile menu if open
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });
    
    // Active nav link highlighting
    window.addEventListener('scroll', () => {
        let current = '';
        const sections = document.querySelectorAll('section');
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (scrollY >= (sectionTop - 200)) {
                current = section.getAttribute('id');
            }
        });
        
        document.querySelectorAll('.nav-link').forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    });
}

// Contact Form
function initContactForm() {
    const form = document.querySelector('.terminal-form');
    
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Get form data
        const formData = new FormData(form);
        const name = formData.get('name');
        const email = formData.get('email');
        const message = formData.get('message');
        
        // Simulate sending message
        const submitBtn = form.querySelector('.submit-btn');
        const originalText = submitBtn.textContent;
        
        submitBtn.textContent = '$ sending...';
        submitBtn.disabled = true;
        
        setTimeout(() => {
            submitBtn.textContent = '$ message_sent!';
            submitBtn.style.background = '#00ff00';
            
            setTimeout(() => {
                submitBtn.textContent = originalText;
                submitBtn.disabled = false;
                submitBtn.style.background = '';
                form.reset();
                
                // Show success message
                showNotification('Message sent successfully!', 'success');
            }, 2000);
        }, 1500);
    });
}

// Counter Animation
function animateCounters() {
    const counters = document.querySelectorAll('.stat .number');
    const speed = 200;
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const counter = entry.target;
                const target = +counter.textContent.replace('K', '000').replace('.', '');
                const increment = target / speed;
                let current = 0;
                
                const updateCounter = () => {
                    if (current < target) {
                        current += increment;
                        if (counter.textContent.includes('K')) {
                            counter.textContent = (current / 1000).toFixed(1) + 'K';
                        } else {
                            counter.textContent = Math.ceil(current);
                        }
                        setTimeout(updateCounter, 10);
                    } else {
                        counter.textContent = counter.textContent;
                    }
                };
                
                updateCounter();
                observer.unobserve(counter);
            }
        });
    });
    
    counters.forEach(counter => observer.observe(counter));
}

// Terminal Command Simulation
function simulateTerminalCommand(element, commands) {
    let commandIndex = 0;
    
    function runNextCommand() {
        if (commandIndex < commands.length) {
            const command = commands[commandIndex];
            typeText(element, command.text, command.speed || 50);
            
            setTimeout(() => {
                commandIndex++;
                runNextCommand();
            }, command.delay || 3000);
        }
    }
    
    runNextCommand();
}

// Notification System
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <span class="notification-icon">${type === 'success' ? '✓' : 'ℹ'}</span>
            <span class="notification-message">${message}</span>
        </div>
    `;
    
    // Add notification styles
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: ${type === 'success' ? '#00ff00' : '#00ffff'};
        color: #000;
        padding: 1rem 2rem;
        border-radius: 8px;
        font-family: var(--terminal-font);
        font-weight: 600;
        z-index: 10000;
        transform: translateX(400px);
        transition: transform 0.3s ease;
        box-shadow: 0 5px 15px rgba(0, 0, 0, 0.3);
    `;
    
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    // Animate out and remove
    setTimeout(() => {
        notification.style.transform = 'translateX(400px)';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

// Add interactive effects to cards
document.addEventListener('DOMContentLoaded', () => {
    // Script cards hover effect
    const scriptCards = document.querySelectorAll('.script-card');
    scriptCards.forEach(card => {
        card.addEventListener('mouseenter', () => {
            card.style.transform = 'translateY(-10px) scale(1.02)';
        });
        
        card.addEventListener('mouseleave', () => {
            card.style.transform = 'translateY(0) scale(1)';
        });
    });
    
    // Blog posts hover effect
    const blogPosts = document.querySelectorAll('.blog-post');
    blogPosts.forEach(post => {
        post.addEventListener('mouseenter', () => {
            post.style.borderColor = '#00ffff';
            post.style.boxShadow = '0 5px 20px rgba(0, 255, 255, 0.3)';
        });
        
        post.addEventListener('mouseleave', () => {
            post.style.borderColor = '#333';
            post.style.boxShadow = 'none';
        });
    });
});

// Glitch effect on specific elements
function addGlitchEffect(element) {
    element.addEventListener('mouseenter', () => {
        element.style.animation = 'glitch 0.3s infinite';
    });
    
    element.addEventListener('mouseleave', () => {
        element.style.animation = '';
    });
}

// Add glitch effect to nav links
document.querySelectorAll('.nav-link').forEach(addGlitchEffect);

// Terminal cursor blinking
setInterval(() => {
    const cursors = document.querySelectorAll('.cursor');
    cursors.forEach(cursor => {
        cursor.style.opacity = cursor.style.opacity === '0' ? '1' : '0';
    });
}, 500);

// Random matrix character generation for enhanced effect
function generateRandomChar() {
    const chars = '0123456789ABCDEF';
    return chars[Math.floor(Math.random() * chars.length)];
}

// Enhanced typing effect with random characters before settling
function enhancedTypeText(element, finalText, speed = 50) {
    element.textContent = '';
    let currentIndex = 0;
    
    const typeInterval = setInterval(() => {
        if (currentIndex < finalText.length) {
            // Add some random characters first
            let displayText = finalText.substring(0, currentIndex);
            if (currentIndex < finalText.length) {
                displayText += generateRandomChar();
            }
            element.textContent = displayText;
            
            setTimeout(() => {
                element.textContent = finalText.substring(0, currentIndex + 1);
                currentIndex++;
            }, 50);
        } else {
            clearInterval(typeInterval);
        }
    }, speed);
}

// Easter egg: Konami code
let konamiCode = [];
const konamiSequence = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'KeyB', 'KeyA'];

document.addEventListener('keydown', (e) => {
    konamiCode.push(e.code);
    if (konamiCode.length > konamiSequence.length) {
        konamiCode.shift();
    }
    
    if (konamiCode.join(',') === konamiSequence.join(',')) {
        showNotification('🎉 Hacker mode activated! You found the easter egg!', 'success');
        // Add some special effect
        document.body.style.filter = 'hue-rotate(180deg)';
        setTimeout(() => {
            document.body.style.filter = '';
        }, 3000);
        konamiCode = [];
    }
});

// Performance optimization: Pause matrix animation when tab is not visible
document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
        // Tab is not visible, you could pause animations here
    } else {
        // Tab is visible again
    }
});

// Add loading screen effect
window.addEventListener('load', () => {
    const loader = document.createElement('div');
    loader.id = 'loader';
    loader.innerHTML = `
        <div class="loader-content">
            <div class="terminal-loader">
                <div class="loader-text">$ initializing_cybersec_terminal...</div>
                <div class="loader-bar">
                    <div class="loader-progress"></div>
                </div>
            </div>
        </div>
    `;
    
    loader.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: #000;
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 9999;
        color: #00ff00;
        font-family: var(--terminal-font);
    `;
    
    document.body.appendChild(loader);
    
    // Animate loading
    setTimeout(() => {
        loader.style.opacity = '0';
        loader.style.transition = 'opacity 0.5s ease';
        setTimeout(() => {
            document.body.removeChild(loader);
        }, 500);
    }, 2000);
});

// Add CSS for loader progress bar
const loaderStyles = document.createElement('style');
loaderStyles.textContent = `
    .loader-content {
        text-align: center;
    }
    
    .loader-text {
        margin-bottom: 2rem;
        font-size: 1.2rem;
    }
    
    .loader-bar {
        width: 300px;
        height: 4px;
        background: #333;
        border-radius: 2px;
        overflow: hidden;
    }
    
    .loader-progress {
        width: 0;
        height: 100%;
        background: linear-gradient(90deg, #00ff00, #00ffff);
        animation: loadProgress 2s ease-in-out forwards;
    }
    
    @keyframes loadProgress {
        to { width: 100%; }
    }
`;
document.head.appendChild(loaderStyles);