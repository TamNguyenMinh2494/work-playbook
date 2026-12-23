/**
 * @typedef {"light" | "dark" | "system"} ThemeMode
 * @typedef {"vi" | "en" | string} LocaleCode
 * @typedef {"playbook" | "toolkits" | "blog" | "labs" | "atlas"} HubTab
 *
 * @typedef {Object} DomainRecord
 * @property {string} id
 * @property {Record<string, string>} [titles]
 * @property {number} [order]
 *
 * @typedef {Object} PlaybookItem
 * @property {string} id
 * @property {string} slug
 * @property {string} type
 * @property {string} domain
 * @property {Record<string, string>} [titles]
 * @property {Record<string, string>} [summaries]
 * @property {string[]} [tags]
 * @property {string[]} [simIds]
 *
 * @typedef {Object} I18nConfig
 * @property {string} defaultLocale
 * @property {string[]} enabledLocales
 * @property {string[]} fallbackOrder
 *
 * @typedef {Object} AppHeaderOptions
 * @property {HTMLElement | null} mountEl
 * @property {"landing" | "hub"} mode
 * @property {(() => HubTab)} [activeTabSignal]
 * @property {() => void} [onSearchClick]
 * @property {(tab: HubTab) => void} [onTabSelect]
 */
export {};
