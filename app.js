const mascote = document.querySelector('.mascote');

const textoGuia = document.querySelector('#texto-guia');
const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
const btnSomResp = document.querySelector('#btn-som-resp');
    let somRespAtivo = false;

function cicloRespiracao() {
    textoGuia.textContent = 'Inspire';
    mascote.classList.add('inspirar');
    tocarSopro('inspirar');

    setTimeout(()=> {
        textoGuia.textContent = 'Segure'; 
    }, 4000); 
    setTimeout(() => {
        textoGuia.textContent = 'Expire';
        mascote.classList.remove('inspirar');
         tocarSopro('expirar');
    }, 6000);
   
}
      
cicloRespiracao()
setInterval(cicloRespiracao, 15000);

function mudarTela(idTela) {
    const telas = document.querySelectorAll('.tela');
    telas.forEach(tela => tela.classList.remove('ativa'));
    document.getElementById(idTela).classList.add('ativa');
}

function tocarSopro(tipo){
    if (!somRespAtivo) return;
    if (audioCtx.state === 'suspended') { audioCtx.resume(); }
    const duracao = 4;
    const tamanhoBuffer = audioCtx.sampleRate * duracao;
    const buffer = audioCtx.createBuffer(1, tamanhoBuffer, audioCtx.sampleRate);
    const dados = buffer.getChannelData(0);
    for (let i = 0; i < tamanhoBuffer; i++) { dados[i] = Math.random() * 2 - 1; }
    const fonte = audioCtx.createBufferSource();
    fonte.buffer = buffer;
    const filtro = audioCtx.createBiquadFilter();
    filtro.type = 'lowpass';
    const ganho = audioCtx.createGain();
    const agora = audioCtx.currentTime;
    if (tipo === 'inspirar') {
        filtro.frequency.setValueAtTime(200, agora);
        filtro.frequency.exponentialRampToValueAtTime(550, agora + duracao);
        ganho.gain.setValueAtTime(0.01, agora);
        ganho.gain.linearRampToValueAtTime(0.15, agora + duracao);
        } else {
            filtro.frequency.setValueAtTime(550, agora);
            filtro.frequency.exponentialRampToValueAtTime(200, agora + duracao);
            ganho.gain.setValueAtTime(0.15, agora);
            ganho.gain.linearRampToValueAtTime(0.01, agora + duracao);
        }
        fonte.connect(filtro);
        filtro.connect(ganho);
        ganho.connect(audioCtx.destination);
        fonte.start(agora);
        fonte.stop(agora + duracao);
}


    btnSomResp.addEventListener('click', () => {
        somRespAtivo = !somRespAtivo;
        btnSomResp.textContent = somRespAtivo ? 'Som Guia: On' : 'Som Guia: Off';
        if (somRespAtivo) { audioCtx.resume(); }
        });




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

            if (navigator.vibrate()); { navigator.vibrate(25); }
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