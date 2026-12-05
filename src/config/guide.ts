/**
 * 「はじめての方へ」（/guide）の学習ステップ。
 *
 * - 見出しと順番はトップページの4ステップ（src/config/home.ts の HOME_STEPS）と一致させる。
 * - 記事タイトルはCMSから取得する。未公開の記事は表示しない。
 * - 旧「悩みから探す」ページのページ内リンク（/guide#start など）は、近い内容のステップへつなぐ。
 */

export type GuideLink = { slug: string } | { href: string; label: string };

export type GuideStep = {
	/** 旧URLのアンカー（このステップへ飛ばす） */
	aliases: string[];
	question: string;
	main: string;
	related: GuideLink[];
};

/** HOME_STEPS と同じ順番 */
export const GUIDE_STEPS: GuideStep[] = [
	{
		aliases: ["start"],
		question: "MEOとは何か。薬局で取り組む意味はあるのか？",
		main: "what-is-meo",
		related: [{ slug: "before-you-start" }],
	},
	{
		aliases: ["worth-it", "measure"],
		question: "ほかの薬局では、何を変えて、何が変わったのか？",
		main: "japan-pharmacy-meo-cases",
		related: [{ slug: "regional-opportunity" }, { slug: "measure-real-consultations" }],
	},
	{
		aliases: ["profile"],
		question: "自分の薬局の掲載は、いまどうなっているのか？",
		main: "first-checklist",
		related: [{ slug: "profile-basics" }],
	},
	{
		aliases: ["outsourcing"],
		question: "自分で続けるか、誰かに任せるか？",
		main: "outsourcing-maintenance",
		related: [{ href: "/services", label: "支援内容（初期整備・継続保守・相談導線の改善）" }],
	},
];

/** ステップに当てはまらない旧アンカー（「次に進む」へつなぐ） */
export const GUIDE_OTHER_ALIASES = ["reviews", "posts", "drugstore", "ai"];
