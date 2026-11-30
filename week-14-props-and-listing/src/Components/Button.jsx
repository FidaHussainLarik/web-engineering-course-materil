export default function Button({
  variant = 'primary',
  size = 'md',
  disabled = false,
  icon,
  children,
  ...rest
}) {
  return (
    <button
      type="button"
      disabled={disabled}
      className={`demo-button demo-button--${variant} demo-button--${size}`}
      {...rest}
    >
      {icon && <span className="demo-button-icon" aria-hidden="true">{icon}</span>}
      <span>{children}</span>
    </button>
  )
}
