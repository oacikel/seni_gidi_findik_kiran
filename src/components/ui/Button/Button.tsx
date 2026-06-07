import { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react'
import { cn } from '../../../utils/cn'
import styles from './Button.module.css'

type Variant = 'primary' | 'ghost' | 'text'
type Size = 'sm' | 'md'

interface BaseProps {
  variant?: Variant
  size?: Size
  children: ReactNode
  className?: string
}

type ButtonProps = BaseProps &
  (
    | ({ href: string } & AnchorHTMLAttributes<HTMLAnchorElement>)
    | ({ href?: undefined } & ButtonHTMLAttributes<HTMLButtonElement>)
  )

export const Button = ({ variant = 'primary', size = 'md', children, className, ...rest }: ButtonProps) => {
  const cls = cn(styles.button, styles[variant], styles[size], className)

  if ('href' in rest && rest.href !== undefined) {
    const { href, ...anchorRest } = rest as { href: string } & AnchorHTMLAttributes<HTMLAnchorElement>
    return (
      <a href={href} className={cls} {...anchorRest}>
        {children}
      </a>
    )
  }

  const btnRest = rest as ButtonHTMLAttributes<HTMLButtonElement>
  return (
    <button className={cls} {...btnRest}>
      {children}
    </button>
  )
}
