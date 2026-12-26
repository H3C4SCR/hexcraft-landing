(() => {
    'use strict';

    // Contagem de visitas com o GoatCounter, sem cookies.
    // O painel fica em https://hexcraft.goatcounter.com e o código é o começo desse endereço.
    // Para desligar, deixe vazio. Se trocar o código, troque também o endereço no .htaccess.
    const CODIGO = 'hexcraft';

    // Só conta no site oficial, não em cópias nem em testes locais.
    if (!CODIGO || !/^(www\.)?hexcraft\.com\.br$/.test(location.hostname)) return;

    window.goatcounter = { endpoint: `https://${CODIGO}.goatcounter.com/count` };
    const script = document.createElement('script');
    script.src = 'js/count.js';
    document.head.append(script);
})();
