document.addEventListener('DOMContentLoaded', () => {

  // Selecciona todos los elementos que quieres animar
  const elementsToAnimate = document.querySelectorAll(
    '.hero-content', 
    '.section h2', 
    '.text', 
    '.card', 
    '.step', 
    '.grid > div', 
    '.table-container', 
    '.member'
  );

  // Añadir la clase 'fade' inicial a todos ellos
  elementsToAnimate.forEach(el => {
    el.classList.add('fade');
  });

  // Configuración del Observer
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      // Si el elemento está en la pantalla
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        // Dejar de observar el elemento una vez que es visible
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.1 // El elemento se activa cuando el 10% es visible
  });

  // Observar cada elemento
  elementsToAnimate.forEach(el => {
    observer.observe(el);
  });

});
