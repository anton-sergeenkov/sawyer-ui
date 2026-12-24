// Ссылка для UiProvider в историях. Страниц приложения в Storybook нет,
// поэтому клик по ней никуда не ведёт
const StoryLink: React.FC<React.ComponentProps<"a">> = (props) => {
  const { onClick, children, ...rest } = props

  return (
    <a
      {...rest}
      onClick={(event) => {
        event.preventDefault()
        onClick?.(event)
      }}
    >
      {children}
    </a>
  )
}

export default StoryLink
