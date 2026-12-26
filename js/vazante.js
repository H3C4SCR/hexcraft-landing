(() => {
    'use strict';

    // Carrega a demo do Vazante (exportada da Godot para a pasta jogo/) só quando a pessoa clica.
    // Para trocar a versão do jogo, basta substituir os arquivos dentro de jogo/.
    document.addEventListener('DOMContentLoaded', () => {
        const frame = document.getElementById('game-frame');
        const canvas = document.getElementById('game-canvas');
        const cover = document.getElementById('game-cover');
        const play = document.getElementById('game-play');
        const progress = document.getElementById('game-progress');
        const status = document.getElementById('game-status');
        const fullscreen = document.getElementById('game-fullscreen');

        // O jogo ainda não tem botões na tela, então em celular e tablet só avisa.
        if (window.matchMedia('(pointer: coarse)').matches) {
            status.textContent = 'O jogo precisa de teclado ou controle. No celular, melhor abrir depois num computador.';
        }

        const resizeCanvas = () => {
            const scale = window.devicePixelRatio || 1;
            canvas.width = Math.round(frame.clientWidth * scale);
            canvas.height = Math.round(frame.clientHeight * scale);
        };

        const showError = (error) => {
            console.error(error);
            progress.hidden = true;
            play.hidden = false;
            status.textContent = 'O jogo não abriu. Recarregue a página ou tente em outro navegador, como Chrome, Edge ou Firefox.';
        };

        play.addEventListener('click', () => {
            if (typeof Engine === 'undefined' || Engine.getMissingFeatures({ threads: false }).length > 0) {
                showError(new Error('Navegador sem WebGL 2 ou WebAssembly.'));
                return;
            }
            play.hidden = true;
            progress.hidden = false;
            status.textContent = 'Carregando...';
            resizeCanvas();

            const engine = new Engine({
                canvas,
                executable: 'jogo/index',
                canvasResizePolicy: 0,
                focusCanvas: true,
                // Tamanhos em bytes, para a barra de progresso andar mesmo com os arquivos compactados.
                fileSizes: { 'jogo/index.pck': 8615716, 'jogo/index.wasm': 32012415 },
            });
            engine.startGame({
                onProgress: (current, total) => {
                    if (total > 0) {
                        progress.max = total;
                        progress.value = Math.min(current, total);
                    }
                },
            }).then(() => {
                cover.hidden = true;
                fullscreen.disabled = !frame.requestFullscreen;
                new ResizeObserver(resizeCanvas).observe(frame);
                frame.scrollIntoView();
                canvas.focus({ preventScroll: true });
                window.goatcounter?.count?.({ path: 'vazante-abriu', title: 'O jogo abriu', event: true });
            }).catch(showError);
        });

        fullscreen.addEventListener('click', async () => {
            try {
                await frame.requestFullscreen();
                // Onde o navegador deixa, Esc continua pausando o jogo (segurar Esc sai da tela cheia).
                await navigator.keyboard?.lock?.(['Escape']);
            } catch (error) {
                console.warn(error);
            }
            canvas.focus();
        });
    });
})();
