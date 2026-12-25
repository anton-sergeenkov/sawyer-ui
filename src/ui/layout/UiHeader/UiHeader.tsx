import cn from "classnames"

import UiSection from "../UiSection"

import styles from "./styles.module.css"

interface IProps {
  className?: string
  children: React.ReactNode
  fullWidth?: boolean
}

const UiHeader: React.FC<IProps> = (props) => {
  const { className, children, fullWidth = false } = props

  return (
    <UiSection
      className={cn(className, styles.wrapper)}
      theme="header-footer"
      isSpacingY={false}
      fullWidth={fullWidth}
    >
      <div className={styles.container}>{children}</div>
    </UiSection>
  )
}

export default UiHeader
