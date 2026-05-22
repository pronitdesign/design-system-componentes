import { forwardRef, InputHTMLAttributes } from 'react'
import styles from './Input.module.css'

export type InputVariant = 'default' | 'focus' | 'filled' | 'error'

export interface InputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'size'> {
  variant?: InputVariant
  label?: string
  helperText?: string
  errorMessage?: string
  leadingIcon?: React.ReactNode
  trailingIcon?: React.ReactNode
  size?: 'sm' | 'md' | 'lg'
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  (
    {
      variant = 'default',
      label,
      helperText,
      errorMessage,
      leadingIcon,
      trailingIcon,
      size = 'md',
      className,
      disabled,
      ...props
    },
    ref
  ) => {
    const isError = variant === 'error' || !!errorMessage
    const actualVariant = isError ? 'error' : variant

    return (
      <div className={`${styles.wrapper} ${styles[`size-${size}`]}`}>
        <div
          className={[
            styles.inputWrapper,
            styles[actualVariant],
            disabled ? styles.disabled : '',
            className || '',
          ]
            .filter(Boolean)
            .join(' ')}
        >
          {leadingIcon && <span className={styles.iconLeading}>{leadingIcon}</span>}
          <div className={styles.inputContent}>
            {label && variant === 'filled' && (
              <span className={styles.floatingLabel}>{label}</span>
            )}
            <input
              ref={ref}
              className={styles.input}
              disabled={disabled}
              aria-invalid={isError}
              aria-describedby={
                errorMessage
                  ? 'input-error'
                  : helperText
                  ? 'input-helper'
                  : undefined
              }
              {...props}
            />
          </div>
          {trailingIcon && <span className={styles.iconTrailing}>{trailingIcon}</span>}
        </div>
        {!isError && helperText && (
          <p id="input-helper" className={styles.helperText}>
            {helperText}
          </p>
        )}
        {isError && errorMessage && (
          <p id="input-error" className={styles.errorMessage} role="alert">
            {errorMessage}
          </p>
        )}
      </div>
    )
  }
)

Input.displayName = 'Input'
