import { GAME_SETTINGS } from "../config/gameConfig.js";

/**
 * Sound effects are synthesized with Web Audio. Background music is the only
 * external audio file and is loaded from public/assets/sounds/background.mp3.
 */
export class SoundSystem {
    constructor() {
        this.muted = false;
        this.context = null;
        this.music = null;
        this.musicRequested = false;
        this.musicUnavailable = false;
    }

    initContext() {
        if (typeof window === "undefined") return null;

        if (!this.context) {
            const AudioContext = window.AudioContext || window.webkitAudioContext;
            if (AudioContext) this.context = new AudioContext();
        }

        if (this.context?.state === "suspended") {
            this.context.resume().catch(() => { });
        }
        return this.context;
    }

    playTone(frequency, type, duration, volume = 0.1, slideTo = null, delay = 0) {
        if (this.muted) return;

        const context = this.initContext();
        if (!context) return;

        const startAt = context.currentTime + Math.max(0, delay);
        const endAt = startAt + Math.max(0.025, duration);
        const oscillator = context.createOscillator();
        const gain = context.createGain();

        oscillator.type = type;
        oscillator.frequency.setValueAtTime(frequency, startAt);
        if (slideTo && slideTo > 0) {
            oscillator.frequency.exponentialRampToValueAtTime(slideTo, endAt);
        }

        gain.gain.setValueAtTime(Math.max(0.0001, volume), startAt);
        gain.gain.exponentialRampToValueAtTime(0.0001, endAt);

        oscillator.connect(gain);
        gain.connect(context.destination);
        oscillator.start(startAt);
        oscillator.stop(endAt + 0.01);
    }

    startBackgroundMusic() {
        this.musicRequested = true;
        if (!GAME_SETTINGS.backgroundMusicPath || this.muted || this.musicUnavailable || typeof Audio === "undefined") return;

        if (!this.music) {
            try {
                this.music = new Audio(GAME_SETTINGS.backgroundMusicPath);
                this.music.loop = true;
                this.music.preload = "auto";
                this.music.volume = 0.28;
                this.music.addEventListener("error", () => {
                    this.musicUnavailable = true;
                }, { once: true });
            } catch {
                this.musicUnavailable = true;
                return;
            }
        }

        // Browsers may block playback until the first user gesture. The menu
        // and game start handlers call initContext(), and this method is safe
        // to call again after that gesture.
        const playResult = this.music.play();
        if (playResult?.catch) playResult.catch(() => { });
    }

    stopBackgroundMusic() {
        this.musicRequested = false;
        if (!this.music) return;
        this.music.pause();
        this.music.currentTime = 0;
    }

    toggleMuted() {
        this.muted = !this.muted;
        if (this.muted) {
            this.music?.pause();
        } else {
            this.initContext();
            if (this.musicRequested) this.startBackgroundMusic();
        }
        return this.muted;
    }

    playJump() {
        this.playTone(260, "square", 0.14, 0.075, 520);
    }

    playCollect() {
        this.playTone(580, "sine", 0.1, 0.11, 880);
        this.playTone(880, "sine", 0.09, 0.07, 1180, 0.075);
    }

    playPowerUp() {
        this.playTone(400, "triangle", 0.2, 0.11, 760);
        this.playTone(760, "triangle", 0.2, 0.08, 1050, 0.13);
    }

    playHit() {
        this.playTone(180, "sawtooth", 0.25, 0.12, 65);
    }

    playBossStomp() {
        this.playTone(320, "square", 0.16, 0.12, 140);
    }

    playSuccess() {
        this.playTone(523, "triangle", 0.13, 0.1, null, 0);
        this.playTone(659, "triangle", 0.13, 0.1, null, 0.12);
        this.playTone(784, "triangle", 0.22, 0.12, null, 0.24);
    }
}
