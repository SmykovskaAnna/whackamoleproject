import React from 'react'
import styles from './Button.module.css'

/**
 * @module Button
 */

/**
 * Generic button component with configurable visual variants and sizes.
 *
 * @param {object} props
 * @param {React.ReactNode} props.children - Button label or content.
 * @param {function} [props.onClick] - Click handler.
 * @param {string} [props.className=''] - Additional CSS class names.
 * @param {'primary'|'secondary'|'ghost'} [props.variant='primary'] - Visual style variant.
 * @param {'sm'|'md'} [props.size='md'] - Button size.
 * @returns {JSX.Element}
 *
 * @example
 * <Button variant="primary" size="md" onClick={() => startGame()}>
 *   Start Game
 * </Button>
 */
export default function Button({
  children,
  onClick,
  className = '',
  variant = 'primary',
  size = 'md',
  ...props
}){
  const variantClass = styles[variant] || styles.primary
  const sizeClass = styles[size] || styles.md

  return (
    <button
      className={`${styles.btn} ${variantClass} ${sizeClass} ${className}`}
      onClick={onClick}
      {...props}
    >
      {children}
    </button>
  )
}
