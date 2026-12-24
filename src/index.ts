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
export { default as UiBadge } from "./ui/new/UiBadge"
export { default as UiIconBadge } from "./ui/new/UiIconBadge"
export { default as UiChips } from "./ui/basic/UiChips"
export { default as UiChipsCards } from "./ui/new/UiChipsCards"
export { default as UiLink } from "./ui/basic/UiLink"
export { default as UiLinkButton } from "./ui/new/UiLinkButton"
export { default as UiModal } from "./ui/basic/UiModal"
export { default as UiTypography } from "./ui/basic/UiTypography"
export { default as UiTextGradient } from "./ui/basic/UiTextGradient"
export { default as UiHeaderSection } from "./ui/basic/UiHeaderSection"
export { default as UiSectionTitle } from "./ui/new/UiSectionTitle"
export { default as UiDetails } from "./ui/basic/UiDetails"
export { default as UiJsonFormatter } from "./ui/basic/UiJsonFormatter"
export { default as UiAlert } from "./ui/basic/UiAlert"
export { default as UiList } from "./ui/basic/UiList"
export { default as UiListCards } from "./ui/new/UiListCards"
export { default as UiTable } from "./ui/basic/UiTable"
export { default as UiStats } from "./ui/new/UiStats"
export { default as UiTabs } from "./ui/basic/UiTabs"
// Form
export { default as UiButton } from "./ui/form/UiButton"
export { default as UiInput } from "./ui/form/UiInput"
export { default as UiSelect } from "./ui/form/UiSelect"
// Layout
export { default as UiLayoutCards } from "./ui/layout/UiLayoutCards"
export { default as UiLayoutSection } from "./ui/layout/UiLayoutSection"
export { default as UiLayoutPaper } from "./ui/layout/UiLayoutPaper"
export { default as UiLayoutHeader } from "./ui/layout/UiLayoutHeader"
// Menu
export { default as UiMenuDropdown } from "./ui/new/UiMenuDropdown"
export { default as UiMenuItemHash } from "./ui/menu/UiMenuItemHash"
export { default as UiMenuItemRoutes } from "./ui/menu/UiMenuItemRoutes"
export { default as UiMenuNavButton } from "./ui/menu/UiMenuNavButton"
// Surfaces
export { default as UiAvatar } from "./ui/new/UiAvatar"
export { default as UiGradientPanel } from "./ui/new/UiGradientPanel"
export { default as UiOptions } from "./ui/surfaces/UiOptions"
export { default as UiProfile } from "./ui/new/UiProfile"
export { default as UiProfileCard } from "./ui/new/UiProfileCard"
export { default as UiQrCard } from "./ui/new/UiQrCard"
export { default as UiQrCode } from "./ui/new/UiQrCode"
export { default as UiQrPanel } from "./ui/new/UiQrPanel"
export { default as UiSocialLinks } from "./ui/new/UiSocialLinks"

// Hooks
export { useMobile } from "./hooks"

// Types
export type { IUiLayoutCardsItems } from "./ui/layout/UiLayoutCards"
export type { IUiQrCardLink } from "./ui/new/UiQrCard"
export type { IUiQrPanelItem } from "./ui/new/UiQrPanel"
export type { IUiSocialLinksList } from "./ui/new/UiSocialLinks"
export type { IUiSelectItem } from "./ui/form/UiSelect"
export type { IUiTableData } from "./ui/basic/UiTable"
export type { IUiStatsItem } from "./ui/new/UiStats"
export type { IUiChipsCardsItem } from "./ui/new/UiChipsCards"
export type { IUiListCardsItem } from "./ui/new/UiListCards"
export type { IUiSectionTitleAction } from "./ui/new/UiSectionTitle"
export type { IUiTabsData } from "./ui/basic/UiTabs"
export type {
  IUiMenuDropdownItem,
  TUiMenuDropdownItemEndIcon,
} from "./ui/new/UiMenuDropdown"
export type { TUiLinkComponent } from "./provider/UiProvider"
export type {
  IStaticImageData,
  IMenuItem,
  IListCommon,
  TOnClick,
} from "./types/common"
