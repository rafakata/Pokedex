document.addEventListener('DOMContentLoaded', () => {
  const menuLinks = document.querySelectorAll('#mainmenu a[data-tipo]');
  const cards = document.querySelectorAll('.card');

  menuLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const tipo = link.getAttribute('data-tipo');
      cards.forEach(card => {
        const tipos = card.getAttribute('data-tipos').split(',');
        if (tipo === 'Todos' || tipos.includes(tipo)) {
          card.parentElement.style.display = '';
        } else {
          card.parentElement.style.display = 'none';
        }
      });
    });
  });
});