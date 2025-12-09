document.addEventListener('DOMContentLoaded', () => {
    const ribbonCurtain = document.getElementById('ribbon-curtain');
    const cutButton = document.getElementById('cut-ribbon-button');
    const kittenSurprise = document.getElementById('kitten-surprise');
    const flowerContainer = document.querySelector('.flower-container');
    const kittenImage = document.querySelector('.kitten-image'); 
    const nextStepDiv = document.getElementById('next-step'); 

    // Function to force the browser to repaint and ensure CSS is applied
    function forceReflow() {
        return kittenImage.offsetHeight;
    }

    // Function that runs when the button is clicked
    cutButton.addEventListener('click', () => {
        // 1. Start the Flower Shower
        startFlowerShower();

        // 2. Hide the Ribbon Curtain (Smoothly)
        ribbonCurtain.style.opacity = '0'; 
        
        // 3. Wait for the ribbon curtain to disappear (1 second)
        setTimeout(() => {
            ribbonCurtain.style.display = 'none'; 
            kittenSurprise.classList.remove('hidden'); 
            
            // 4. GUARANTEE THE KITTEN WALK-OUT ANIMATION
            forceReflow(); 
            kittenImage.classList.add('grow');
            
            // 5. REVEAL THE DOOR LINK
            // Wait for the kitten animation to mostly finish (1.2 seconds)
            setTimeout(() => {
                 nextStepDiv.classList.remove('hidden'); 
                 nextStepDiv.classList.add('show');    
            }, 1200); 
            
        }, 1000); 
    });


    // Function to create and drop the flowers 
    function startFlowerShower() {
        const flowers = ['🌸', '💖', '🌼', '🌷', '✨']; 
        const totalFlowers = 50;

        for (let i = 0; i < totalFlowers; i++) {
            const flower = document.createElement('span');
            flower.classList.add('flower');
            
            flower.innerText = flowers[Math.floor(Math.random() * flowers.length)];

            flower.style.left = Math.random() * 100 + 'vw';
            
            flower.style.animationDuration = (Math.random() * 3 + 4) + 's'; 
            flower.style.animationDelay = (Math.random() * 5) + 's'; 
            
            flowerContainer.appendChild(flower);
        }
    }
});