import { Modal } from "@mantine/core"

import styles from "./styles.module.css"

// https://mantine.dev/core/modal/

interface IProps {
  children: React.ReactNode
  opened: boolean
  onClose: () => void
  // Заголовок окна. Его же читает скринридер
  title?: string
  // Название окна для скринридера, если видимого заголовка нет
  "aria-label"?: string
  // Крестик в правом верхнем углу
  withCloseButton?: boolean
  // Закрывать окно и кликом по содержимому, например по картинке
  closeOnContentClick?: boolean
  // Переносить фокус в окно при открытии и возвращать обратно при закрытии
  trapFocus?: boolean
  // Класс блока с содержимым
  className?: string
}

// Модальное окно: по центру экрана, размер по содержимому.
// Закрывается кликом мимо окна и Esc
const UiModal: React.FC<IProps> = (props) => {
  const {
    children,
    opened,
    onClose,
    title,
    "aria-label": ariaLabel,
    withCloseButton = false,
    closeOnContentClick = false,
    trapFocus = true,
    className,
  } = props

  return (
    <Modal
      opened={opened}
      onClose={onClose}
      title={title}
      centered
      size="auto"
      radius="var(--border-radius-card)"
      withCloseButton={withCloseButton}
      closeButtonProps={{ "aria-label": "Close" }}
      trapFocus={trapFocus}
      returnFocus={trapFocus}
      classNames={{ title: styles.title }}
      attributes={{ content: { "aria-label": ariaLabel } }}
    >
      <div
        className={className}
        onClick={closeOnContentClick ? onClose : undefined}
      >
        {children}
      </div>
    </Modal>
  )
}

export default UiModal
