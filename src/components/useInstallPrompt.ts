import { useState, useEffect } from 'react';

// windowイベントの型拡張
interface BeforeInstallPromptEvent extends Event {
    readonly platforms: string[];
    readonly userChoice: Promise<{
        outcome: 'accepted' | 'dismissed';
        platform: string;
    }>;
    prompt(): Promise<void>;
}

export function useInstallPrompt() {
    const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null);
    const [isInstallable, setIsInstallable] = useState(false);

    useEffect(() => {
        const handleBeforeInstallPrompt = (e: Event) => {
            // デフォルトのプロンプト表示をキャンセル
            e.preventDefault();
            // 後で表示できるようにイベントを保存
            setDeferredPrompt(e as BeforeInstallPromptEvent);
            // インストール可能フラグを立てる
            setIsInstallable(true);
        };

        const handleAppInstalled = () => {
            // インストール完了したら非表示に
            setIsInstallable(false);
            setDeferredPrompt(null);
        };

        window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
        window.addEventListener('appinstalled', handleAppInstalled);

        return () => {
            window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
            window.removeEventListener('appinstalled', handleAppInstalled);
        };
    }, []);

    const promptInstall = async () => {
        if (!deferredPrompt) {
            return;
        }

        // ダイアログを表示
        deferredPrompt.prompt();

        // ユーザーの選択を待つ
        const { outcome } = await deferredPrompt.userChoice;
        console.log(`User response to the install prompt: ${outcome}`);

        // プロンプトは一度しか使用できないのでリセットする
        setDeferredPrompt(null);
        setIsInstallable(false);
    };

    return { isInstallable, promptInstall };
}
