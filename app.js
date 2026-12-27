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

const bolhas = document.querySelectorAll('.bolha');
    bolhas.forEach(bolha => {
        bolha.addEventListener('click', () => {
            bolha.classList.add('apertada');
            if (navigator.vibrate) { navigator.vibrate(40); }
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
