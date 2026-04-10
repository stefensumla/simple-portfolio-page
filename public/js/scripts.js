const images = document.querySelectorAll('.image-wrapper img');

images.forEach(image => {
    image.addEventListener('click', () => {
        const currentRotation = image.style.transform || 'rotate(0deg)';
        console.log(currentRotation.match(/\d+/)[0]);
        if (currentRotation === 'rotate(270deg)') {
            image.style.transform = 'rotate(0deg)';
            return;
        }
        image.style.transform = `rotate(${parseInt(currentRotation.match(/\d+/)[0]) + 90}deg)`;
    });
});