// Blow candles function
function blowCandles() {
    const flame = document.querySelector('.candle-flame');
    if (flame) {
        flame.style.display = 'none';
        
        // Create dialogue modal
        const dialogueOverlay = document.createElement('div');
        dialogueOverlay.style.cssText = `
            position: fixed;
            inset: 0;
            background: rgba(0, 0, 0, 0.6);
            z-index: 9998;
            display: flex;
            align-items: center;
            justify-content: center;
            animation: fadeIn 0.3s ease-out;
        `;
        
        const dialogueBox = document.createElement('div');
        dialogueBox.style.cssText = `
            background: linear-gradient(135deg, #ff4757 0%, #ff6b9d 50%, #f368e0 100%);
            padding: 50px;
            border-radius: 20px;
            text-align: center;
            box-shadow: 0 20px 60px rgba(255, 71, 87, 0.4);
            z-index: 9999;
            animation: slideUp 0.5s cubic-bezier(0.34, 1.56, 0.64, 1);
            max-width: 500px;
        `;
        
        const title = document.createElement('h1');
        title.style.cssText = `
            color: white;
            font-size: 3.5em;
            font-family: 'Georgia', serif;
            margin: 0;
            text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.3);
            letter-spacing: 2px;
        `;
        title.textContent = '🎉 HAPPY 19 🎉';
        dialogueBox.appendChild(title);
        
        const subText = document.createElement('p');
        subText.style.cssText = `
            color: white;
            font-size: 2em;
            font-family: 'Georgia', serif;
            margin: 20px 0 0 0;
            text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.3);
        `;
        subText.textContent = 'ROHITA';
        dialogueBox.appendChild(subText);
        
        const wishText = document.createElement('p');
        wishText.style.cssText = `
            color: white;
            font-size: 1.8em;
            font-family: 'Georgia', serif;
            margin: 25px 0 30px 0;
            text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.3);
        `;
        wishText.textContent = '✨ MAKE A WISH ✨';
        dialogueBox.appendChild(wishText);
        
        const closeBtn = document.createElement('button');
        closeBtn.style.cssText = `
            background: white;
            color: #ff4757;
            border: none;
            padding: 12px 40px;
            font-size: 1.2em;
            font-weight: bold;
            border-radius: 50px;
            cursor: pointer;
            transition: all 0.3s ease;
            box-shadow: 0 5px 15px rgba(0, 0, 0, 0.2);
            font-family: 'Georgia', serif;
        `;
        closeBtn.textContent = '💕 Close 💕';
        closeBtn.onmouseover = () => {
            closeBtn.style.transform = 'scale(1.05)';
            closeBtn.style.boxShadow = '0 8px 20px rgba(0, 0, 0, 0.3)';
        };
        closeBtn.onmouseout = () => {
            closeBtn.style.transform = 'scale(1)';
            closeBtn.style.boxShadow = '0 5px 15px rgba(0, 0, 0, 0.2)';
        };
        closeBtn.onclick = () => {
            dialogueOverlay.style.animation = 'fadeOut 0.3s ease-out forwards';
            setTimeout(() => {
                dialogueOverlay.remove();
                flame.style.display = 'block';
            }, 300);
        };
        dialogueBox.appendChild(closeBtn);
        
        dialogueOverlay.appendChild(dialogueBox);
        document.body.appendChild(dialogueOverlay);
    }
}

// Create confetti
function celebrate() {
    createConfetti();
    triggerBalloons();
    playCelebration();
}

function createConfetti() {
    const emojis = ['🌹', '🌸', '🌺', '💕', '❤️', '💖', '💗', '💓', '💞', '💝'];
    const colors = ['#ff4757', '#ff6b9d', '#f368e0', '#ffa502', '#ff69b4'];
    
    // burst from center of screen
    const centerX = window.innerWidth / 2;
    const centerY = window.innerHeight / 2;
    
    for (let i = 0; i < 80; i++) {
        const confetti = document.createElement('div');
        confetti.className = 'confetti';
        confetti.textContent = emojis[Math.floor(Math.random() * emojis.length)];
        confetti.style.fontSize = Math.floor(Math.random() * 24) + 16 + 'px';
        confetti.style.left = centerX + 'px';
        confetti.style.top = centerY + 'px';
        confetti.style.color = colors[Math.floor(Math.random() * colors.length)];
        confetti.style.textShadow = '0 0 5px rgba(0,0,0,0.3)';
        
        // random burst direction
        const angle = (Math.random() * Math.PI * 2);
        const velocity = Math.random() * 8 + 4;
        const vx = Math.cos(angle) * velocity;
        const vy = Math.sin(angle) * velocity;
        
        confetti.style.setProperty('--vx', vx);
        confetti.style.setProperty('--vy', vy);
        confetti.style.animationDelay = Math.random() * 0.3 + 's';
        confetti.style.animation = 'confettiBurst 2.5s ease-out forwards';
        
        document.body.appendChild(confetti);
        
        setTimeout(() => confetti.remove(), 2500);
    }
}

function triggerBalloons() {
    const balloons = document.querySelectorAll('.balloon');
    balloons.forEach((balloon, index) => {
        balloon.style.animation = 'float 3s ease-in-out infinite, pop 0.6s ease-out 0.5s forwards';
    });
}

function playCelebration() {
    // Create a celebratory message
    const message = document.createElement('div');
    message.style.cssText = `
        position: fixed;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        font-size: 3em;
        font-weight: bold;
        color: #ff69b4;
        text-shadow: 2px 2px 4px rgba(0,0,0,0.2);
        z-index: 9999;
        animation: celebrateMessage 1.5s ease-out forwards;
    `;
    message.textContent = '🎉 HAPPY BIRTHDAY ROHITA! 🎉';
    document.body.appendChild(message);
    
    setTimeout(() => message.remove(), 1500);
}

// Add celebration message animation
const style = document.createElement('style');
style.textContent = `
    @keyframes celebrateMessage {
        0% {
            opacity: 1;
            transform: translate(-50%, -50%) scale(0.5);
        }
        100% {
            opacity: 0;
            transform: translate(-50%, -150%) scale(1.2);
        }
    }
    
    @keyframes pop {
        0% {
            transform: scale(1);
        }
        50% {
            transform: scale(1.1);
        }
        100% {
            transform: translateY(-500px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Balloon click to pop
document.addEventListener('DOMContentLoaded', () => {
    const balloons = document.querySelectorAll('.balloon');
    balloons.forEach(balloon => {
        balloon.addEventListener('click', function(e) {
            e.stopPropagation();
            this.style.animation = 'pop 0.6s ease-out forwards';
            
            // Create pop sound effect with bubbles
            const bubbles = document.createElement('div');
            bubbles.textContent = '💥';
            bubbles.style.cssText = `
                position: fixed;
                left: ${e.pageX}px;
                top: ${e.pageY}px;
                font-size: 2em;
                pointer-events: none;
                animation: bubbleFloat 1s ease-out forwards;
            `;
            document.body.appendChild(bubbles);
            
            setTimeout(() => bubbles.remove(), 1000);
            
            // Re-add balloon after a delay
            setTimeout(() => {
                this.style.animation = 'float 3s ease-in-out infinite';
            }, 2000);
        });
    });
});

// Add bubble float animation
const bubbleStyle = document.createElement('style');
bubbleStyle.textContent = `
    @keyframes bubbleFloat {
        0% {
            transform: scale(1) translateY(0);
            opacity: 1;
        }
        100% {
            transform: scale(0.3) translateY(-100px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(bubbleStyle);

// Easter egg: keyboard shortcut
document.addEventListener('keydown', (e) => {
    if (e.key === 'r' && e.ctrlKey) {
        e.preventDefault();
        celebrate();
    }
});

// Flying cakes background
function createFlyingCakes(count = 30) {
    const container = document.createElement('div');
    container.className = 'flying-cakes';

    // set container height to full document height so cakes appear throughout scroll
    const setContainerHeight = () => {
        const pageH = Math.max(document.documentElement.scrollHeight, document.body.scrollHeight);
        container.style.height = pageH + 'px';
    };

    setContainerHeight();

    const anims = ['floatA', 'floatB', 'floatC'];
    for (let i = 0; i < count; i++) {
        const cake = document.createElement('div');
        cake.className = 'flying-cake';
        cake.textContent = '🎂';

        // random position across full document
        const pageWidth = Math.max(document.documentElement.clientWidth, window.innerWidth || 0);
        const pageHeight = Math.max(document.documentElement.scrollHeight, document.body.scrollHeight);
        const leftPx = Math.floor(Math.random() * pageWidth);
        const topPx = Math.floor(Math.random() * pageHeight);
        cake.style.left = leftPx + 'px';
        cake.style.top = topPx + 'px';

        // random size
        const size = Math.floor(Math.random() * 36) + 20; // 20-56px
        cake.style.fontSize = size + 'px';

        // pick random animation and duration/delay
        const name = anims[Math.floor(Math.random() * anims.length)];
        const dur = (Math.random() * 12 + 8).toFixed(1); // 8-20s
        const delay = (Math.random() * -20).toFixed(1) + 's';
        cake.style.animation = `${name} ${dur}s ease-in-out ${delay} infinite alternate`;

        // small opacity variety
        cake.style.opacity = (0.5 + Math.random() * 0.5).toFixed(2);

        container.appendChild(cake);
    }

    // update container height on resize and DOM changes
    window.addEventListener('resize', setContainerHeight);
    // when user scrolls or layout changes, ensure container remains tall enough
    const observer = new MutationObserver(setContainerHeight);
    observer.observe(document.body, { childList: true, subtree: true, attributes: true });

    document.body.appendChild(container);
}

// create flying cakes after DOM loaded
document.addEventListener('DOMContentLoaded', () => {
    createFlyingCakes(30);
});
// Surprise message function
function showSurpriseMessage() {
    // Create dialogue overlay
    const overlay = document.createElement('div');
    overlay.style.cssText = `
        position: fixed;
        inset: 0;
        background: rgba(0, 0, 0, 0.7);
        z-index: 9998;
        display: flex;
        align-items: center;
        justify-content: center;
        animation: fadeIn 0.3s ease-out;
    `;
    
    // Create dialogue box
    const box = document.createElement('div');
    box.style.cssText = `
        background: linear-gradient(135deg, #ff4757 0%, #ff6b9d 50%, #f368e0 100%);
        padding: 50px;
        border-radius: 25px;
        text-align: center;
        box-shadow: 0 20px 60px rgba(255, 71, 87, 0.4);
        z-index: 9999;
        animation: slideUp 0.5s cubic-bezier(0.34, 1.56, 0.64, 1);
        max-width: 500px;
    `;
    
    // Title
    const title = document.createElement('h1');
    title.style.cssText = `
        color: white;
        font-size: 3em;
        font-family: 'Georgia', serif;
        margin: 0 0 20px 0;
        text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.3);
    `;
    title.textContent = '🎬 SURPRISE VIDEO 🎬';
    box.appendChild(title);
    
    // Message
    const message = document.createElement('p');
    message.style.cssText = `
        color: white;
        font-size: 1.3em;
        font-family: 'Georgia', serif;
        margin: 20px 0;
        line-height: 1.6;
        text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.3);
    `;
    message.textContent = 'First explore all the dashboard pages to unlock the surprise! 🎁💕\n\nGo through the Gallery, Memories, Messages, and About Us sections, then come back here!';
    box.appendChild(message);
    
    // Button container
    const buttonContainer = document.createElement('div');
    buttonContainer.style.cssText = `
        display: flex;
        gap: 15px;
        justify-content: center;
        margin-top: 30px;
    `;
    
    // Cancel button
    const cancelBtn = document.createElement('button');
    cancelBtn.style.cssText = `
        padding: 12px 30px;
        font-size: 1em;
        font-family: 'Georgia', serif;
        background: rgba(255, 255, 255, 0.2);
        color: white;
        border: 2px solid white;
        border-radius: 25px;
        cursor: pointer;
        transition: all 0.3s ease;
        font-weight: bold;
    `;
    cancelBtn.textContent = '❌ Cancel';
    cancelBtn.onmouseover = () => {
        cancelBtn.style.background = 'rgba(255, 255, 255, 0.3)';
        cancelBtn.style.transform = 'scale(1.05)';
    };
    cancelBtn.onmouseout = () => {
        cancelBtn.style.background = 'rgba(255, 255, 255, 0.2)';
        cancelBtn.style.transform = 'scale(1)';
    };
    cancelBtn.onclick = () => {
        overlay.style.animation = 'fadeOut 0.3s ease-out';
        setTimeout(() => overlay.remove(), 300);
    };
    
    // Go to Gallery button
    const galleryBtn = document.createElement('button');
    galleryBtn.style.cssText = `
        padding: 12px 30px;
        font-size: 1em;
        font-family: 'Georgia', serif;
        background: white;
        color: #ff4757;
        border: 2px solid white;
        border-radius: 25px;
        cursor: pointer;
        transition: all 0.3s ease;
        font-weight: bold;
    `;
    galleryBtn.textContent = '🎨 Go to Gallery';
    galleryBtn.onmouseover = () => {
        galleryBtn.style.background = '#ffa502';
        galleryBtn.style.color = 'white';
        galleryBtn.style.transform = 'scale(1.05)';
    };
    galleryBtn.onmouseout = () => {
        galleryBtn.style.background = 'white';
        galleryBtn.style.color = '#ff4757';
        galleryBtn.style.transform = 'scale(1)';
    };
    galleryBtn.onclick = () => {
        window.location.href = 'gallery.html';
    };
    
    buttonContainer.appendChild(cancelBtn);
    buttonContainer.appendChild(galleryBtn);
    box.appendChild(buttonContainer);
    
    overlay.appendChild(box);
    document.body.appendChild(overlay);
}