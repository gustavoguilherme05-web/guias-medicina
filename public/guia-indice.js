function criarSlugAncorado(texto, usados) {
  let slug = texto
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/^\d+(?:\.\d+)*\.\s*/, '')
    .replace(/[^a-zA-Z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
    .toLowerCase();

  if (!slug) slug = 'topico';
  const base = slug;
  let indice = 2;
  while (usados.has(slug)) slug = `${base}-${indice++}`;
  usados.add(slug);
  return slug;
}

function criarIndiceDoGuia() {
  const main = document.querySelector('main.artigo-wrapper');
  const corpo = document.querySelector('.artigo-corpo');
  if (!main || !corpo) return;

  const h3 = Array.from(corpo.querySelectorAll('h3'));
  const h2 = Array.from(corpo.querySelectorAll('h2'));
  const headings = (h3.length >= 2 ? h3 : h2)
    .filter((heading) => heading.dataset.indice !== 'false');
  if (headings.length < 2) return;

  const usados = new Set();
  const lista = document.createElement('ol');

  headings.forEach((heading) => {
    if (!heading.textContent.trim()) return;
    const id = criarSlugAncorado(heading.textContent, usados);
    heading.id = id;

    const texto = heading.textContent.trim();
    const correspondencia = texto.match(/^(\d+(?:\.\d+)*)\.\s*(.+)$/);
    let titulo = correspondencia
      ? correspondencia[2]
      : texto.replace(/^\d+(?:\.\d+)*\.\s*/, '');
    titulo = titulo.replace(/\s*→\s*$/, '');

    const item = document.createElement('li');
    const link = document.createElement('a');
    link.href = `#${id}`;
    if (correspondencia) link.dataset.numero = correspondencia[1];
    link.innerHTML = `<span aria-hidden="true">→</span>`;
    link.insertAdjacentText('afterbegin', titulo);
    item.appendChild(link);
    lista.appendChild(item);
  });

  if (!lista.children.length) return;

  const indice = document.createElement('aside');
  indice.className = 'guia-indice';
  indice.setAttribute('aria-label', 'Índice do guia');
  indice.innerHTML = '<h2>Neste guia</h2>';
  indice.appendChild(lista);

  main.classList.add('guia-com-indice');
  main.insertBefore(indice, main.querySelector('article'));
}

document.addEventListener('DOMContentLoaded', criarIndiceDoGuia);
