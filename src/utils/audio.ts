/**
 * Web Audio APIを利用した軽量なサウンドエフェクトユーティリティ
 * 外部のMP3などのアセットに依存せず、オシレーターを使って合成します。
 */

class AudioSynth {
    private ctx: AudioContext | null = null;
    public isEnabled: boolean = false; // デフォルトはOFF (ユーザーアクションでONにする)
    private initialized: boolean = false;

    // ヘッダーや設定画面でON/OFFを切り替える用
    public toggleAudio(enabled: boolean) {
        this.isEnabled = enabled;
        // 有効化され、かつ未初期化なら初期化（ユーザーアクションが必要）
        if (enabled && !this.initialized) {
            this.init();
        }
    }

    public init() {
        if (!this.initialized && typeof window !== 'undefined') {
            const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
            if (AudioContextClass) {
                this.ctx = new AudioContextClass();
                this.initialized = true;

                // 初回のアクションでコンテキストを再開する（ブラウザの自動再生ブロック回避）
                if (this.ctx.state === 'suspended') {
                    this.ctx.resume();
                }
            }
        }
    }

    private playTone(freq: number, type: OscillatorType, startTime: number, duration: number, vol: number = 0.1) {
        if (!this.isEnabled || !this.ctx) return;
        if (this.ctx.state === 'suspended') this.ctx.resume();

        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();

        osc.type = type;
        osc.frequency.setValueAtTime(freq, startTime);

        // エンベロープ（音の立ち上がりと減衰）
        gain.gain.setValueAtTime(0, startTime);
        gain.gain.linearRampToValueAtTime(vol, startTime + 0.05);
        gain.gain.exponentialRampToValueAtTime(0.001, startTime + duration);

        osc.connect(gain);
        gain.connect(this.ctx.destination);

        osc.start(startTime);
        osc.stop(startTime + duration);
    }

    // --- 各種エフェクト ---

    /** 「ティロン」という軽い成功音 */
    public playCorrect() {
        if (!this.isEnabled || !this.ctx) return;
        const now = this.ctx.currentTime;
        this.playTone(880, 'sine', now, 0.15, 0.15); // A5
        this.playTone(1318.51, 'sine', now + 0.1, 0.3, 0.15); // E6
    }

    /** 「ブッ」という不正解/やり直し音 */
    public playIncorrect() {
        if (!this.isEnabled || !this.ctx) return;
        const now = this.ctx.currentTime;
        this.playTone(150, 'sawtooth', now, 0.2, 0.1);
    }

    /** パック開封（フリップ）時のキラキラ音 */
    public playPackFlip() {
        if (!this.isEnabled || !this.ctx) return;
        const now = this.ctx.currentTime;
        this.playTone(1046.50, 'sine', now, 0.1, 0.1); // C6
        this.playTone(1318.51, 'sine', now + 0.05, 0.1, 0.1); // E6
        this.playTone(1567.98, 'sine', now + 0.1, 0.2, 0.1); // G6
        this.playTone(2093.00, 'sine', now + 0.15, 0.4, 0.1); // C7
    }

    /** お祝いファンファーレ（目標達成時など） */
    public playFanfare() {
        if (!this.isEnabled || !this.ctx) return;
        const now = this.ctx.currentTime;
        this.playTone(523.25, 'triangle', now, 0.2, 0.1); // C5
        this.playTone(523.25, 'triangle', now + 0.2, 0.2, 0.1); // C5
        this.playTone(523.25, 'triangle', now + 0.4, 0.2, 0.1); // C5
        this.playTone(659.25, 'triangle', now + 0.6, 0.6, 0.15); // E5
        this.playTone(783.99, 'triangle', now + 0.8, 0.8, 0.15); // G5
    }
}

export const audioSynth = new AudioSynth();
