document.addEventListener("DOMContentLoaded", () => {
    const toggleButton = document.querySelector(".navbar__toggle");
    const menu = document.querySelector(".navbar__menu");
  
    // Agregar evento para alternar la clase "open"
    toggleButton.addEventListener("click", () => {
      menu.classList.toggle("open");
    });
  });

  
  document.addEventListener("DOMContentLoaded", () => {
    const track = document.querySelector(".carousel__track");
    const slides = Array.from(track.children);
    const nextButton = document.querySelector(".carousel__button--next");
    const prevButton = document.querySelector(".carousel__button--prev");
  
    let currentSlide = 1; // Comenzamos en el primer slide real
    let slidesToShow = getSlidesToShow();
    let slideWidth;
  
    // Detectar cuántos slides son visibles
    function getSlidesToShow() {
      const width = window.innerWidth;
      if (width >= 1024) return 3; // PC
      if (width >= 768) return 2; // Tablet
      return 1; // Móvil
    }
  
    // Clonar el primer y último slide
    function cloneSlides() {
      const firstSlide = slides[0].cloneNode(true);
      const lastSlide = slides[slides.length - 1].cloneNode(true);
  
      track.appendChild(firstSlide); // Clonar al final
      track.insertBefore(lastSlide, slides[0]); // Clonar al inicio
    }
  
    // Actualizar la posición del carrusel
    function updateSlidePosition(useTransition = true) {
      slideWidth = track.children[0].getBoundingClientRect().width;
  
      if (!useTransition) {
        track.style.transition = "none";
      } else {
        track.style.transition = "transform 0.3s ease-in-out";
      }
  
      // Centrar el carrusel en el slide actual
      track.style.transform = `translateX(-${currentSlide * slideWidth}px)`;
    }
  
    // Configuración inicial
    function initCarousel() {
      cloneSlides();
      slidesToShow = getSlidesToShow();
      currentSlide = 1; // Comenzamos en el primer slide real
      updateSlidePosition(false); // Posicionar sin transición
    }
  
    // Ir al siguiente slide
    nextButton.addEventListener("click", () => {
      currentSlide++;
      updateSlidePosition();
  
      // Si estamos en el último slide clonado, reiniciamos al primero real
      if (currentSlide === track.children.length - slidesToShow) {
        setTimeout(() => {
          track.style.transition = "none";
          currentSlide = 1;
          updateSlidePosition(false);
        }, 300);
      }
    });
  
    // Ir al slide anterior
    prevButton.addEventListener("click", () => {
      currentSlide--;
      updateSlidePosition();
  
      // Si estamos en el primer slide clonado, reiniciamos al último real
      if (currentSlide === 0) {
        setTimeout(() => {
          track.style.transition = "none";
          currentSlide = track.children.length - slidesToShow - 1;
          updateSlidePosition(false);
        }, 300);
      }
    });
  
    // Ajustar al redimensionar la ventana
    window.addEventListener("resize", () => {
      slidesToShow = getSlidesToShow();
      updateSlidePosition(false);
    });
  
    // Inicializar el carrusel
    initCarousel();
  });
  