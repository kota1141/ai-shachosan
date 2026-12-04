// Site brand, operator and contact details, defined once and referenced by the
// contact page, footer, about page, privacy policy, inquiry emails and site
// identity fallbacks. Do not fill a value here unless the operator has confirmed it.
//
// The site title shown in the header, <title>, OGP, structured data and RSS
// comes from the CMS site settings (管理画面 > 設定 > サイト名). When renaming,
// change SITE.name here AND the CMS setting, and rename the editorial byline
// (管理画面 > 著者) to SITE.editorialName. See docs/site-name.md.

export const SITE = {
	/** サイト名（正式名称） */
	name: "薬局MEOの教科書",
	/** 編集部名（著者表記） */
	editorialName: "薬局MEOの教科書 編集部",
	/** メインコピー（トップの見出し） */
	mainCopy: "薬局のMEOを、やさしく学ぶ。",
	/** サブコピー（トップの見出し上） */
	subCopy: "薬局の経営者・担当者のためのMEO専門メディア",
} as const;

export const OPERATOR = {
	name: "川村鴻太",
	role: "TAiWĀ代表／薬剤師",
	display: "川村鴻太｜TAiWĀ代表／薬剤師",
} as const;

export const CONTACT_EMAIL = "taiwa.kawamura@gmail.com";

export const CONTACT_SUBJECT = `【${SITE.name}】MEOのご相談`;
export const CONTACT_BODY = "ご相談内容：\r\n\r\n薬局名（任意）：\r\nお名前（任意）：\r\n";

// encodeURIComponent keeps the Japanese subject/body valid UTF-8 in mailto:.
export const CONTACT_MAILTO = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
	CONTACT_SUBJECT,
)}&body=${encodeURIComponent(CONTACT_BODY)}`;

/** Policy dates. Set when the operator approves the published text. */
export const PRIVACY_POLICY = {
	established: "2026年11月19日",
	updated: "2026年11月24日",
} as const;
