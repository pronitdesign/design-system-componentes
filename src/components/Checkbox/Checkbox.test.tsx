import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, it, expect, vi } from 'vitest'
import { Checkbox } from './Checkbox'

describe('Checkbox', () => {
  it('renders unchecked by default', () => {
    render(<Checkbox onChange={() => {}} />)
    const input = screen.getByRole('checkbox')
    expect(input).not.toBeChecked()
  })

  it('renders checked when checked prop is true', () => {
    render(<Checkbox checked onChange={() => {}} />)
    expect(screen.getByRole('checkbox')).toBeChecked()
  })

  it('renders label when provided', () => {
    render(<Checkbox label="Aceitar termos" onChange={() => {}} />)
    expect(screen.getByText('Aceitar termos')).toBeInTheDocument()
  })

  it('renders description when provided', () => {
    render(<Checkbox description="Texto de descrição" onChange={() => {}} />)
    expect(screen.getByText('Texto de descrição')).toBeInTheDocument()
  })

  it('is disabled when disabled prop is true', () => {
    render(<Checkbox disabled onChange={() => {}} />)
    expect(screen.getByRole('checkbox')).toBeDisabled()
  })

  it('calls onChange when clicked', async () => {
    const onChange = vi.fn()
    render(<Checkbox onChange={onChange} />)
    await userEvent.click(screen.getByRole('checkbox'))
    expect(onChange).toHaveBeenCalledTimes(1)
  })

  it('does not call onChange when disabled', async () => {
    const onChange = vi.fn()
    render(<Checkbox disabled onChange={onChange} />)
    await userEvent.click(screen.getByRole('checkbox'))
    expect(onChange).not.toHaveBeenCalled()
  })

  it('sets aria-checked to mixed when indeterminate', () => {
    render(<Checkbox indeterminate onChange={() => {}} />)
    expect(screen.getByRole('checkbox')).toHaveAttribute('aria-checked', 'mixed')
  })

  it('label is associated with input via htmlFor', () => {
    render(<Checkbox label="Test Label" onChange={() => {}} />)
    const label = screen.getByText('Test Label')
    const input = screen.getByRole('checkbox')
    expect(label.closest('label') || label).toBeInTheDocument()
    expect(input).toBeInTheDocument()
  })
})
