import characterContent from "../../content/characters.json";

export { characterContent };

// Character images are public assets, not EmDash media fields. Keep the existing
// Portable Text speaker values ("question" / "answer") so articles already stored
// in the CMS still work.
//
// v2 (2026-12-05): cut from the approved design sheet
// /assets/characters/character-design-v2.png. The sheet is 1448×1086, so these
// crops are served at their native size (no upscaling). See ASSETS.md for the
// higher-resolution files still needed.
const BASE = "/assets/characters/v2";

const portraits: Record<"director" | "aoba", Record<string, string>> = {
	director: {
		neutral: "director-neutral", // アイコン（落ち着いた表情）
		serious: "director-serious", // 真剣
		question: "director-question", // 少し疑う
		aha: "director-aha", // なるほど
		agree: "director-agree", // 納得して笑う
		troubled: "director-troubled", // 困る
	},
	aoba: {
		neutral: "aoba-neutral", // アイコン（明るい表情）
		smile: "aoba-smile", // やさしい笑顔
		explain: "aoba-explain", // 説明中
		// 「考え中」の素材はジャケットを着ていない（基本の服装と異なる）ため、
		// 既存記事の think は「まじめ」の表情で表示する。
		think: "aoba-serious",
		serious: "aoba-serious", // まじめ
	},
};

export type CharacterId = keyof typeof portraits;

export function getCharacterForSpeaker(speaker: unknown) {
	const id = speaker === "question" ? "director" : "aoba";
	return characterContent.characters.find((character) => character.id === id)!;
}

/**
 * Round portrait for speech bubbles and profile headers. Unknown or
 * character-mismatched expressions fall back to "neutral". The size argument is
 * kept for compatibility; v2 crops have a single native size.
 */
export function getCharacterPortrait(
	characterId: string,
	expression: unknown = "neutral",
	_size: "small" | "large" = "small",
) {
	const choices = portraits[characterId === "director" ? "director" : "aoba"];
	const key =
		typeof expression === "string" && Object.hasOwn(choices, expression)
			? expression
			: "neutral";
	return `${BASE}/${choices[key]}.webp`;
}

/** Full-body figure (native 136×379 / 130×379). */
export function getCharacterFigure(characterId: string) {
	return `${BASE}/${characterId === "director" ? "director" : "aoba"}-full.webp`;
}

/** Key visual and scene illustrations cut from the design sheet. */
export const characterArt = {
	keyVisual: { src: `${BASE}/kv.webp`, width: 506, height: 318 },
	scene: (name: string) => `${BASE}/${name}.webp`,
	sceneSize: { "scene-1": [231, 181], "scene-2": [222, 181], "scene-3": [241, 181] } as Record<string, [number, number]>,
	figureSize: { director: [136, 379], aoba: [130, 379] } as Record<string, [number, number]>,
};
