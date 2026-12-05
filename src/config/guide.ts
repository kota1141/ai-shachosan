/**
 * 「悩みから探す」ページ（/guide）の対応表。
 *
 * - 悩みの順番・文言・記事の並びはここで管理する。
 * - slug に対応する記事が公開されていない場合は、その記事だけ表示しない（下書きのリンク切れを防ぐ）。
 * - ここに入っていない公開記事も、ページ下部の「すべての記事」には自動で表示される。
 */
export type GuideConcern = {
	/** ページ内リンク用の id（/guide#start など） */
	id: string;
	/** 薬局の経営者・担当者が抱く悩み */
	concern: string;
	/** 悩みの補足（どんな人向けか） */
	hint: string;
	/** 読む順に並べた記事の slug */
	slugs: string[];
};

export const GUIDE_CONCERNS: GuideConcern[] = [
	{
		id: "start",
		concern: "何から始めればいいか分からない",
		hint: "MEOという言葉が初めての方、自分の薬局の掲載をまだ見ていない方へ。",
		slugs: ["before-you-start", "what-is-meo", "first-checklist"],
	},
	{
		id: "worth-it",
		concern: "MEOで本当に患者さんが増えるのか知りたい",
		hint: "取り組む価値があるかを、事例と数字の読み方から判断したい方へ。",
		slugs: [
			"lessons-from-other-industries",
			"regional-opportunity",
			"japan-pharmacy-meo-cases",
			"overseas-cases",
		],
	},
	{
		id: "profile",
		concern: "Googleマップの営業時間や写真が古い・分かりにくい",
		hint: "店名・営業時間・サービス・写真など、基本の情報を整えたい方へ。",
		slugs: ["profile-basics", "pharmacy-photos", "first-checklist"],
	},
	{
		id: "reviews",
		concern: "口コミが少ない・返信に困っている",
		hint: "頼み方、返信の仕方、守るべきルールを確認したい方へ。",
		slugs: ["reviews-without-pressure", "review-guidelines-and-law"],
	},
	{
		id: "posts",
		concern: "投稿に何を書けばいいか分からない",
		hint: "営業案内や相談方法など、そのまま書き換えて使える例がほしい方へ。",
		slugs: ["gbp-post-templates"],
	},
	{
		id: "measure",
		concern: "効果が出ているのか分からない",
		hint: "表示・クリック・実際の相談を分けて記録したい方へ。",
		slugs: ["measure-real-consultations", "japan-pharmacy-meo-cases"],
	},
	{
		id: "outsourcing",
		concern: "自分でやるか、業者に頼むか迷っている",
		hint: "費用の内訳や、頼む範囲の決め方を知りたい方へ。",
		slugs: ["outsourcing-maintenance", "measure-real-consultations"],
	},
	{
		id: "drugstore",
		concern: "ドラッグストアや多店舗で運用している",
		hint: "物販と調剤の営業時間、本部と店舗の分担を整理したい方へ。",
		slugs: ["drugstore-meo", "japan-pharmacy-meo-cases"],
	},
	{
		id: "ai",
		concern: "AIで薬局の探され方が変わると聞いた",
		hint: "新しい機能の事実と、今できる準備を分けて知りたい方へ。",
		slugs: ["ai-and-maps"],
	},
];

/** 記事以外の固定ページ（サイトマップ用） */
export const GUIDE_PAGES = [
	{ href: "/posts", label: "記事一覧（学ぶ順）" },
	{ href: "/services", label: "初期整備・保守のご案内" },
	{ href: "/contact", label: "質問・相談" },
	{ href: "/characters/", label: "薬局長と青葉さんについて" },
	{ href: "/pages/about", label: "運営者情報・編集方針" },
	{ href: "/privacy/", label: "プライバシーポリシー" },
] as const;
