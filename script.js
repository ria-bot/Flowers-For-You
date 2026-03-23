// Flower data with image URLs
const flowers = [
    {
        id: 1,
        name: "ROSE",
        emoji: "🌹",
        imageUrl: "images/rose.jpeg", 
        meaning: "LOVE & ROMANCE",
        color: "Pink/Red"
    },
    {
        id: 2,
        name: "SUNFLOWER",
        emoji: "🌻",
        imageUrl: "images/sunflower.jpeg", 
        meaning: "HAPPINESS",
        color: "Gold"
    },
    {
        id: 3,
        name: "ORCHID",
        emoji: "🌸",
        imageUrl: "images/orchid.jpeg", 
        meaning: "PURITY",
        color: "White/Pink"
    },
    {
        id: 4,
        name: "DANDELION",
        emoji: "🌼",
        imageUrl: "images/dandelion.jpeg", 
        meaning: "STRENGTH",
        color: "Yellow"
    },
    {
        id: 5,
        name: "TULIP",
        emoji: "🌷",
        imageUrl: "images/tulips.jpeg", 
        meaning: "PERFECT LOVE",
        color: "Pink"
    },
    {
        id: 6,
        name: "LILY",
        emoji: "🌺",
        imageUrl: "images/lily.jpeg",
        meaning: "RENEWAL",
        color: "White"
    },
    {
        id: 7,
        name: "HYDRANGEA",  
        emoji: "🌼",
        imageUrl: "images/hydrangea.jpeg",
        meaning: "INNOCENCE",
        color: "Blue"
    }
];

let selectedFlower = null;

// Function to render flowers
function renderFlowers() {
    const flowersGrid = document.getElementById('flowersGrid');
    if (!flowersGrid) return;
    
    flowersGrid.innerHTML = '';

    flowers.forEach(flower => {
        const card = document.createElement('div');
        card.className = 'flower-card';
        card.setAttribute('data-id', flower.id);
        
        // Image or emoji container
        let imageHtml = '';
        if (flower.imageUrl) {
            imageHtml = `<div class="flower-image"><img src="${flower.imageUrl}" alt="${flower.name}"></div>`;
        } else {
            imageHtml = `<div class="flower-emoji">${flower.emoji}</div>`;
        }
        
        card.innerHTML = `
            ${imageHtml}
            <div class="flower-name">${flower.name}</div>
            <div class="flower-meaning">${flower.meaning}</div>
            <div class="flower-meaning" style="font-size: 8px;">✦ ${flower.color} ✦</div>
        `;
        
        card.addEventListener('click', () => {
            document.querySelectorAll('.flower-card').forEach(c => {
                c.classList.remove('selected');
            });
            card.classList.add('selected');
            selectedFlower = flower;
        });
        
        flowersGrid.appendChild(card);
    });
}

// Pixel confetti effect
function createPixelConfetti() {
    const colors = ['#ff9eff', '#d9a7ff', '#ffb3e6', '#c97bff', '#ff88dd'];
    for (let i = 0; i < 40; i++) {
        const pixel = document.createElement('div');
        pixel.style.position = 'fixed';
        pixel.style.width = '8px';
        pixel.style.height = '8px';
        pixel.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        pixel.style.left = Math.random() * window.innerWidth + 'px';
        pixel.style.top = '-10px';
        pixel.style.border = '1px solid white';
        pixel.style.pointerEvents = 'none';
        pixel.style.zIndex = '9999';
        document.body.appendChild(pixel);
        
        const duration = Math.random() * 2000 + 1000;
        const startTime = performance.now();
        
        function animatePixel(currentTime) {
            const elapsed = currentTime - startTime;
            const progress = elapsed / duration;
            
            if (progress < 1) {
                const y = progress * window.innerHeight;
                const x = parseFloat(pixel.style.left) + Math.sin(progress * Math.PI * 4) * 30;
                pixel.style.top = y + 'px';
                pixel.style.left = x + 'px';
                pixel.style.opacity = 1 - progress;
                requestAnimationFrame(animatePixel);
            } else {
                pixel.remove();
            }
        }
        
        requestAnimationFrame(animatePixel);
    }
}

// Reset gift function
window.resetGift = function() {
    const giftCardDiv = document.getElementById('giftCard');
    const recipientInput = document.getElementById('recipient');
    const occasionSelect = document.getElementById('occasion');
    
    if (giftCardDiv) giftCardDiv.innerHTML = '';
    if (recipientInput) recipientInput.value = '';
    if (occasionSelect) occasionSelect.value = '';
    
    document.querySelectorAll('.flower-card').forEach(c => {
        c.classList.remove('selected');
    });
    selectedFlower = null;
};

// Initialize event listeners when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    // Render flowers
    renderFlowers();
    
    // Get DOM elements
    const giftBtn = document.getElementById('giftBtn');
    const recipientInput = document.getElementById('recipient');
    const occasionSelect = document.getElementById('occasion');
    const giftCardDiv = document.getElementById('giftCard');
    
    // Add gift button event listener
    if (giftBtn) {
        giftBtn.addEventListener('click', () => {
            const recipient = recipientInput ? recipientInput.value.trim() : '';
            const occasion = occasionSelect ? occasionSelect.value : '';
            
            if (!selectedFlower) {
                alert('🌸 SELECT A FLOWER FIRST! 🌸');
                return;
            }
            if (!recipient) {
                alert('👾 ENTER A RECIPIENT NAME! 👾');
                return;
            }
            if (!occasion) {
                alert('🎮 PICK AN OCCASION! 🎮');
                return;
            }
            
            const occasionText = occasionSelect.options[occasionSelect.selectedIndex].text;
            const flowerDisplay = selectedFlower.imageUrl ? 
                `<div class="flower-image" style="width:80px;height:80px;margin:0 auto;"><img src="${selectedFlower.imageUrl}" style="width:100%;height:100%;object-fit:cover;"></div>` :
                `<div class="selected-flower-display">${selectedFlower.emoji}</div>`;
            
            const giftCardHTML = `
                <div class="gift-card">
                    <h3>✦ GIFT CERTIFICATE ✦</h3>
                    ${flowerDisplay}
                    <p><strong>TO:</strong> ${recipient.toUpperCase()}</p>
                    <p><strong>FLOWER:</strong> ${selectedFlower.name} (${selectedFlower.meaning})</p>
                    <p><strong>OCCASION:</strong> ${occasionText}</p>
                    <p><strong>MESSAGE:</strong><br>✦ You received a magical ${selectedFlower.name}! ✦<br>May your day bloom with pixel-perfect joy! 💜🌸</p>
                    <p style="font-size: 8px;">✿ pixel flower quest ✿</p>
                    <button class="reset-btn" onclick="resetGift()">🔄 NEW QUEST</button>
                </div>
            `;
            
            if (giftCardDiv) giftCardDiv.innerHTML = giftCardHTML;
            createPixelConfetti();
        });
    }
});