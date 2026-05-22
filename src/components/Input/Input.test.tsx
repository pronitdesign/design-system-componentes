import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, it, expect, vi } from 'vitest'
import { Input } from './Input'

describe('Input', () => {
  it('renders with placeholder', () => {
    render(<Input placeholder="Insira seu nome" />)
    expect(screen.getByPlaceholderText('Insira seu nome')).toBeInTheDocument()
  })

  it('renders helper text', () => {
    render(<Input helperText="Texto de ajuda" placeholder="test" />)
    expect(screen.getByText('Texto de ajuda')).toBeInTheDocument()
  })

  it('renders error message', () => {
    render(<Input errorMessage="Campo obrigatório" placeholder="test" />)
    expect(screen.getByText('Campo obrigatório')).toBeInTheDocument()
  })

  it('sets aria-invalid when in error state', () => {
    render(<Input errorMessage="Erro" placeholder="test" />)
    expect(screen.getByRole('textbox')).toHaveAttribute('aria-invalid', 'true')
  })

  it('is disabled when disabled prop is true', () => {
    render(<Input disabled placeholder="test" />)
    expect(screen.getByRole('textbox')).toBeDisabled()
  })

  it('renders leading icon', () => {
    render(<Input leadingIcon={<span data-testid="icon">icon</span>} placeholder="test" />)
    expect(screen.getByTestId('icon')).toBeInTheDocument()
  })

  it('renders floating label in filled variant', () => {
    render(<Input variant="filled" label="Nome" value="Marly" onChange={() => {}} placeholder="" />)
    expect(screen.getByText('Nome')).toBeInTheDocument()
  })

  it('calls onChange when typing', async () => {
    const onChange = vi.fn()
    render(<Input placeholder="test" onChange={onChange} />)
    await userEvent.type(screen.getByRole('textbox'), 'hello')
    expect(onChange).toHaveBeenCalled()
  })
})
