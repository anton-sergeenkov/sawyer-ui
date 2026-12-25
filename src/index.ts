// Точка входа библиотеки — публичный API npm-пакета sawyer-ui

// Глобальные стили подключаем первыми: в dist/styles.css они окажутся в начале,
// а стили компонентов — после них. Стили Mantine лежат в @layer mantine
// и уступают любым стилям без слоя независимо от порядка
import "./styles/mantine.css"
import "./styles/tokens.css"
import "./styles/globals.css"

// Provider
export { default as UiProvider } from "./provider/UiProvider"
// Basic
export { default as UiAccordion } from "./ui/basic/UiAccordion"
export { default as UiBadge } from "./ui/basic/UiBadge"
export { default as UiStats } from "./ui/new/UiStats"
// Form
export { default as UiAnchor } from "./ui/form/UiAnchor"
export { default as UiButton } from "./ui/form/UiButton"
export { default as UiInput } from "./ui/form/UiInput"
export { default as UiSelect } from "./ui/form/UiSelect"
// Layout
export { default as UiSection } from "./ui/layout/UiSection"
export { default as UiPaper } from "./ui/layout/UiPaper"
export { default as UiHeader } from "./ui/layout/UiHeader"
export { default as UiSectionTitle } from "./ui/layout/UiSectionTitle"
export { default as UiGradientPanel } from "./ui/layout/UiGradientPanel"
// Cards
export { default as UiChipsCards } from "./ui/cards/UiChipsCards"
export { default as UiListCards } from "./ui/cards/UiListCards"
export { default as UiProjectCards } from "./ui/cards/UiProjectCards"
// Navigation
export { default as UiNavDropdown } from "./ui/navigation/UiNavDropdown"
export { default as UiNavLink } from "./ui/navigation/UiNavLink"
// QR
export { default as UiQrCard } from "./ui/qr/UiQrCard"
export { default as UiQrCode } from "./ui/qr/UiQrCode"
export { default as UiQrPanel } from "./ui/qr/UiQrPanel"
// Surfaces
export { default as UiAvatar } from "./ui/new/UiAvatar"
export { default as UiOptions } from "./ui/surfaces/UiOptions"
export { default as UiProfile } from "./ui/new/UiProfile"
export { default as UiProfileCard } from "./ui/new/UiProfileCard"
export { default as UiSocialLinks } from "./ui/new/UiSocialLinks"
// Common
export { default as UiModal } from "./ui/common/UiModal"
export { default as UiTypography } from "./ui/common/UiTypography"
export { default as UiTextGradient } from "./ui/common/UiTextGradient"
export { default as UiJsonFormatter } from "./ui/common/UiJsonFormatter"
export { default as UiAlert } from "./ui/common/UiAlert"
export { default as UiTable } from "./ui/common/UiTable"
export { default as UiTabs } from "./ui/common/UiTabs"

// Hooks
export { useMobile } from "./hooks"

// Types
export type { IUiProjectCardsItem } from "./ui/cards/UiProjectCards"
export type { IUiQrCardLink } from "./ui/qr/UiQrCard"
export type { IUiQrPanelItem } from "./ui/qr/UiQrPanel"
export type { IUiSocialLinksList } from "./ui/new/UiSocialLinks"
export type { IUiSelectItem } from "./ui/form/UiSelect"
export type { IUiOptionsItem } from "./ui/surfaces/UiOptions"
export type { IUiTableData } from "./ui/common/UiTable"
export type { IUiStatsItem } from "./ui/new/UiStats"
export type { IUiChipsCardsItem } from "./ui/cards/UiChipsCards"
export type { IUiListCardsItem } from "./ui/cards/UiListCards"
export type { IUiSectionTitleAction } from "./ui/layout/UiSectionTitle"
export type { IUiTabsData } from "./ui/common/UiTabs"
export type {
  IUiNavDropdownItem,
  TUiNavDropdownItemRightSection,
} from "./ui/navigation/UiNavDropdown"
export type { TUiLinkComponent } from "./provider/UiProvider"
export type { IStaticImageData, IMenuItem, IListCommon } from "./types/common"
