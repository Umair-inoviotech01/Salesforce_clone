import { Link } from 'react-router-dom';

/**
 * Reusable pill CTA button.
 * Variants map to design-system classes in index.css.
 */
const VARIANT_CLASS = {
  primary: 'btn-primary',
  secondary: 'btn-secondary',
  outline: 'btn-outline',
  light: 'btn-light',
  ghost: 'btn-ghost',
  green: 'btn-green',
};

const SIZE_CLASS = {
  sm: 'btn-sm',
  md: '',
  lg: 'btn-lg',
};

function Button({
  children,
  variant = 'primary',
  size = 'md',
  type = 'button',
  className = '',
  disabled = false,
  as: Component = 'button',
  ...props
}) {
  const classes = [
    'btn',
    VARIANT_CLASS[variant] ?? VARIANT_CLASS.primary,
    SIZE_CLASS[size] ?? '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  if (Component === 'a' && typeof props.href === 'string') {
    const { href, target: _t, rel: _r, ...rest } = props;
    if (href.startsWith('/')) {
      return (
        <Link to={href} className={classes} aria-disabled={disabled || undefined} {...rest}>
          {children}
        </Link>
      );
    }
    if (href.startsWith('#')) {
      return (
        <a href={href} className={classes} aria-disabled={disabled || undefined} {...rest}>
          {children}
        </a>
      );
    }
  }

  const sharedProps = {
    className: classes,
    disabled: Component === 'button' ? disabled : undefined,
    'aria-disabled': disabled || undefined,
    ...props,
  };

  if (Component === 'button') {
    return (
      <button type={type} {...sharedProps}>
        {children}
      </button>
    );
  }

  return <Component {...sharedProps}>{children}</Component>;
}

export default Button;
