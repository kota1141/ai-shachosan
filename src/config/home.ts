/**
 * トップページの文言・リンク（確定デザイン pharmacy-meo-homepage-final.html, 2026-12-05）。
 *
 * - 「まず読んでほしい記事」は CMS のメニュー `home_featured` で管理する
 *   （管理画面 > メニュー「トップページ：まず読んでほしい記事」）。
 *   各項目の「表示名」が分類ラベル、タイトルは記事から自動で取得する。
 *   メニューが空・未作成のときだけ HOME_FEATURED_FALLBACK を使う。
 * - 学習ステップとテーマ別ボタンはこのファイルで管理する。
 */

export const HOME_HERO = {
	/** h1 のうち緑色で強調する部分と、続く部分 */
	titleAccent: "薬局のMEO",
	titleRest: "を、",
	titleLine2: "やさしく学ぶ。",
	ledeLines: [
		"Googleマップで見つけてもらう仕組みから、具体的な対策、効果の見方まで。",
		"薬局の現場に合わせて、会話と事例で解説します。",
	],
	primary: { href: "/posts/what-is-meo", label: "MEOの基本から読む" },
	secondary: { href: "/posts", label: "記事の一覧を見る" },
	editor: "薬剤師・Webマーケティングの経験をもとに、公式情報と事例を確認して解説します。",
	editorLink: { href: "/pages/about", label: "運営者・編集方針" },
} as const;

export const HOME_CHARACTERS = {
	heading: "薬局の現場とデータ、2つの視点から分かりやすく解説します。",
	director: "MEOが大事とは聞くけど、実際にうちの薬局の経営にどう役立つんだ？",
	aoba: "薬局によって効果は違います。まずは根拠を確かめて、自分の薬局でできることを考えましょう。",
	note: "ふたりは解説用の架空キャラクターです。",
} as const;

export const HOME_STEPS = [
	{
		no: "STEP 01",
		title: "仕組みを知る",
		text: "MEOとは何か。薬局で取り組む意味と基本を理解する。",
		jump: "MEOとは？",
		href: "/posts/what-is-meo",
	},
	{
		no: "STEP 02",
		title: "効果を見極める",
		text: "国内の事例から、何を変え、何が変わったのかを知る。",
		jump: "薬局のMEO事例",
		href: "/posts/japan-pharmacy-meo-cases",
	},
	{
		no: "STEP 03",
		title: "自分の薬局を点検する",
		text: "営業時間、写真、口コミなど、最初の10項目を確認する。",
		jump: "10項目のチェック",
		href: "/posts/first-checklist",
	},
	{
		no: "STEP 04",
		title: "続け方を決める",
		text: "自分で行うか、初期整備や毎月の保守を任せるか考える。",
		jump: "任せ方を比べる",
		href: "/posts/outsourcing-maintenance",
	},
] as const;

/** CMS メニューが使えないときの予備（確定デザインと同じ4本） */
export const HOME_FEATURED_FALLBACK = [
	{ slug: "regional-opportunity", category: "地域・集客" },
	{ slug: "review-guidelines-and-law", category: "口コミ・法律" },
	{ slug: "before-you-start", category: "登録・管理" },
	{ slug: "ai-and-maps", category: "AI・最新情報" },
] as const;

/** 知りたいことから探す（3列×2段） */
export const HOME_TOPICS = [
	{ label: "登録・管理権限", href: "/posts/before-you-start" },
	{ label: "営業時間の設定", href: "/posts/profile-basics" },
	{ label: "写真の載せ方", href: "/posts/pharmacy-photos" },
	{ label: "口コミ・法律", href: "/posts/review-guidelines-and-law" },
	{ label: "投稿の具体例", href: "/posts/gbp-post-templates" },
	{ label: "効果の測り方", href: "/posts/measure-real-consultations" },
] as const;

export const HOME_TOPICS_EXTRA = {
	label: "業態別の解説",
	link: { href: "/posts/drugstore-meo", label: "ドラッグストアのMEO対策" },
} as const;

export const HOME_CONSULT = {
	heading: "自分の薬局に当てはめて考えたいときは",
	text: "記事への質問や、MEO・ホームページについてのご相談を受け付けています。",
	// from=home は問い合わせ経路の計測用（既存の仕様を維持）
	href: "/contact?from=home",
	label: "質問・相談する",
} as const;
