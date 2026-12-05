/**
 * 「記事を探す」（/posts）のテーマ分類と、既存カテゴリとの対応表。
 *
 * - CMSのカテゴリ（topic-1〜8）はそのまま残し、URL（/category/topic-x）も変えない。
 * - 記事のテーマは「記事に付いているカテゴリ」から自動で決まる。
 *   新しい記事も、CMSでカテゴリを付ければ該当テーマに入る。
 * - 内容がカテゴリと合わない記事だけ、SLUG_OVERRIDES で個別に指定する。
 */

export const THEMES = [
	{ id: "basics", label: "MEOの基本", desc: "仕組み、登録、管理権限、最初のチェック" },
	{ id: "setup", label: "設定・運用", desc: "営業時間、カテゴリ、写真、投稿例" },
	{ id: "reviews", label: "口コミ・法律", desc: "依頼、返信、景品表示法、薬機法、運用の注意点" },
	{ id: "results", label: "効果測定・事例", desc: "成果の読み方、国内外の事例、地方の薬局" },
	{ id: "web", label: "HP・SEO・AI", desc: "ホームページ、検索、AI検索、相談導線" },
	{ id: "outsourcing", label: "外注・費用", desc: "自分で運用するか、初期整備・代行・保守の違い" },
] as const;

export type ThemeId = (typeof THEMES)[number]["id"];

/** 既存カテゴリ（slug: ラベル）→ テーマ */
export const CATEGORY_TO_THEME: Record<string, ThemeId> = {
	"topic-1": "basics", // まず知る
	"topic-2": "results", // 海外・実例
	"topic-3": "setup", // 自分でやってみる
	"topic-4": "reviews", // 口コミ・運用
	"topic-5": "results", // 効果測定
	"topic-6": "web", // AI・最新情報
	"topic-7": "outsourcing", // 任せ方を考える
	"topic-8": "results", // 事例・実践記録
};

/** カテゴリより記事の内容を優先して分類する記事（2026-12-05 に本文と照合） */
export const SLUG_OVERRIDES: Record<string, ThemeId> = {
	"first-checklist": "basics", // カテゴリ「自分でやってみる」だが、最初の点検の記事
	"regional-opportunity": "results", // カテゴリ「まず知る」だが、地方の薬局の可能性を数字で読む記事
};

export function isThemeId(v: unknown): v is ThemeId {
	return typeof v === "string" && THEMES.some((t) => t.id === v);
}

export function getTheme(id: ThemeId) {
	return THEMES.find((t) => t.id === id)!;
}

/** 記事の slug と、付いているカテゴリの slug から主テーマを決める */
export function themeForPost(slug: string, categorySlugs: readonly string[]): ThemeId | null {
	if (SLUG_OVERRIDES[slug]) return SLUG_OVERRIDES[slug];
	for (const c of categorySlugs) {
		const t = CATEGORY_TO_THEME[c];
		if (t) return t;
	}
	return null;
}
