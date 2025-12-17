
    // Sistema de "Me gusta" con persistencia en localStorage
    const likes = new Set(JSON.parse(localStorage.getItem('likes') || '[]'));
    let currentFilter = 'todos';

    /**
     * Función toggleLike: Al pulsar el botón de "Me gusta"
     * - Cambia el icono de ♡ (hueco) a ♥ (relleno) y de blanco a rojo
     * - La tarjeta se reordena apareciendo en primer lugar (order: 0)
     * - Se guarda en localStorage para persistir entre sesiones
     */
    function toggleLike(e, id) {
      e.stopPropagation();
      const btn = e.target;
      const card = document.querySelector(`.card[data-id="${id}"]`);
      
      // Efecto de cambio permanente en la tarjeta
      if (likes.has(id)) {
        // Quitar like
        likes.delete(id);
        btn.textContent = '♡';
        btn.classList.remove('active');
        card.classList.remove('liked');
      } else {
        // Añadir like
        likes.add(id);
        btn.textContent = '♥';
        btn.classList.add('active');
        card.classList.add('liked');
      }
      
      // Guardar en localStorage
      localStorage.setItem('likes', JSON.stringify([...likes]));
      
      // Si estamos en favoritos, refrescar la vista
      if (currentFilter === 'favoritos') {
        filterCards('favoritos');
      }
    }

    /**
     * Función filterCards: Filtra las tarjetas según la categoría
     * Simula navegación entre páginas sin recargar (SPA)
     */
    function filterCards(filter) {
      currentFilter = filter;
      const cards = document.querySelectorAll('.card');
      
      cards.forEach(card => {
        const id = parseInt(card.dataset.id);
        const category = card.dataset.category || '';
        
        // Mostrar/ocultar según filtro
        if (filter === 'favoritos') {
          card.style.display = likes.has(id) ? 'block' : 'none';
        } else if (filter === 'todos') {
          card.style.display = 'block';
        } else {
          card.style.display = category.includes(filter) ? 'block' : 'none';
        }
      });
      
      // Actualizar enlace activo en el menú
      document.querySelectorAll('nav a').forEach(a => a.classList.remove('active'));
      document.querySelector(`nav a[href="#${filter}"]`).classList.add('active');
    }

    // Restaurar likes al cargar la página
    document.addEventListener('DOMContentLoaded', () => {
      // Aplicar likes guardados
      likes.forEach(id => {
        const card = document.querySelector(`.card[data-id="${id}"]`);
        if (card) {
          const btn = card.querySelector('.like-btn');
          btn.textContent = '♥';
          btn.classList.add('active');
          card.classList.add('liked');
        }
      });
      
      // Event listeners para navegación entre secciones
      document.querySelectorAll('nav a').forEach(link => {
        link.addEventListener('click', (e) => {
          e.preventDefault(); // Evita recargar la página
          const filter = link.getAttribute('href').substring(1);
          filterCards(filter);
        });
      });
    });
