/**
 * シード用語データ（初期・更新投入用）
 * FE試験の主要用語を全9カテゴリ・159語網羅
 */

import type { TermCard } from '../domain/models';
import { createInitialProgress } from '../domain/models';
import { db } from '../db/db';
import { bulkInsertCards, bulkInsertProgress } from '../db/repo';

const now = Date.now();

/** シード用語データ (159語) */
export const SEED_CARDS: TermCard[] = [
    // --- 基礎理論 (20語) ---
    { id: 'binary', term: '2進数', short: '0と1の2つの数字だけで数値を表現する記数法', category: 'technology-basics', tags: ['数値表現'], rarity: 'C', createdAt: now, updatedAt: now },
    { id: 'hexadecimal', term: '16進数', short: '0〜9とA〜Fの16個の文字で数値を表現する記数法', category: 'technology-basics', tags: ['数値表現'], rarity: 'C', createdAt: now, updatedAt: now },
    { id: 'logical-and', term: '論理積 (AND)', short: 'すべての入力が1のときだけ1を出力する論理演算', category: 'technology-basics', tags: ['論理演算'], rarity: 'C', createdAt: now, updatedAt: now },
    { id: 'logical-or', term: '論理和 (OR)', short: '入力のいずれかが1であれば1を出力する論理演算', category: 'technology-basics', tags: ['論理演算'], rarity: 'C', createdAt: now, updatedAt: now },
    { id: 'logical-xor', term: '排他的論理和 (XOR)', short: '入力が互いに異なるときに1を出力する論理演算', category: 'technology-basics', tags: ['論理演算'], rarity: 'R', createdAt: now, updatedAt: now },
    { id: 'complement', term: '補数', short: 'マイナスの数値を表現するためにビット反転して1を足した数', category: 'technology-basics', tags: ['数値表現'], rarity: 'R', createdAt: now, updatedAt: now },
    { id: 'floating-point', term: '浮動小数点数', short: '符号、指数部、仮数部を用いて実数を表現する形式', category: 'technology-basics', tags: ['数値表現'], rarity: 'E', createdAt: now, updatedAt: now },
    { id: 'arithmetic-shift', term: '算術シフト', short: '符号ビットを保持したままビット列を左右にずらす乗除算', category: 'technology-basics', tags: ['シフト演算'], rarity: 'E', createdAt: now, updatedAt: now },
    { id: 'logical-shift', term: '論理シフト', short: '符号を考慮せず単純にビット列を全体的にずらす演算', category: 'technology-basics', tags: ['シフト演算'], rarity: 'R', createdAt: now, updatedAt: now },
    { id: 'algorithm', term: 'アルゴリズム', short: '問題を解くための手順や計算方法を明確に定義したもの', category: 'technology-basics', tags: ['アルゴリズム'], rarity: 'C', createdAt: now, updatedAt: now },
    { id: 'stack', term: 'スタック', short: '後入れ先出し（LIFO）のデータ構造', category: 'technology-basics', tags: ['データ構造'], rarity: 'C', createdAt: now, updatedAt: now },
    { id: 'queue', term: 'キュー', short: '先入れ先出し（FIFO）のデータ構造', category: 'technology-basics', tags: ['データ構造'], rarity: 'C', createdAt: now, updatedAt: now },
    { id: 'list', term: 'リスト', short: 'データと次のデータへのポインタをセットで持つデータ構造', category: 'technology-basics', tags: ['データ構造'], rarity: 'C', createdAt: now, updatedAt: now },
    { id: 'tree', term: '木構造', short: '階層関係（親と子）でデータを管理するデータ構造', category: 'technology-basics', tags: ['データ構造'], rarity: 'R', createdAt: now, updatedAt: now },
    { id: 'hash', term: 'ハッシュ法', short: '計算式を用いてデータの格納位置を直接決定する探索法', category: 'technology-basics', tags: ['探索'], rarity: 'R', createdAt: now, updatedAt: now },
    { id: 'selection-sort', term: '選択ソート', short: '未整列部分から最小（最大）を探して先頭と交換するソート', category: 'technology-basics', tags: ['ソート'], rarity: 'R', createdAt: now, updatedAt: now },
    { id: 'quick-sort', term: 'クイックソート', short: '基準値より大小で分割を繰り返す、最も高速なソートの一つ', category: 'technology-basics', tags: ['ソート'], rarity: 'E', createdAt: now, updatedAt: now },
    { id: 'merge-sort', term: 'マージソート', short: 'データを分割して、マージしながら整列を繰り返すソート', category: 'technology-basics', tags: ['ソート'], rarity: 'R', createdAt: now, updatedAt: now },
    { id: 'binary-search', term: '二分探索', short: 'ソート済みデータを半分に分割しながら目的の値を探す探索法', category: 'technology-basics', tags: ['探索'], rarity: 'R', createdAt: now, updatedAt: now },
    { id: 'big-o', term: 'オーダ (O記法)', short: 'アルゴリズムの計算量や実行時間がデータ量にどう依存するかを表す記法', category: 'technology-basics', tags: ['アルゴリズム'], rarity: 'E', createdAt: now, updatedAt: now },

    // --- コンピュータシステム (20語) ---
    { id: 'cpu', term: 'CPU', short: 'プログラムの命令を解釈・実行する中央処理装置', category: 'computer-system', tags: ['ハードウェア'], rarity: 'C', createdAt: now, updatedAt: now },
    { id: 'rom', term: 'ROM', short: '読み出し専用で電源を切ってもデータが消えない不揮発性メモリ', category: 'computer-system', tags: ['メモリ'], rarity: 'C', createdAt: now, updatedAt: now },
    { id: 'ram', term: 'RAM', short: 'データの読み書きが可能な揮発性メモリ。主記憶装置に利用される', category: 'computer-system', tags: ['メモリ'], rarity: 'C', createdAt: now, updatedAt: now },
    { id: 'flash-memory', term: 'フラッシュメモリ', short: '電気的にデータの書き換えが可能な不揮発性半導体メモリ', category: 'computer-system', tags: ['メモリ'], rarity: 'C', createdAt: now, updatedAt: now },
    { id: 'hdd', term: 'HDD', short: '磁気ディスクを回転させてデータを読み書きする大容量記憶装置', category: 'computer-system', tags: ['ストレージ'], rarity: 'C', createdAt: now, updatedAt: now },
    { id: 'ssd', term: 'SSD', short: 'フラッシュメモリを用いた、高速で衝撃に強い記憶装置', category: 'computer-system', tags: ['ストレージ'], rarity: 'C', createdAt: now, updatedAt: now },
    { id: 'register', term: 'レジスタ', short: 'CPU内部にある、演算データや命令を一時的に記憶する超高速メモリ', category: 'computer-system', tags: ['CPU'], rarity: 'R', createdAt: now, updatedAt: now },
    { id: 'cache-memory', term: 'キャッシュメモリ', short: 'CPUとメインメモリの速度差を埋める高速な記憶装置', category: 'computer-system', tags: ['メモリ'], rarity: 'R', createdAt: now, updatedAt: now },
    { id: 'clock-frequency', term: 'クロック周波数', short: 'CPUが動作するタイミングを合わせるための信号の1秒間の回数', category: 'computer-system', tags: ['CPU'], rarity: 'C', createdAt: now, updatedAt: now },
    { id: 'multi-core', term: 'マルチコア', short: '1つのCPUパッケージ内に複数のプロセッサコアを搭載すること', category: 'computer-system', tags: ['CPU'], rarity: 'R', createdAt: now, updatedAt: now },
    { id: 'pipeline', term: 'パイプライン処理', short: '複数の命令をベルトコンベアのように少しずつ並行して実行する方式', category: 'computer-system', tags: ['CPU'], rarity: 'E', createdAt: now, updatedAt: now },
    { id: 'os', term: 'OS', short: 'ハードウェアとソフトウェアを管理する基本ソフトウェア', category: 'computer-system', tags: ['ソフトウェア'], rarity: 'C', createdAt: now, updatedAt: now },
    { id: 'virtual-memory', term: '仮想記憶', short: '主記憶と補助記憶を組み合わせて見かけ上の記憶容量を拡大する方式', category: 'computer-system', tags: ['OS'], rarity: 'R', createdAt: now, updatedAt: now },
    { id: 'multi-task', term: 'マルチタスク', short: 'OSが複数のアプリケーションプログラムを同時に実行しているように見せる機能', category: 'computer-system', tags: ['OS'], rarity: 'C', createdAt: now, updatedAt: now },
    { id: 'thread', term: 'スレッド', short: 'OSがCPUに処理を割り当てる際の、プロセスより細かい実行単位', category: 'computer-system', tags: ['OS'], rarity: 'R', createdAt: now, updatedAt: now },
    { id: 'paging', term: 'ページング方式', short: '仮想記憶において、記憶領域を固定長（ページ）に分割して管理する方式', category: 'computer-system', tags: ['OS'], rarity: 'E', createdAt: now, updatedAt: now },
    { id: 'fragmentation', term: 'フラグメンテーション', short: '記憶領域の確保と解放を繰り返すことで、細片化された空き領域ができる現象', category: 'computer-system', tags: ['OS'], rarity: 'R', createdAt: now, updatedAt: now },
    { id: 'device-driver', term: 'デバイスドライバ', short: 'PCに接続された周辺機器をOSから制御するためのソフトウェア', category: 'computer-system', tags: ['OS'], rarity: 'C', createdAt: now, updatedAt: now },
    { id: 'spooling', term: 'スプーリング', short: '低速な周辺機器とのデータ転送において、補助記憶装置を仲介させる処理', category: 'computer-system', tags: ['OS'], rarity: 'E', createdAt: now, updatedAt: now },
    { id: 'dma', term: 'DMA', short: 'CPUを介さずに、主記憶と周辺機器との間で直接データ転送を行う方式', category: 'computer-system', tags: ['ハードウェア'], rarity: 'E', createdAt: now, updatedAt: now },

    // --- 技術要素 (22語) ---
    { id: 'rdb', term: '関係データベース', short: 'データを表（テーブル）形式で管理するデータベース方式', category: 'technology-elements', tags: ['データベース'], rarity: 'C', createdAt: now, updatedAt: now },
    { id: 'sql', term: 'SQL', short: '関係データベースの操作や定義を行うための問合せ言語', category: 'technology-elements', tags: ['データベース'], rarity: 'C', createdAt: now, updatedAt: now },
    { id: 'primary-key', term: '主キー', short: 'データベースの表において、行を一意に特定するための列（カラム）', category: 'technology-elements', tags: ['データベース'], rarity: 'C', createdAt: now, updatedAt: now },
    { id: 'foreign-key', term: '外部キー', short: '他の表の主キーを参照し、表同士の関連付けを行うための列', category: 'technology-elements', tags: ['データベース'], rarity: 'R', createdAt: now, updatedAt: now },
    { id: 'normalization', term: '正規化', short: 'データの重複や矛盾を排除するため、表を適切な形に分割すること', category: 'technology-elements', tags: ['データベース'], rarity: 'R', createdAt: now, updatedAt: now },
    { id: 'transaction', term: 'トランザクション', short: 'データベースにおいて、分割できない一連の処理のまとまり', category: 'technology-elements', tags: ['データベース'], rarity: 'C', createdAt: now, updatedAt: now },
    { id: 'acid', term: 'ACID特性', short: 'トランザクション処理に求められる「原子性・一貫性・独立性・耐久性」の総称', category: 'technology-elements', tags: ['データベース'], rarity: 'E', createdAt: now, updatedAt: now },
    { id: 'exclusive-control', term: '排他制御', short: '複数人が同時にデータを更新する際、データの破損を防ぐ仕組み（ロック等）', category: 'technology-elements', tags: ['データベース'], rarity: 'R', createdAt: now, updatedAt: now },
    { id: 'index', term: 'インデックス', short: 'データベースの検索速度を向上させるための索引データ', category: 'technology-elements', tags: ['データベース'], rarity: 'R', createdAt: now, updatedAt: now },
    { id: 'tcp-ip', term: 'TCP/IP', short: 'インターネット通信の標準として広く用いられる通信プロトコル群', category: 'technology-elements', tags: ['ネットワーク'], rarity: 'C', createdAt: now, updatedAt: now },
    { id: 'mac-address', term: 'MACアドレス', short: 'ネットワーク機器に割り当てられた、世界中で一意の物理的な識別番号', category: 'technology-elements', tags: ['ネットワーク'], rarity: 'C', createdAt: now, updatedAt: now },
    { id: 'ip-address', term: 'IPアドレス', short: 'TCP/IPネットワークにおいて、通信相手を識別するための論理的なアドレス', category: 'technology-elements', tags: ['ネットワーク'], rarity: 'C', createdAt: now, updatedAt: now },
    { id: 'dns', term: 'DNS', short: 'ドメイン名とIPアドレスを相互に変換する仕組み', category: 'technology-elements', tags: ['ネットワーク'], rarity: 'R', createdAt: now, updatedAt: now },
    { id: 'dhcp', term: 'DHCP', short: 'ネットワーク接続機器に対して、IPアドレスなどを自動的に割り当てるプロトコル', category: 'technology-elements', tags: ['ネットワーク'], rarity: 'R', createdAt: now, updatedAt: now },
    { id: 'http', term: 'HTTP', short: 'WebブラウザとWebサーバ間でHTML等のデータを送受信するプロトコル', category: 'technology-elements', tags: ['ネットワーク'], rarity: 'C', createdAt: now, updatedAt: now },
    { id: 'encryption', term: '暗号化', short: 'データを第三者に読めないように、特定の規則に従って変換すること', category: 'technology-elements', tags: ['セキュリティ'], rarity: 'C', createdAt: now, updatedAt: now },
    { id: 'common-key', term: '共通鍵暗号方式', short: '暗号化と復号に同じ鍵を使用する方式', category: 'technology-elements', tags: ['セキュリティ'], rarity: 'R', createdAt: now, updatedAt: now },
    { id: 'public-key', term: '公開鍵暗号方式', short: '暗号化に公開鍵、復号に自身の秘密鍵を使用する方式', category: 'technology-elements', tags: ['セキュリティ'], rarity: 'R', createdAt: now, updatedAt: now },
    { id: 'ssl-tls', term: 'SSL/TLS', short: 'インターネット上で通信を暗号化し、盗聴や改ざんを防ぐプロトコル', category: 'technology-elements', tags: ['セキュリティ', 'ネットワーク'], rarity: 'C', createdAt: now, updatedAt: now },
    { id: 'firewall', term: 'ファイアウォール', short: '内部ネットワークと外部ネットワークの間で不正な通信を遮断する仕組み', category: 'technology-elements', tags: ['セキュリティ'], rarity: 'C', createdAt: now, updatedAt: now },
    { id: 'malware', term: 'マルウェア', short: 'コンピュータウイルス等の、悪意のあるソフトウェアの総称', category: 'technology-elements', tags: ['セキュリティ'], rarity: 'C', createdAt: now, updatedAt: now },
    { id: 'targeted-attack', term: '標的型攻撃', short: '特定の組織に狙いを定め、機密情報を窃取しようとするサイバー攻撃', category: 'technology-elements', tags: ['セキュリティ'], rarity: 'R', createdAt: now, updatedAt: now },

    // --- 開発技術 (18語) ---
    { id: 'waterfall', term: 'ウォーターフォールモデル', short: '要件定義→設計→プログラミング→テストと、上から下へ順番に進める開発手法', category: 'development', tags: ['開発モデル'], rarity: 'C', createdAt: now, updatedAt: now },
    { id: 'agile', term: 'アジャイル開発', short: '数週間程度の短い反復サイクルで、要求変更に柔軟に対応する開発手法', category: 'development', tags: ['開発モデル'], rarity: 'C', createdAt: now, updatedAt: now },
    { id: 'spiral', term: 'スパイラルモデル', short: '独立性の高いシステム部分ごとに、設計・実装・テストを繰り返して完成度を高める手法', category: 'development', tags: ['開発モデル'], rarity: 'R', createdAt: now, updatedAt: now },
    { id: 'prototyping', term: 'プロトタイピングモデル', short: '開発初期に試作品（プロトタイプ）を作成し、ユーザの要求を確認しながら進める手法', category: 'development', tags: ['開発モデル'], rarity: 'R', createdAt: now, updatedAt: now },
    { id: 'devops', term: 'DevOps', short: '開発担当（Dev）と運用担当（Ops）が密接に連携し、迅速にシステムを提供・改善する取り組み', category: 'development', tags: ['開発手法'], rarity: 'R', createdAt: now, updatedAt: now },
    { id: 'oop', term: 'オブジェクト指向', short: 'データとそれに対する手続きを「オブジェクト」としてまとめるプログラミング手法', category: 'development', tags: ['プログラミング'], rarity: 'C', createdAt: now, updatedAt: now },
    { id: 'encapsulation', term: 'カプセル化', short: 'オブジェクトのデータと操作をまとめ、外部から直接改変できないように隠蔽すること', category: 'development', tags: ['プログラミング'], rarity: 'R', createdAt: now, updatedAt: now },
    { id: 'inheritance', term: '継承', short: '既存のクラスの性質を引き継いで、新しいクラスを作成するオブジェクト指向の機能', category: 'development', tags: ['プログラミング'], rarity: 'R', createdAt: now, updatedAt: now },
    { id: 'polymorphism', term: 'ポリモーフィズム (多様性)', short: '同じ命令を送っても、受け取るオブジェクトによって異なる動作をすること', category: 'development', tags: ['プログラミング'], rarity: 'E', createdAt: now, updatedAt: now },
    { id: 'uml', term: 'UML', short: 'オブジェクト指向設計において、システムの構造や振る舞いを記述する統一モデリング言語', category: 'development', tags: ['設計図'], rarity: 'R', createdAt: now, updatedAt: now },
    { id: 'unit-test', term: '単体テスト', short: 'クラスや関数などのモジュール単位で、内部ロジックが正しく動作するか検証するテスト', category: 'development', tags: ['テスト'], rarity: 'C', createdAt: now, updatedAt: now },
    { id: 'integration-test', term: '結合テスト', short: '複数のモジュールを組み合わせて、インターフェースや連携が正しく機能するか検証するテスト', category: 'development', tags: ['テスト'], rarity: 'C', createdAt: now, updatedAt: now },
    { id: 'system-test', term: 'システムテスト (総合テスト)', short: 'システム全体が必要な要件（機能・性能など）を満たしているか検証するテスト', category: 'development', tags: ['テスト'], rarity: 'C', createdAt: now, updatedAt: now },
    { id: 'white-box', term: 'ホワイトボックステスト', short: 'プログラムの内部構造や処理の流れ（ロジック）を網羅的に確認するテスト手法', category: 'development', tags: ['テスト'], rarity: 'R', createdAt: now, updatedAt: now },
    { id: 'black-box', term: 'ブラックボックステスト', short: '内部構造は気にせず、入力に対して正しい出力が得られるかを仕様書に基づき確認するテスト手法', category: 'development', tags: ['テスト'], rarity: 'R', createdAt: now, updatedAt: now },
    { id: 'refactoring', term: 'リファクタリング', short: '外部の振る舞いを変えずに、プログラムの内部構造を整理して保守性を高めること', category: 'development', tags: ['プログラミング'], rarity: 'R', createdAt: now, updatedAt: now },
    { id: 'version-control', term: 'バージョン管理', short: 'ソースコード等のファイルの変更履歴を記録し、特定時点へ復元できるように管理すること', category: 'development', tags: ['開発管理'], rarity: 'C', createdAt: now, updatedAt: now },
    { id: 'ci-cd', term: 'CI/CD', short: 'コードのビルド・テスト・デプロイを自動化し、継続的インテグレーション・提供を行う手法', category: 'development', tags: ['開発手法'], rarity: 'E', createdAt: now, updatedAt: now },

    // --- プロジェクトマネジメント (13語) ---
    { id: 'pmbok', term: 'PMBOK', short: 'プロジェクトマネジメントの知識体系・ベストプラクティスをまとめた国際標準', category: 'project-mgmt', tags: ['プロジェクト管理'], rarity: 'R', createdAt: now, updatedAt: now },
    { id: 'wbs', term: 'WBS', short: 'プロジェクト全体を管理可能な細かい作業（ワークパッケージ）に階層的に分解した構造図', category: 'project-mgmt', tags: ['マネジメント'], rarity: 'C', createdAt: now, updatedAt: now },
    { id: 'scope', term: 'スコープ', short: 'プロジェクトが提供する成果物や、実施すべき作業の範囲', category: 'project-mgmt', tags: ['計画'], rarity: 'C', createdAt: now, updatedAt: now },
    { id: 'milestone', term: 'マイルストーン', short: 'プロジェクト進行における重要な節目や中間目標となる日付', category: 'project-mgmt', tags: ['進捗管理'], rarity: 'C', createdAt: now, updatedAt: now },
    { id: 'gantt', term: 'ガントチャート', short: '縦軸に作業項目、横軸に時間を取り、作業計画と進捗を横棒で可視化した図', category: 'project-mgmt', tags: ['スケジュール'], rarity: 'C', createdAt: now, updatedAt: now },
    { id: 'arrow-diagram', term: 'アローダイアグラム', short: '丸（ノード）と矢印（アロー）で作業の先行・後続関係を表したネットワーク図', category: 'project-mgmt', tags: ['スケジュール'], rarity: 'E', createdAt: now, updatedAt: now },
    { id: 'critical-path', term: 'クリティカルパス', short: 'アローダイアグラムにおいて、プロジェクト完了までの所要時間が最長となる経路', category: 'project-mgmt', tags: ['スケジュール'], rarity: 'R', createdAt: now, updatedAt: now },
    { id: 'evm', term: 'EVM', short: '計画値とアーンドバリュー（出来高）を比較して、コストと進捗を定量的に管理する手法', category: 'project-mgmt', tags: ['進捗管理'], rarity: 'E', createdAt: now, updatedAt: now },
    { id: 'risk-mgmt', term: 'リスクマネジメント', short: '不確実な事象を識別・評価し、プロジェクトへのマイナス影響を最小化する活動', category: 'project-mgmt', tags: ['リスク'], rarity: 'C', createdAt: now, updatedAt: now },
    { id: 'stakeholder', term: 'ステークホルダ', short: 'プロジェクトに対して利害関係を持つ人や組織（顧客、スポンサー、チーム員など）', category: 'project-mgmt', tags: ['関与者'], rarity: 'C', createdAt: now, updatedAt: now },
    { id: 'quality-mgmt', term: '品質マネジメント', short: '成果物が要求された品質を満たすように方針を定め、品質保証と品質管理を行う活動', category: 'project-mgmt', tags: ['品質'], rarity: 'R', createdAt: now, updatedAt: now },
    { id: 'comm-mgmt', term: 'コミュニケーションマネジメント', short: 'プロジェクト情報が適切な人に・適切なタイミングで伝達されるよう計画・管理する活動', category: 'project-mgmt', tags: ['情報共有'], rarity: 'R', createdAt: now, updatedAt: now },
    { id: 'proc-mgmt', term: '調達マネジメント', short: 'プロジェクト外部から必要な製品やサービスを購入・取得するための一連の管理活動', category: 'project-mgmt', tags: ['外部委託'], rarity: 'R', createdAt: now, updatedAt: now },

    // --- サービスマネジメント (16語) ---
    { id: 'itil', term: 'ITIL', short: 'ITサービスマネジメントにおける成功事例（ベストプラクティス）を体系化した書籍群', category: 'service-mgmt', tags: ['ITSM'], rarity: 'R', createdAt: now, updatedAt: now },
    { id: 'sla', term: 'SLA', short: '提供するITサービスの品質水準について、提供者と利用者の間で結ばれる合意水準書', category: 'service-mgmt', tags: ['サービス品質'], rarity: 'C', createdAt: now, updatedAt: now },
    { id: 'slm', term: 'SLM', short: 'SLAで合意したサービス品質を維持・向上させるための継続的なPDCA活動', category: 'service-mgmt', tags: ['サービス品質'], rarity: 'R', createdAt: now, updatedAt: now },
    { id: 'incident-mgmt', term: 'インシデントマネジメント', short: 'サービスの停止・低下から発生した「インシデント」を迅速に回復させるプロセス', category: 'service-mgmt', tags: ['障害対応'], rarity: 'C', createdAt: now, updatedAt: now },
    { id: 'problem-mgmt', term: '問題マネジメント', short: 'インシデントの根本原因を究明し、再発防止策を策定するプロセス', category: 'service-mgmt', tags: ['障害対応'], rarity: 'R', createdAt: now, updatedAt: now },
    { id: 'change-mgmt', term: '変更マネジメント', short: 'ITシステムへの変更を評価・承認し、リスクを統制しながら実施するプロセス', category: 'service-mgmt', tags: ['システム変更'], rarity: 'R', createdAt: now, updatedAt: now },
    { id: 'release-mgmt', term: 'リリース管理', short: '検証済みの変更を本番環境へ安全に導入（リリース）するための管理プロセス', category: 'service-mgmt', tags: ['システム変更'], rarity: 'R', createdAt: now, updatedAt: now },
    { id: 'config-mgmt', term: '構成管理', short: 'ITサービスを構成するハード、ソフト、文書等の最新情報を正確に維持・管理するプロセス', category: 'service-mgmt', tags: ['運用管理'], rarity: 'R', createdAt: now, updatedAt: now },
    { id: 'availability', term: '可用性', short: 'システムが正常に継続して稼働し、必要な時に利用できる度合い', category: 'service-mgmt', tags: ['品質'], rarity: 'C', createdAt: now, updatedAt: now },
    { id: 'reliability', term: '信頼性', short: 'システムが故障せずに正常に動作し続ける度合い', category: 'service-mgmt', tags: ['品質'], rarity: 'C', createdAt: now, updatedAt: now },
    { id: 'mtbf', term: 'MTBF', short: '平均故障間隔。稼働と稼働の間の平均時間（長いほど信頼性が高い）', category: 'service-mgmt', tags: ['故障指標'], rarity: 'R', createdAt: now, updatedAt: now },
    { id: 'mttr', term: 'MTTR', short: '平均修復時間。故障が発生してから復旧するまでの平均時間（短いほど保守性が高い）', category: 'service-mgmt', tags: ['故障指標'], rarity: 'R', createdAt: now, updatedAt: now },
    { id: 'utilization-rate', term: '稼働率', short: 'システムが利用可能な状態にある確率（MTBF / (MTBF + MTTR)）', category: 'service-mgmt', tags: ['可用性'], rarity: 'C', createdAt: now, updatedAt: now },
    { id: 'service-desk', term: 'サービスデスク', short: 'ユーザからの問い合わせや障害報告等を一元的に受け付ける単一の窓口', category: 'service-mgmt', tags: ['サポート'], rarity: 'C', createdAt: now, updatedAt: now },
    { id: 'facility-mgmt', term: 'ファシリティマネジメント', short: '建物設備、電源、空調など、IT基盤を支える物理的環境を最適に維持管理すること', category: 'service-mgmt', tags: ['設備管理'], rarity: 'R', createdAt: now, updatedAt: now },
    { id: 'ups', term: 'UPS (無停電電源装置)', short: '停電などの電源トラブル発生時に、一定時間電力を供給し続けるための装置', category: 'service-mgmt', tags: ['設備管理'], rarity: 'R', createdAt: now, updatedAt: now },

    // --- システム戦略 (16語) ---
    { id: 'ea', term: 'エンタープライズアーキテクチャ (EA)', short: '業務とITを4つの体系（ビジネス・データ・アプリ・テクノロジ）でモデル化し、全体最適化を図る手法', category: 'system-strategy', tags: ['アーキテクチャ'], rarity: 'E', createdAt: now, updatedAt: now },
    { id: 'dfd', term: 'DFD', short: '丸（処理）と矢印（データの流れ）などでシステムのデータの流れを表現する図解手法', category: 'system-strategy', tags: ['システムモデリング'], rarity: 'R', createdAt: now, updatedAt: now },
    { id: 'soa', term: 'SOA (サービス指向アーキテクチャ)', short: '業務上の処理をソフトウェアの「サービス」として部品化し、連携させるシステム設計思想', category: 'system-strategy', tags: ['アーキテクチャ'], rarity: 'E', createdAt: now, updatedAt: now },
    { id: 'saas', term: 'SaaS', short: 'クラウド上のソフトウェアを、インターネット経由でサービスとして利用する形態', category: 'system-strategy', tags: ['クラウド'], rarity: 'C', createdAt: now, updatedAt: now },
    { id: 'paas', term: 'PaaS', short: 'アプリケーションが稼働するための基盤（OSやDB）をクラウドで提供する形態', category: 'system-strategy', tags: ['クラウド'], rarity: 'R', createdAt: now, updatedAt: now },
    { id: 'iaas', term: 'IaaS', short: 'サーバやネットワーク、ストレージ等のインフラ自体をクラウドで提供する形態', category: 'system-strategy', tags: ['クラウド'], rarity: 'R', createdAt: now, updatedAt: now },
    { id: 'erp', term: 'ERP', short: '財務・人事・生産などの企業資源を統合的に管理し、経営の効率化を図るシステム', category: 'system-strategy', tags: ['企業情報システム'], rarity: 'C', createdAt: now, updatedAt: now },
    { id: 'bpr', term: 'BPR', short: '既存の業務プロセスを一度白紙に戻し、抜本的に再設計・再構築すること', category: 'system-strategy', tags: ['業務改革'], rarity: 'E', createdAt: now, updatedAt: now },
    { id: 'bpm', term: 'BPM', short: '業務プロセスを継続的に監視・分析・改善していく管理手法', category: 'system-strategy', tags: ['業務管理'], rarity: 'R', createdAt: now, updatedAt: now },
    { id: 'bpo', term: 'BPO', short: '自社の業務プロセスの一部を、ITシステムも含めて外部の専門企業に委託すること', category: 'system-strategy', tags: ['外部委託'], rarity: 'R', createdAt: now, updatedAt: now },
    { id: 'poc', term: 'PoC (概念実証)', short: '新しい技術やアイデアの実現可能性、効果などを本格開発前に検証するプロセス', category: 'system-strategy', tags: ['システム企画'], rarity: 'C', createdAt: now, updatedAt: now },
    { id: 'roi', term: 'ROI (投資利益率)', short: '投資額に対してどれだけの利益（効果）を生み出したかを示す指標', category: 'system-strategy', tags: ['投資評価'], rarity: 'C', createdAt: now, updatedAt: now },
    { id: 'tco', term: 'TCO', short: 'ハード・ソフトの導入費用だけでなく、運用・保守・教育などを含めた総所有コスト', category: 'system-strategy', tags: ['コスト'], rarity: 'C', createdAt: now, updatedAt: now },
    { id: 'rfi', term: 'RFI (情報提供依頼書)', short: 'システム調達の準備段階で、ベンダに技術動向や会社情報などの提供を求める文書', category: 'system-strategy', tags: ['調達'], rarity: 'R', createdAt: now, updatedAt: now },
    { id: 'rfp', term: 'RFP (提案依頼書)', short: 'システム調達時、具体的な要件を示してベンダにシステムの提案を依頼する文書', category: 'system-strategy', tags: ['調達'], rarity: 'C', createdAt: now, updatedAt: now },
    { id: 'system-integration', term: 'システムインテグレーション', short: 'システムの企画から開発・運用までを一括して請け負うITサービスのこと', category: 'system-strategy', tags: ['ITベンダー'], rarity: 'C', createdAt: now, updatedAt: now },

    // --- 経営戦略 (17語) ---
    { id: 'swot', term: 'SWOT分析', short: '内部環境（強み・弱み）と外部環境（機会・脅威）の4象限で自社を分析し戦略を立てる手法', category: 'management-strategy', tags: ['フレームワーク'], rarity: 'C', createdAt: now, updatedAt: now },
    { id: 'ppm', term: 'PPM (プロダクト・ポートフォリオ・マネジメント)', short: '市場成長率と市場占有率を軸に、事業を「花形・金のなる木・問題児・負け犬」に分類し資源配分を決める手法', category: 'management-strategy', tags: ['フレームワーク'], rarity: 'R', createdAt: now, updatedAt: now },
    { id: '3c', term: '3C分析', short: '顧客(Customer)、競合(Competitor)、自社(Company)の3視点から市場環境を分析する手法', category: 'management-strategy', tags: ['マーケティング'], rarity: 'C', createdAt: now, updatedAt: now },
    { id: '4p', term: '4P (マーケティングミックス)', short: '製品(Product)、価格(Price)、流通(Place)、販促(Promotion)の組み合わせて顧客に働きかける戦略', category: 'management-strategy', tags: ['マーケティング'], rarity: 'C', createdAt: now, updatedAt: now },
    { id: 'value-chain', term: 'バリューチェーン (価値連鎖)', short: '企業の事業活動を主活動と支援活動に分け、どの工程で付加価値が生み出されているか分析する手法', category: 'management-strategy', tags: ['フレームワーク'], rarity: 'R', createdAt: now, updatedAt: now },
    { id: 'blue-ocean', term: 'ブルーオーシャン戦略', short: '既存の競争激しい市場を避け、競争のない未開拓の新しい市場を創造する戦略', category: 'management-strategy', tags: ['競争戦略'], rarity: 'R', createdAt: now, updatedAt: now },
    { id: 'core-competence', term: 'コアコンピタンス', short: '他社には真似できない、企業独自の圧倒的な強みや中核となる技術など', category: 'management-strategy', tags: ['経営資源'], rarity: 'R', createdAt: now, updatedAt: now },
    { id: 'alliance', term: 'アライアンス', short: '複数の企業が互いの利益のために提携し、協力関係を築くこと', category: 'management-strategy', tags: ['企業間連携'], rarity: 'C', createdAt: now, updatedAt: now },
    { id: 'm-a', term: 'M&A', short: '企業の合併（Mergers）と買収（Acquisitions）を指し、新規参入や事業拡大のために行われる', category: 'management-strategy', tags: ['企業戦略'], rarity: 'C', createdAt: now, updatedAt: now },
    { id: 'crm', term: 'CRM', short: '顧客情報を一元管理し、顧客との良好な関係を構築・維持してLTVを最大化するマネジメント', category: 'management-strategy', tags: ['経営手法'], rarity: 'C', createdAt: now, updatedAt: now },
    { id: 'scm', term: 'SCM', short: '部品調達から製造、販売までの一連の供給連鎖（サプライチェーン）全体を最適化する手法', category: 'management-strategy', tags: ['経営手法'], rarity: 'C', createdAt: now, updatedAt: now },
    { id: 'kgi', term: 'KGI', short: '企業やプロジェクトが最終的に達成すべき「重要目標達成指標」（売上高や利益率など）', category: 'management-strategy', tags: ['目標管理'], rarity: 'R', createdAt: now, updatedAt: now },
    { id: 'kpi', term: 'KPI', short: 'KGIを達成するために測定すべき「重要業績評価指標」（新規顧客獲得数などの中間目標）', category: 'management-strategy', tags: ['目標管理'], rarity: 'C', createdAt: now, updatedAt: now },
    { id: 'bsc', term: 'BSC (バランスト・スコアカード)', short: '財務・顧客・業務プロセス・学習と成長の4つの視点から、経営戦略を多角的に評価するフレームワーク', category: 'management-strategy', tags: ['業績管理'], rarity: 'E', createdAt: now, updatedAt: now },
    { id: 'mot', term: 'MOT (技術経営)', short: '技術イノベーションを事業の創出や企業成長に結びつけるための経営手法', category: 'management-strategy', tags: ['経営手法'], rarity: 'R', createdAt: now, updatedAt: now },
    { id: 'innovation', term: 'イノベーション', short: '革新的な技術やアイデアによって新しい価値を創造し、社会に大きな変化をもたらすこと', category: 'management-strategy', tags: ['経営戦略'], rarity: 'C', createdAt: now, updatedAt: now },
    { id: 'chasm', term: 'キャズム', short: '初期市場とメインストリーム市場の間に横たわる、超えるのが難しい大きな深い溝のこと', category: 'management-strategy', tags: ['マーケティング'], rarity: 'E', createdAt: now, updatedAt: now },

    // --- 企業と法務 (17語) ---
    { id: 'copyright', term: '著作権', short: 'プログラム等の著作物を創作した者に手続きなしに自動的に発生する権利。保護期間は死後70年', category: 'corporate-legal', tags: ['知的財産権'], rarity: 'C', createdAt: now, updatedAt: now },
    { id: 'patent', term: '特許権', short: '自然法則を利用した高度な技術的「発明」を保護する権利。出願し登録が必要。保護は原則20年', category: 'corporate-legal', tags: ['知的財産権'], rarity: 'C', createdAt: now, updatedAt: now },
    { id: 'utility-model', term: '実用新案権', short: '物品の形状・構造の「考案（特許ほどの高度なものではない小発明）」を保護する権利', category: 'corporate-legal', tags: ['知的財産権'], rarity: 'R', createdAt: now, updatedAt: now },
    { id: 'design-right', term: '意匠権', short: '画面デザイン等の、物品の視覚的な「デザイン」を保護する権利', category: 'corporate-legal', tags: ['知的財産権'], rarity: 'R', createdAt: now, updatedAt: now },
    { id: 'trademark', term: '商標権', short: '自社の商品・サービスと他者のものを区別するための「マーク（ロゴなど）」を保護する権利', category: 'corporate-legal', tags: ['知的財産権'], rarity: 'C', createdAt: now, updatedAt: now },
    { id: 'trade-secret', term: '営業秘密', short: '秘密管理性・有用性・非公知性を満たし、不正競争防止法で保護される情報（顧客リストなど）', category: 'corporate-legal', tags: ['知的財産権'], rarity: 'R', createdAt: now, updatedAt: now },
    { id: 'unfair-competition', term: '不正競争防止法', short: '営業秘密の侵害や、有名なドメイン名の不正取得など、公正な競争を阻害する行為を禁止する法律', category: 'corporate-legal', tags: ['法律'], rarity: 'E', createdAt: now, updatedAt: now },
    { id: 'personal-info-law', term: '個人情報保護法', short: '個人情報取扱事業者に対して、個人情報の適正な取得・利用・安全管理を義務付ける法律', category: 'corporate-legal', tags: ['法律'], rarity: 'C', createdAt: now, updatedAt: now },
    { id: 'dispatch-law', term: '労働者派遣法', short: '派遣元と雇用契約を結ぶ派遣労働者が、派遣先の指揮命令を受けて働く形態を規定する法律', category: 'corporate-legal', tags: ['労働法'], rarity: 'R', createdAt: now, updatedAt: now },
    { id: 'contract-work', term: '請負契約', short: '受注者が「仕事の完成」を約束し、発注者がその「結果」に対して報酬を支払う契約（指揮命令権は受注者）', category: 'corporate-legal', tags: ['契約'], rarity: 'R', createdAt: now, updatedAt: now },
    { id: 'quasi-mandate', term: '準委任契約', short: '仕事の完成義務ではなく、「善良な管理者の注意をもって業務（事務処理）を行う」ことを約束する契約', category: 'corporate-legal', tags: ['契約'], rarity: 'R', createdAt: now, updatedAt: now },
    { id: 'pl-law', term: 'PL法 (製造物責任法)', short: '製造物の欠陥により拡大損害（人の生命や他財産への被害）が生じた際、企業に無過失責任を問う法律', category: 'corporate-legal', tags: ['法律'], rarity: 'R', createdAt: now, updatedAt: now },
    { id: 'cyber-security-law', term: 'サイバーセキュリティ基本法', short: '国のサイバーセキュリティ施策の理念や、国・地方公共団体・インフラ事業者の責務を定めた基本法', category: 'corporate-legal', tags: ['法律', 'セキュリティ'], rarity: 'R', createdAt: now, updatedAt: now },
    { id: 'unauthorized-access-law', term: '不正アクセス禁止法', short: '他人のID/パスワードの無断使用や、セキュリティの抜け穴を突いてネットワーク経由で不正侵入する行為を禁止する法律', category: 'corporate-legal', tags: ['法律', 'セキュリティ'], rarity: 'C', createdAt: now, updatedAt: now },
    { id: 'corporate-governance', term: 'コーポレートガバナンス', short: '企業統治。株主等のステークホルダが、経営者の独走を防ぎ企業活動を監視・規律する仕組み', category: 'corporate-legal', tags: ['企業統治'], rarity: 'R', createdAt: now, updatedAt: now },
    { id: 'compliance', term: 'コンプライアンス', short: '法令遵守にとどまらず、社内規程、企業倫理、社会的規範を守って公正に企業活動を行うこと', category: 'corporate-legal', tags: ['企業倫理'], rarity: 'C', createdAt: now, updatedAt: now },
    { id: 'csr', term: 'CSR', short: '企業の社会的責任。企業が利益追求だけでなく、環境保全や社会貢献などに自主的に取り組む責任のこと', category: 'corporate-legal', tags: ['企業倫理'], rarity: 'C', createdAt: now, updatedAt: now },
];

/**
 * 初回およびアップデート時のシード投入
 * （二重投入防止および新カードへの初期プログレス付与付き）
 */
export async function seedIfNeeded(): Promise<boolean> {
    const versionKey = 'seed_version_2'; // バージョンを上げて再投入判定
    const isSeeded = await db.meta.get(versionKey);

    // データは新しくなるかもしれないので常にupsert
    // (bulkPutはIDが同一なら上書きされる)
    await bulkInsertCards(SEED_CARDS);

    if (isSeeded) {
        // すでに最新バージョンなら初期化完了
        return false;
    }

    // 既存の進捗を取得して、既に進捗があるIDをリストアップ
    const existingProgress = await db.progress.toArray();
    const existingIds = new Set(existingProgress.map(p => p.termId));

    // Commonレアリティの「新規」カードを「発見済み」にして初回から学習・検索可能に
    const newProgresses = SEED_CARDS
        .filter(card => card.rarity === 'C' && !existingIds.has(card.id))
        .map(card => ({
            ...createInitialProgress(card.id),
            stage: 1 as const,
        }));

    if (newProgresses.length > 0) {
        await bulkInsertProgress(newProgresses);
    }

    await db.meta.put({ key: versionKey, value: 1 });
    return true;
}
