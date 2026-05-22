import type { Meta, StoryObj } from '@storybook/react'
import { Input } from './Input'

const UserIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
    <circle cx="12" cy="7" r="4" />
  </svg>
)

const meta: Meta<typeof Input> = {
  title: 'Components/Input',
  component: Input,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: 'Input component with multiple variants and states extracted from Figma design system.',
      },
    },
  },
  argTypes: {
    variant: {
      control: 'select',
      options: ['default', 'focus', 'filled', 'error'],
      description: 'Visual state of the input',
    },
    size: {
      control: 'select',
      options: ['sm', 'md', 'lg'],
      description: 'Size variant of the input',
    },
    label: { control: 'text', description: 'Label shown in filled state' },
    placeholder: { control: 'text', description: 'Placeholder text' },
    helperText: { control: 'text', description: 'Helper text below input' },
    errorMessage: { control: 'text', description: 'Error message (activates error state)' },
    disabled: { control: 'boolean', description: 'Disabled state' },
  },
}

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    placeholder: 'Insira seu nome',
    leadingIcon: <UserIcon />,
    variant: 'default',
  },
}

export const Focus: Story = {
  args: {
    placeholder: 'Insira seu nome',
    leadingIcon: <UserIcon />,
    variant: 'focus',
  },
}

export const Filled: Story = {
  args: {
    label: 'Nome',
    value: 'Marly Silva',
    leadingIcon: <UserIcon />,
    variant: 'filled',
    onChange: () => {},
  },
}

export const Error: Story = {
  args: {
    placeholder: 'Insira seu nome',
    leadingIcon: <UserIcon />,
    variant: 'error',
    errorMessage: 'Campo obrigatório',
  },
}

export const Disabled: Story = {
  args: {
    placeholder: 'Insira seu nome',
    leadingIcon: <UserIcon />,
    disabled: true,
  },
}

export const WithHelperText: Story = {
  args: {
    placeholder: 'Insira seu nome',
    helperText: 'Digite seu nome completo',
    leadingIcon: <UserIcon />,
  },
}

export const SmallSize: Story = {
  args: {
    placeholder: 'Pequeno',
    size: 'sm',
    leadingIcon: <UserIcon />,
  },
}

export const LargeSize: Story = {
  args: {
    placeholder: 'Grande',
    size: 'lg',
    leadingIcon: <UserIcon />,
  },
}

export const Playground: Story = {
  args: {
    placeholder: 'Insira seu nome',
    leadingIcon: <UserIcon />,
    variant: 'default',
    size: 'md',
    label: 'Nome',
    helperText: '',
    errorMessage: '',
    disabled: false,
  },
}
