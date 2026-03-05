/**
 * Dexie（IndexedDB）データベーススキーマ定義
 */

import Dexie, { type EntityTable } from 'dexie';
import type { TermCard, TermProgress, Meta } from '../domain/models';

/** アプリのデータベース */
const db = new Dexie('FEVocabCollectorDB') as Dexie & {
    cards: EntityTable<TermCard, 'id'>;
    progress: EntityTable<TermProgress, 'termId'>;
    meta: EntityTable<Meta, 'key'>;
};

// スキーマ定義（バージョン1）
db.version(1).stores({
    cards: 'id, term, category, rarity, *tags',
    progress: 'termId, stage, dueAt',
    meta: 'key',
});

export { db };
