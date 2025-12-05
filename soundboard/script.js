const soundFiles = {
    dog: 'sounds/dog.mp3',
    clap: 'sounds/clap.mp3',
    pop: 'sounds/pop.mp3',
    laugh: 'sounds/laugh.mp3',
    bell: 'sounds/bell.mp3',
    boing: 'sounds/boing.mp3'
};

const sounds = {};
for (const key in soundFiles) {
    sounds[key] = new Audio(soundFiles[key]);
}

document.querySelectorAll('.sound-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        const soundKey = btn.dataset.sound;
        const audio = sounds[soundKey];
        audio.currentTime = 0; 
        audio.play();
    });
});

const volumeSlider = document.getElementById('volume');
volumeSlider.addEventListener('input', () => {
    const volume = volumeSlider.value;
    for (const snd in sounds) {
        sounds[snd].volume = volume;
    }
});

const muteBtn = document.getElementById('muteBtn');
let muted = false;

muteBtn.addEventListener('click', () => {
    muted = !muted;
    for (const snd in sounds) {
        sounds[snd].muted = muted;
    }
    muteBtn.textContent = muted ? "Unmute" : "Mute";
});
