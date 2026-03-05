/**
 * ドメインモデル定義
 * FE用語コレクション型学習アプリのコアデータ型
 */

/** レアリティ: C=コモン, R=レア, E=エピック */
export type Rarity = 'C' | 'R' | 'E';

/** 学習評価 */
export type ReviewResult = 'again' | 'hard' | 'good' | 'easy';

/** 進化段階: 0=未確認, 1=発見, 2=学習中, 3=習得中, 4=マスター */
export type Stage = 0 | 1 | 2 | 3 | 4;

/** 用語カード */
export interface TermCard {
    /** 一意ID（例: "cpu", "tcp-ip"） */
    id: string;
    /** 用語名 */
    term: string;
    /** 短い説明（1行） */
    short: string;
    /** カテゴリID */
    category: string;
    /** タグ（複数） */
    tags: string[];
    /** レアリティ */
    rarity: Rarity;
    /** 作成日時 (Unix ms) */
    createdAt: number;
    /** 更新日時 (Unix ms) */
    updatedAt: number;
}

/** 用語ごとの学習進捗 */
export interface TermProgress {
    /** 用語ID（TermCard.idと対応） */
    termId: string;
    /** 閲覧回数 */
    seen: number;
    /** 正解回数 */
    recallOk: number;
    /** 不正解回数 */
    recallNg: number;
    /** 親密度（0〜1） */
    familiarity: number;
    /** 進化段階 */
    stage: Stage;
    /** 次回復習日時 (Unix ms) */
    dueAt: number;
    /** 復習間隔（日数） */
    intervalDays: number;
    /** 容易さ係数（SM-2ベース） */
    ease: number;
    /** 最後の評価 */
    lastResult: ReviewResult | null;
}

/** メタデータ（KVS形式） */
export interface Meta {
    /** キー名 */
    key: string;
    /** 値（JSON文字列または数値） */
    value: string | number;
}

/** カテゴリ定義 */
export interface Category {
    /** カテゴリID */
    id: string;
    /** 表示名 */
    name: string;
    /** アイコン（絵文字） */
    icon: string;
    /** 表示順 */
    order: number;
}

/** TermProgress の初期値を生成する */
export function createInitialProgress(termId: string): TermProgress {
    return {
        termId,
        seen: 0,
        recallOk: 0,
        recallNg: 0,
        familiarity: 0,
        stage: 0,
        dueAt: 0,
        intervalDays: 0,
        ease: 2.5,
        lastResult: null,
    };
}
