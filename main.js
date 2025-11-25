// Main JavaScript file

// Header scroll effect
const header = document.querySelector('header');

window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
});

// Hero Visual Interaction
const heroContainer = document.querySelector('.hero-visual-container');
const layer1 = document.querySelector('.layer-texture-1');
const layer2 = document.querySelector('.layer-texture-2');

if (heroContainer) {
    heroContainer.addEventListener('mousemove', (e) => {
        const rect = heroContainer.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width; // 0 to 1

        // Crossfade based on X position
        // Left side: Base logo
        // Middle: Texture 1
        // Right: Texture 2

        if (x < 0.33) {
            layer1.style.opacity = 0;
            layer2.style.opacity = 0;
        } else if (x < 0.66) {
            layer1.style.opacity = 1;
            layer2.style.opacity = 0;
        } else {
            layer1.style.opacity = 0;
            layer2.style.opacity = 1;
        }
    });

    heroContainer.addEventListener('mouseleave', () => {
        layer1.style.opacity = 0;
        layer2.style.opacity = 0;
    });
}

console.log('Data Hatch site loaded');
