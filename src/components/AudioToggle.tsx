import { useState, useEffect } from 'react';
import { audioSynth } from '../utils/audio';

export function AudioToggle() {
    // デフォルトはオフ。localStorageに保存しても良いが、簡素に毎回リセットで。
    const [enabled, setEnabled] = useState(false);

    useEffect(() => {
        // コンポーネントマウント時にaudioSynthと同期
        setEnabled(audioSynth.isEnabled);
    }, []);

    const handleToggle = () => {
        const nextState = !enabled;
        setEnabled(nextState);
        audioSynth.toggleAudio(nextState);
    };

    return (
        <button
            onClick={handleToggle}
            className="fixed top-4 right-4 z-50 w-10 h-10 rounded-full bg-[var(--color-bg-secondary)] border-2 border-[var(--color-border)] shadow-md flex items-center justify-center text-xl cursor-pointer hover:scale-110 active:scale-95 transition-transform"
            aria-label={enabled ? '音声をオフにする' : '音声をオンにする'}
            title={enabled ? '音声: ON' : '音声: OFF'}
        >
            {enabled ? '🔊' : '🔇'}
        </button>
    );
}
