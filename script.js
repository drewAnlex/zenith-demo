document.addEventListener('DOMContentLoaded', () => {
    const presentationContainer = document.querySelector('.presentation-container');
    const slides = document.querySelectorAll('.slide');
    const prevBtn = document.getElementById('prev-btn');
    const nextBtn = document.getElementById('next-btn');

    let currentSlide = 0;
    const totalSlides = slides.length;
    let isScrolling = false;

    function goToSlide(slideIndex) {
        if (slideIndex < 0 || slideIndex >= totalSlides) return;

        currentSlide = slideIndex;
        
        // Mover el contenedor principal
        presentationContainer.style.transform = `translateY(-${currentSlide * 100}vh)`;

        // Actualizar la clase 'active' para animaciones CSS
        slides.forEach((slide, index) => {
            if (index === currentSlide) {
                slide.classList.add('active');
            } else {
                slide.classList.remove('active');
            }
        });

        // Actualizar estado de los botones
        prevBtn.disabled = currentSlide === 0;
        nextBtn.disabled = currentSlide === totalSlides - 1;
    }

    function changeSlide(direction) {
        const newSlide = currentSlide + direction;
        goToSlide(newSlide);
    }

    // --- Event Listeners ---

    nextBtn.addEventListener('click', () => {
        changeSlide(1);
    });

    prevBtn.addEventListener('click', () => {
        changeSlide(-1);
    });

    // Navegación con teclado
    document.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowDown' || e.key === 'PageDown') {
            changeSlide(1);
        } else if (e.key === 'ArrowUp' || e.key === 'PageUp') {
            changeSlide(-1);
        }
    });

    // Navegación con rueda del ratón
    document.addEventListener('wheel', (e) => {
        if (isScrolling) return;
        isScrolling = true;

        if (e.deltaY > 0) { // Scroll hacia abajo
            changeSlide(1);
        } else { // Scroll hacia arriba
            changeSlide(-1);
        }

        setTimeout(() => {
            isScrolling = false;
        }, 1000); // Cooldown para evitar saltos rápidos
    });


    // Inicializar la presentación
    goToSlide(0);
});