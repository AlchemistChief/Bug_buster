export class SoundSystem {
    constructor() {
        this.muted = false;
        this.ctx = null;
        this.musicInterval = null;
        this.isMusicPlaying = false;
    }

    initContext() {
        if (!this.ctx) {
            const AudioCtx = window.AudioContext || window.webkitAudioContext;
            if (AudioCtx) this.ctx = new AudioCtx();
        }
        if (this.ctx && this.ctx.state === "suspended") {
            this.ctx.resume();
        }
    }

    playTone(freq, type, duration, vol = 0.12, slideTo = null) {
        if (this.muted) return;
        this.initContext();
        if (!this.ctx) return;

        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = type;
        osc.frequency.setValueAtTime(freq, this.ctx.currentTime);
        if (slideTo) {
            osc.frequency.exponentialRampToValueAtTime(slideTo, this.ctx.currentTime + duration);
        }

        gain.gain.setValueAtTime(vol, this.ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + duration);

        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start();
        osc.stop(this.ctx.currentTime + duration);
    }

    startBackgroundMusic() {
        if (this.isMusicPlaying) return;
        this.isMusicPlaying = true;

        // Ein entspannter 8-Bit Chiptune Lo-Fi Loop passend zum DHBW-Informatik-Setting
        const melodyNotes = [220, 247, 261, 293, 329, 349, 392, 440];
        let step = 0;

        this.musicInterval = setInterval(() => {
            if (this.muted || !this.isMusicPlaying) return;
            const note = melodyNotes[step % melodyNotes.length];
            // Bass-Begleitung abwechselnd
            if (step % 2 === 0) {
                this.playTone(110, "triangle", 0.3, 0.05);
            }
            this.playTone(note, "sine", 0.25, 0.04);
            step++;
        }, 550);
    }

    stopBackgroundMusic() {
        this.isMusicPlaying = false;
        if (this.musicInterval) {
            clearInterval(this.musicInterval);
            this.musicInterval = null;
        }
    }

    playJump() {
        this.playTone(260, "square", 0.14, 0.08, 520);
    }

    playCollect() {
        this.playTone(580, "sine", 0.1, 0.12, 880);
    }

    playPowerUp() {
        this.playTone(400, "triangle", 0.25, 0.14, 950);
    }

    playHit() {
        this.playTone(180, "sawtooth", 0.28, 0.14, 65);
    }

    playBossStomp() {
        this.playTone(320, "square", 0.18, 0.15, 140);
    }

    playSuccess() {
        this.playTone(523, "triangle", 0.12, 0.12);
        setTimeout(() => this.playTone(659, "triangle", 0.12, 0.12), 100);
        setTimeout(() => this.playTone(784, "triangle", 0.22, 0.14), 200);
    }
}
