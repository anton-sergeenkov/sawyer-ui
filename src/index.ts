// Точка входа библиотеки — публичный API npm-пакета sawyer-ui

// Глобальные стили подключаем первыми: в dist/styles.css они окажутся в начале,
// а стили компонентов — после них. Стили Mantine лежат в @layer mantine
// и уступают любым стилям без слоя независимо от порядка
import "./styles/mantine.css"
import "./styles/tokens.css"
import "./styles/globals.css"

// Provider
export { default as UiProvider } from "./provider/UiProvider"
// Data Display
export { default as UiAccordion } from "./ui/data-display/UiAccordion"
export { default as UiBadge } from "./ui/data-display/UiBadge"
export { default as UiStats } from "./ui/data-display/UiStats"
export { default as UiTable } from "./ui/data-display/UiTable"
export { default as UiTypography } from "./ui/data-display/UiTypography"
// Feedback
export { default as UiAlert } from "./ui/feedback/UiAlert"
export { default as UiModal } from "./ui/feedback/UiModal"
// Form
export { default as UiButton } from "./ui/form/UiButton"
export { default as UiInput } from "./ui/form/UiInput"
export { default as UiSegmentedControl } from "./ui/form/UiSegmentedControl"
export { default as UiSelect } from "./ui/form/UiSelect"
// Layout
export { default as UiPage } from "./ui/layout/UiPage"
export { default as UiSection } from "./ui/layout/UiSection"
export { default as UiPaper } from "./ui/layout/UiPaper"
export { default as UiHeader } from "./ui/layout/UiHeader"
export { default as UiFooter } from "./ui/layout/UiFooter"
export { default as UiSectionTitle } from "./ui/layout/UiSectionTitle"
export { default as UiGradientPanel } from "./ui/layout/UiGradientPanel"
// Cards
export { default as UiChipsCards } from "./ui/cards/UiChipsCards"
export { default as UiListCards } from "./ui/cards/UiListCards"
export { default as UiProjectCards } from "./ui/cards/UiProjectCards"
// Profile
export { default as UiAvatar } from "./ui/profile/UiAvatar"
export { default as UiProfile } from "./ui/profile/UiProfile"
export { default as UiProfileCard } from "./ui/profile/UiProfileCard"
export { default as UiSocialLinks } from "./ui/profile/UiSocialLinks"
// Navigation
export { default as UiAnchor } from "./ui/navigation/UiAnchor"
export { default as UiNavDropdown } from "./ui/navigation/UiNavDropdown"
export { default as UiNavLink } from "./ui/navigation/UiNavLink"
export { default as UiNavMenu } from "./ui/navigation/UiNavMenu"
export { default as UiOptions } from "./ui/navigation/UiOptions"
export { default as UiTabs } from "./ui/navigation/UiTabs"
// QR
export { default as UiQrCard } from "./ui/qr/UiQrCard"
export { default as UiQrCode } from "./ui/qr/UiQrCode"
export { default as UiQrPanel } from "./ui/qr/UiQrPanel"

// Hooks
export { useMobile } from "./hooks"

// Types
export type { IUiProjectCardsItem } from "./ui/cards/UiProjectCards"
export type { IUiQrCardLink } from "./ui/qr/UiQrCard"
export type { IUiQrPanelItem } from "./ui/qr/UiQrPanel"
export type { IUiProfileCardStackItem } from "./ui/profile/UiProfileCard"
export type { IUiSocialLinksItem } from "./ui/profile/UiSocialLinks"
export type { IUiSegmentedControlItem } from "./ui/form/UiSegmentedControl"
export type { IUiSelectItem } from "./ui/form/UiSelect"
export type { IUiOptionsItem } from "./ui/navigation/UiOptions"
export type { IUiTableData } from "./ui/data-display/UiTable"
export type { IUiStatsItem } from "./ui/data-display/UiStats"
export type { IUiChipsCardsItem } from "./ui/cards/UiChipsCards"
export type { IUiListCardsItem } from "./ui/cards/UiListCards"
export type { IUiSectionTitleAction } from "./ui/layout/UiSectionTitle"
export type { IUiTabsItem } from "./ui/navigation/UiTabs"
export type {
  IUiNavDropdownItem,
  TUiNavDropdownItemRightSection,
} from "./ui/navigation/UiNavDropdown"
export type { IUiNavMenuItem } from "./ui/navigation/UiNavMenu"
export type { TUiLinkComponent } from "./provider/UiProvider"
export type { IStaticImageData, IMenuItem } from "./types/common"
