(() => {
    'use strict';

    // Contagem de visitas com o GoatCounter, sem cookies.
    // Para ligar: crie a conta em goatcounter.com e escreva aqui o código escolhido.
    // Exemplo: se o painel é https://hexcraft.goatcounter.com, o código é 'hexcraft'.
    // Vazio, nada é carregado nem enviado.
    const CODIGO = '';

    // Só conta no site oficial, não em cópias nem em testes locais.
    if (!CODIGO || !/^(www\.)?hexcraft\.com\.br$/.test(location.hostname)) return;

    window.goatcounter = { endpoint: `https://${CODIGO}.goatcounter.com/count` };
    const script = document.createElement('script');
    script.src = 'js/count.js';
    document.head.append(script);
})();
