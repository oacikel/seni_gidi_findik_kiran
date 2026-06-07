import { ReactNode } from 'react'
import { cn } from '../../../utils/cn'
import styles from './PageWrapper.module.css'

interface PageWrapperProps {
  children: ReactNode
  className?: string
}

export const PageWrapper = ({ children, className }: PageWrapperProps) => (
  <div className={cn(styles.wrapper, className)}>{children}</div>
)
