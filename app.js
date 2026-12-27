const mascote = document.querySelector('.mascote');

const textoGuia = document.querySelector('#texto-guia');

function cicloRespiracao() {
    textoGuia.textContent = 'Inspire';
    mascote.classList.add('inspirar');

    setTimeout(()=> {
        textoGuia.textContent = 'Segure'; 
    }, 4000); 
    setTimeout(() => {
        textoGuia.textContent = 'Expire';
        mascote.classList.remove('inspirar');
    }, 6000);
}
      
cicloRespiracao()
setInterval(cicloRespiracao, 10000);

function mudarTela(idTela) {
    const telas = document.querySelectorAll('.tela');
    telas.forEach(tela => tela.classList.remove('ativa'));
    document.getElementById(idTela).classList.add('ativa');
}

const audioCtx = new (window.AudioContext || window.webkitAudioContext)();

function tocarPop() {
    if (audioCtx.state === 'suspended') { audioCtx.resume(); }
    const oscilador = audioCtx.createOscillator();
    const ganho = audioCtx.createGain();
    oscilador.type = 'sine';
    oscilador.frequency.setValueAtTime(180, audioCtx.currentTime);
    oscilador.frequency.exponentialRampToValueAtTime(420, audioCtx.currentTime + 0.08);
    ganho.gain.setValueAtTime(0.3, audioCtx.currentTime);
    ganho.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.08);
    oscilador.connect(ganho);
    ganho.connect(audioCtx.destination);
    oscilador.start();
    oscilador.stop(audioCtx.currentTime + 0.08);
}

    

const bolhas = document.querySelectorAll('.bolha');
    bolhas.forEach(bolha => {
        bolha.addEventListener('click', () => {
            bolha.classList.add('apertada');
            tocarPop();

            if (navigator.vibrate(25)); { navigator.vibrate(40); }
            setTimeout(() => { bolha.classList.remove('apertada'); }, 1500);
            });
});

const sliders = document.querySelectorAll('.slider-som');
    sliders.forEach(slider => {
        slider.addEventListener('input', () => {
            const idAudio = slider.getAttribute('data-audio');
            const audio = document.getElementById(idAudio);
            const volume = parseFloat(slider.value);
            audio.volume = volume;
            if (volume > 0 && audio.paused) { audio.play(); }
            else if (volume === 0) { audio.pause(); }
    });
});

if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('sw.js');
}