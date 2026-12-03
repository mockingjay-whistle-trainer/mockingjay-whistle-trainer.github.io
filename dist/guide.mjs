import { sequence } from './pitch.mjs';
import { ReferenceAudio } from './reference.mjs';
import { copy } from './language.mjs';

const playButton = document.getElementById('guide-play');
const status = document.getElementById('guide-audio-status');
const language = document.documentElement.lang === 'ru' ? 'ru' : 'en';
const Audio = window.AudioContext || window.webkitAudioContext;
const notes = sequence();
const indices = notes.map((_, index) => index);
let audio;
let reference;

if (Audio) playButton.hidden = false;

playButton.addEventListener('click', async () => {
  playButton.disabled = true;
  status.textContent = '';
  try {
    if (!audio || audio.state === 'closed') {
      audio = new Audio();
      reference = new ReferenceAudio(audio);
      reference.setVolume(55);
    }
    if (audio.state !== 'running') await audio.resume();
    reference.stop();
    reference.playMelody('synth', notes, indices, audio.currentTime + 0.1);
  } catch {
    status.textContent = copy[language].unavailableAudio;
  } finally {
    playButton.disabled = false;
  }
});

window.addEventListener('pagehide', () => reference?.stop());
