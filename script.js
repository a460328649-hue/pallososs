const menuToggle = document.getElementById('menuToggle');
const nav = document.getElementById('nav');

menuToggle.addEventListener('click', () => {
  const isOpen = nav.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(isOpen));
  menuToggle.textContent = isOpen ? '×' : '☰';
});

document.querySelectorAll('#nav a').forEach(link => {
  link.addEventListener('click', () => {
    nav.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.textContent = '☰';
  });
});

document.getElementById('year').textContent = new Date().getFullYear();

const articles = [
  {
    category: 'PRODUCTIVIDAD',
    title: '¿Cómo aprovechar mejor tu hora de comida?',
    text: 'Tu descanso es importante para recuperar energía. Una manera sencilla de aprovecharlo es decidir con anticipación qué quieres comer y organizar el momento de recogerlo. Fast Lunch propone facilitar ese proceso: puedes revisar las opciones, realizar tu pedido antes del descanso y acudir al local a la hora indicada. Así puedes dedicar menos tiempo a esperar y más tiempo a disfrutar tu comida.'
  },
  {
    category: 'TECNOLOGÍA',
    title: 'La tecnología también transforma la cafetería',
    text: 'La tecnología puede ayudar a resolver situaciones cotidianas. En escuelas y empresas, los momentos de descanso suelen concentrar muchas compras en poco tiempo. Una herramienta de pedidos anticipados permite enviar la orden al negocio antes de llegar, mejorar la organización y dar al usuario información sobre la recolección. Fast Lunch busca acercar esta experiencia digital a los espacios donde estudiamos y trabajamos.'
  },
  {
    category: 'SOSTENIBILIDAD',
    title: 'Pequeños cambios para reducir el desperdicio',
    text: 'Planificar con anticipación puede beneficiar tanto a las personas como a los negocios. Cuando un establecimiento conoce mejor los pedidos que recibirá, puede organizar la preparación de alimentos y ajustar sus cantidades. Además, el uso de confirmaciones digitales puede reducir la necesidad de imprimir tickets. Fast Lunch busca impulsar una compra más organizada y contribuir a disminuir el desperdicio de alimentos y papel.'
  }
];

const dialog = document.getElementById('articleDialog');
document.querySelectorAll('.read-more').forEach(button => {
  button.addEventListener('click', () => {
    const article = articles[Number(button.dataset.article)];
    document.getElementById('dialogCategory').textContent = article.category;
    document.getElementById('dialogTitle').textContent = article.title;
    document.getElementById('dialogText').textContent = article.text;
    dialog.showModal();
  });
});

document.getElementById('closeDialog').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', event => {
  if (event.target === dialog) dialog.close();
});
