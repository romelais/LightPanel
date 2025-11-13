import './index.css'; // Importa los nuevos estilos

function App() {
  return (
    <div className="app-container">
      
      {/* SECCIÓN HERO - Inspirado en el diseño principal "KRAI" */}
      <section className="hero-section">
        <div className="hero-background" style={{ backgroundImage: `url('/images/hero-bg-tabla.jpg')` }}></div>
        <div className="hero-content">
          <h1>TABLA PERIÓDICA 3D</h1>
          <p>
            Un proyecto innovador que fusiona la impresión 3D, la electrónica inteligente y la experiencia web interactiva para visualizar los elementos como nunca antes.
          </p>
          <button className="hero-button">Explorar el Proyecto</button>
        </div>
      </section>

      {/* SECCIÓN DE CARACTERÍSTICAS - Inspirado en "Camping, Sightseeing, Hiking" */}
      <section className="features-section">
        <h2>Componentes Clave de Nuestro Proyecto</h2>
        <div className="feature-grid">
          
          <div className="feature-card">
            <img src="/images/feature-3d-print.jpg" alt="Impresión 3D de elementos" /> {/* !!! IMAGEN 1 !!! */}
            <h3>Impresión 3D Avanzada</h3>
            <p>
              Descubre el proceso de diseño y fabricación de cada elemento, desde el modelado CAD hasta la impresión de alta resolución en filamento PLA.
            </p>
            <a href="#" className="feature-link">Ver Más Detalles &rarr;</a>
          </div>
          
          <div className="feature-card">
            <img src="/images/feature-lights.jpg" alt="Sistema de luces RGB" /> {/* !!! IMAGEN 2 !!! */}
            <h3>Iluminación Interactiva RGB</h3>
            <p>
              Explora cómo un microcontrolador ESP32 gestiona una matriz de LEDs RGB, permitiendo la asignación de colores dinámicos por propiedades químicas.
            </p>
            <a href="#" className="feature-link">Ver Código &rarr;</a>
          </div>
          
          <div className="feature-card">
            <img src="/images/feature-web-app.jpg" alt="Interfaz de usuario de la web" /> {/* !!! IMAGEN 3 !!! */}
            <h3>Plataforma Web Moderna</h3>
            <p>
              Nuestra aplicación web, construida con React, sirve como portal de presentación, mostrando el proyecto en detalle y sus funcionalidades.
            </p>
            <a href="#" className="feature-link">Ver Tecnologías &rarr;</a>
          </div>

        </div>
      </section>

      {/* SECCIÓN DE GALERÍA - Inspirado en "Browse our Gallery" */}
      <section className="gallery-section">
        <h2>Galería del Proceso y Prototipo Final</h2>
        
        <div className="gallery-item">
          <img src="/images/gallery-montaje.jpg" alt="Montaje del prototipo" className="gallery-item-image" /> {/* !!! IMAGEN 4 !!! */}
          <div className="gallery-item-content">
            <h3>Fase de Montaje y Cableado</h3>
            <p>
              Un vistazo detallado al intrincado proceso de ensamblaje de los componentes electrónicos dentro de la estructura 3D. Cada conexión fue clave para la funcionalidad de las luces.
            </p>
            <a href="#" className="feature-link">Ver Video del Proceso &rarr;</a>
          </div>
        </div>

        <div className="gallery-item">
          <img src="/images/gallery-final.jpg" alt="Producto final con luces" className="gallery-item-image" /> {/* !!! IMAGEN 5 !!! */}
          <div className="gallery-item-content">
            <h3>El Resultado Final en Acción</h3>
            <p>
              Descubre la Tabla Periódica 3D totalmente funcional, con sus luces programadas para resaltar diferentes familias de elementos. Un punto culminante del proyecto.
            </p>
            <a href="#" className="feature-link">Ver Demostración &rarr;</a>
          </div>
        </div>

      </section>

      {/* FOOTER */}
      <footer>
        <p>&copy; {new Date().getFullYear()} Proyecto Escolar | [Tu Nombre(s) o Equipo]</p>
      </footer>
    </div>
  );
}

export default App;