// ============================================================
// UI.JS — Ícones SVG, acordeão e lightbox compartilhados
// ============================================================

// Gera um ícone SVG a partir dos traçados, evitando repetir os atributos em cada ícone.
function criarIcone(tracados, classeExtra = '') {
    return `<svg class="icone ${classeExtra}" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${tracados}</svg>`;
}

// Biblioteca central de ícones para manter o visual consistente e sem emojis.
const ICONES = {
    chevron: criarIcone('<path d="m6 9 6 6 6-6"/>', 'icone-chevron'),
    externo: criarIcone('<path d="M15 3h6v6"/><path d="M10 14 21 3"/><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>'),
    imagem: criarIcone('<rect width="18" height="18" x="3" y="3" rx="2" ry="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"/>'),
    menu: criarIcone('<path d="M4 6h16"/><path d="M4 12h16"/><path d="M4 18h16"/>'),
    fechar: criarIcone('<path d="M18 6 6 18"/><path d="m6 6 12 12"/>'),
    sol: criarIcone('<circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/>'),
    lua: criarIcone('<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/>'),
};

// Liga um botão a um painel para expandir/recolher, mantendo o estado acessível via aria-expanded.
function vincularAcordeao(botao, painel) {
    botao.addEventListener('click', () => {
        const aberto = painel.classList.toggle('aberto');
        botao.classList.toggle('aberto', aberto);
        botao.setAttribute('aria-expanded', String(aberto));
    });
}

// Abre o lightbox da página com a imagem informada; compartilhado por certificados e projetos.
function abrirLightbox(src) {
    const lightbox = document.getElementById('lightbox');
    const img = document.getElementById('lightbox-img');
    if (!lightbox || !img) return;
    img.src = src;
    lightbox.classList.add('aberto');
}