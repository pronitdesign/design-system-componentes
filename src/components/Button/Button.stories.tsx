import type { Meta, StoryObj } from '@storybook/react'
import { Button } from './Button'

const ArrowIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M5 12h14M12 5l7 7-7 7" />
  </svg>
)

const meta: Meta<typeof Button> = {
  title: 'Components/Button',
  component: Button,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: 'Button component with CTA, Secondary, and Link Text variants from the Figma design system.',
      },
    },
  },
  argTypes: {
    variant: {
      control: 'select',
      options: ['cta', 'secondary', 'link-text'],
      description: 'Visual style variant',
    },
    size: {
      control: 'select',
      options: ['sm', 'md', 'lg'],
      description: 'Size variant',
    },
    loading: { control: 'boolean', description: 'Loading state' },
    disabled: { control: 'boolean', description: 'Disabled state' },
    fullWidth: { control: 'boolean', description: 'Full width' },
    children: { control: 'text', description: 'Button label' },
  },
}

export default meta
type Story = StoryObj<typeof meta>

export const CTA: Story = {
  args: {
    variant: 'cta',
    children: 'Comprar Agora',
  },
}

export const Secondary: Story = {
  args: {
    variant: 'secondary',
    children: 'Comprar Agora',
  },
}

export const LinkText: Story = {
  args: {
    variant: 'link-text',
    children: 'Comprar Agora',
  },
}

export const SmallSize: Story = {
  args: {
    variant: 'cta',
    size: 'sm',
    children: 'Pequeno',
  },
}

export const LargeSize: Story = {
  args: {
    variant: 'cta',
    size: 'lg',
    children: 'Grande',
  },
}

export const Disabled: Story = {
  args: {
    variant: 'cta',
    children: 'Desabilitado',
    disabled: true,
  },
}

export const Loading: Story = {
  args: {
    variant: 'cta',
    children: 'Carregando',
    loading: true,
  },
}

export const WithLeadingIcon: Story = {
  args: {
    variant: 'cta',
    children: 'Comprar Agora',
    leadingIcon: <ArrowIcon />,
  },
}

export const WithTrailingIcon: Story = {
  args: {
    variant: 'secondary',
    children: 'Ver mais',
    trailingIcon: <ArrowIcon />,
  },
}

export const FullWidth: Story = {
  args: {
    variant: 'cta',
    children: 'Comprar Agora',
    fullWidth: true,
  },
}

export const Playground: Story = {
  args: {
    variant: 'cta',
    size: 'md',
    children: 'Comprar Agora',
    loading: false,
    disabled: false,
    fullWidth: false,
  },
}
