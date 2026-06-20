document.addEventListener('mousemove', (e) => {
    const pupils = document.querySelectorAll('.pupil');
    
    pupils.forEach((pupil) => {
        const rect = pupil.getBoundingClientRect();
        const pupilCenterX = rect.left + rect.width / 2;
        const pupilCenterY = rect.top + rect.height / 2;
        
        const angle = Math.atan2(e.clientY - pupilCenterY, e.clientX - pupilCenterX);
        
        const maxDistance = 10; 
        
        const moveX = Math.cos(angle) * maxDistance;
        const moveY = Math.sin(angle) * maxDistance;
        
        pupil.style.transform = `translate(${moveX}px, ${moveY}px)`;
    });
});
