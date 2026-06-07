import styles from './Badge.module.css'
import { cn } from '../../../utils/cn'

type Variant = 'eco' | 'vegan' | 'new'

interface BadgeProps {
  label: string
  variant?: Variant
}

export const Badge = ({ label, variant = 'eco' }: BadgeProps) => (
  <span className={cn(styles.badge, styles[variant])}>{label}</span>
)
