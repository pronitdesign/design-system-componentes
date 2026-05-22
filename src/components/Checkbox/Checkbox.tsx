import { forwardRef, InputHTMLAttributes, useId } from 'react'
import styles from './Checkbox.module.css'

export interface CheckboxProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type' | 'size'> {
  label?: string
  description?: string
  indeterminate?: boolean
}

const CheckIcon = () => (
  <svg width="12" height="9" viewBox="0 0 12 9" fill="none" aria-hidden="true">
    <path
      d="M1 4L4.5 7.5L11 1"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
)

const IndeterminateIcon = () => (
  <svg width="12" height="2" viewBox="0 0 12 2" fill="none" aria-hidden="true">
    <path d="M1 1H11" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
  </svg>
)

export const Checkbox = forwardRef<HTMLInputElement, CheckboxProps>(
  ({ label, description, indeterminate = false, disabled, className, id: propId, ...props }, ref) => {
    const generatedId = useId()
    const id = propId || generatedId

    return (
      <div className={`${styles.container} ${disabled ? styles.disabled : ''} ${className || ''}`}>
        <div className={styles.checkboxWrapper}>
          <input
            ref={ref}
            type="checkbox"
            id={id}
            className={styles.hiddenInput}
            disabled={disabled}
            aria-checked={indeterminate ? 'mixed' : props.checked}
            {...props}
          />
          <div
            className={[
              styles.checkbox,
              props.checked ? styles.checked : '',
              indeterminate ? styles.indeterminate : '',
              disabled ? styles.disabled : '',
            ]
              .filter(Boolean)
              .join(' ')}
            aria-hidden="true"
          >
            {indeterminate ? (
              <IndeterminateIcon />
            ) : props.checked ? (
              <CheckIcon />
            ) : null}
          </div>
        </div>
        {(label || description) && (
          <div className={styles.labelWrapper}>
            {label && (
              <label htmlFor={id} className={styles.label}>
                {label}
              </label>
            )}
            {description && <p className={styles.description}>{description}</p>}
          </div>
        )}
      </div>
    )
  }
)

Checkbox.displayName = 'Checkbox'
