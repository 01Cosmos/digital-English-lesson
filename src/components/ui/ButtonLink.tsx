import { Link, type LinkProps } from 'react-router'
import { buttonStyles, type ButtonVariant } from './buttonStyles'

interface ButtonLinkProps extends LinkProps {
  variant?: ButtonVariant
}

export function ButtonLink({ variant = 'primary', className = '', ...props }: ButtonLinkProps) {
  return <Link className={`${buttonStyles[variant]} ${className}`} {...props} />
}
