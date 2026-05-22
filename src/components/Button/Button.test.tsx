import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, it, expect, vi } from 'vitest'
import { Button } from './Button'

describe('Button', () => {
  it('renders children', () => {
    render(<Button>Comprar Agora</Button>)
    expect(screen.getByText('Comprar Agora')).toBeInTheDocument()
  })

  it('is disabled when disabled prop is true', () => {
    render(<Button disabled>Click</Button>)
    expect(screen.getByRole('button')).toBeDisabled()
  })

  it('is disabled when loading', () => {
    render(<Button loading>Click</Button>)
    expect(screen.getByRole('button')).toBeDisabled()
  })

  it('sets aria-busy when loading', () => {
    render(<Button loading>Click</Button>)
    expect(screen.getByRole('button')).toHaveAttribute('aria-busy', 'true')
  })

  it('calls onClick when clicked', async () => {
    const onClick = vi.fn()
    render(<Button onClick={onClick}>Click</Button>)
    await userEvent.click(screen.getByRole('button'))
    expect(onClick).toHaveBeenCalledTimes(1)
  })

  it('does not call onClick when disabled', async () => {
    const onClick = vi.fn()
    render(<Button disabled onClick={onClick}>Click</Button>)
    await userEvent.click(screen.getByRole('button'))
    expect(onClick).not.toHaveBeenCalled()
  })

  it('applies cta class by default', () => {
    render(<Button>Click</Button>)
    expect(screen.getByRole('button').className).toMatch(/cta/)
  })

  it('applies secondary variant class', () => {
    render(<Button variant="secondary">Click</Button>)
    expect(screen.getByRole('button').className).toMatch(/secondary/)
  })

  it('renders leading icon', () => {
    render(<Button leadingIcon={<span data-testid="icon">→</span>}>Click</Button>)
    expect(screen.getByTestId('icon')).toBeInTheDocument()
  })
})
