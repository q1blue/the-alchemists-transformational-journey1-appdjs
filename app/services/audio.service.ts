import { TNSPlayer } from '@nativescript/audio';

let backgroundMusic: TNSPlayer;

export function initializeAudio() {
    backgroundMusic = new TNSPlayer();
    backgroundMusic.debug = false;
    
    // Load ambient mystical soundtrack
    backgroundMusic.audioFile = '~/audio/ambient_mystical.mp3';
    backgroundMusic.loop = true;
    backgroundMusic.volume = 0.5;
}

export function playBackgroundMusic() {
    backgroundMusic.play();
}

export function pauseBackgroundMusic() {
    backgroundMusic.pause();
}

export function playSpellSound(spellName: string) {
    const spellPlayer = new TNSPlayer();
    spellPlayer.audioFile = `~/audio/spells/${spellName}.mp3`;
    spellPlayer.play();
}