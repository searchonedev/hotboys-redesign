// Hot Boys Redesign - Interactive Effects

document.addEventListener('DOMContentLoaded', function() {
    
    // FIRE CURSOR EFFECT
    const body = document.body;
    
    function createFire(e) {
        const fire = document.createElement('div');
        fire.className = 'fire-icon';
        
        // Positioning (center the icon on cursor)
        const x = (e.pageX || e.touches[0].pageX) - 20;
        const y = (e.pageY || e.touches[0].pageY) - 20;
        
        fire.style.left = x + 'px';
        fire.style.top = y + 'px';
        
        // Add random rotation and scale
        const rotate = Math.random() * 360;
        const scale = 0.5 + Math.random();
        fire.style.transform = `rotate(${rotate}deg) scale(${scale})`;
        
        body.appendChild(fire);
        
        // Animate out and remove
        setTimeout(() => {
            fire.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
            fire.style.opacity = '0';
            fire.style.transform = `translateY(-50px) rotate(${rotate}deg) scale(0)`;
            
            setTimeout(() => {
                fire.remove();
            }, 500);
        }, 100);
    }

    // Support both mouse move and touch
    window.addEventListener('mousemove', createFire);
    window.addEventListener('touchmove', function(e) {
        createFire(e);
    });

    // SMOOTH SCROLL
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });
    
    console.log('Hot Boys Redesign Loaded ⚡');
});
