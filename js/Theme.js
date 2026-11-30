// ============================================================
// THEME.JS — Alternância entre modo escuro e modo claro
// ============================================================

// Liga o botão da navbar ao tema; o tema inicial já foi definido por um script no <head> do index.html.
function initTheme() {
    const html = document.documentElement;
    const botao = document.getElementById('tema-toggle');
    const metaCor = document.querySelector('meta[name="theme-color"]');

    // Atualiza ícone, rótulo acessível e cor da barra do navegador conforme o tema ativo.
    function atualizarBotao() {
        const claro = html.getAttribute('data-tema') === 'light';
        if (botao) {
            // No tema claro mostra a lua (ir para escuro); no escuro mostra o sol (ir para claro).
            botao.innerHTML = claro ? ICONES.lua : ICONES.sol;
            botao.setAttribute('aria-label', claro ? 'Ativar modo escuro' : 'Ativar modo claro');
            botao.setAttribute('title', claro ? 'Modo escuro' : 'Modo claro');
        }
        if (metaCor) metaCor.setAttribute('content', claro ? '#EFDFC5' : '#252B2B');
    }

    // Aplica o tema, guarda a escolha e pede à esfera 3D que redesenhe com a cor nova.
    function aplicarTema(tema) {
        html.setAttribute('data-tema', tema);
        try { localStorage.setItem('tema', tema); } catch (e) {}
        atualizarBotao();
        if (window.esferaFundo) window.esferaFundo.refresh();
    }

    if (botao) {
        botao.addEventListener('click', () => {
            aplicarTema(html.getAttribute('data-tema') === 'light' ? 'dark' : 'light');
        });
    }

    atualizarBotao();
}
