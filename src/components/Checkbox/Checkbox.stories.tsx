import type { Meta, StoryObj } from '@storybook/react'
import { useState } from 'react'
import { Checkbox } from './Checkbox'

const meta: Meta<typeof Checkbox> = {
  title: 'Components/Checkbox',
  component: Checkbox,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: 'Checkbox component with checked, unchecked, indeterminate, and disabled states. Extracted from Figma design system.',
      },
    },
  },
  argTypes: {
    checked: { control: 'boolean', description: 'Checked state' },
    indeterminate: { control: 'boolean', description: 'Indeterminate state' },
    disabled: { control: 'boolean', description: 'Disabled state' },
    label: { control: 'text', description: 'Label text' },
    description: { control: 'text', description: 'Description text' },
  },
}

export default meta
type Story = StoryObj<typeof meta>

export const Unchecked: Story = {
  args: {
    checked: false,
    onChange: () => {},
  },
}

export const Checked: Story = {
  args: {
    checked: true,
    onChange: () => {},
  },
}

export const Indeterminate: Story = {
  args: {
    checked: false,
    indeterminate: true,
    onChange: () => {},
  },
}

export const DisabledUnchecked: Story = {
  args: {
    checked: false,
    disabled: true,
    onChange: () => {},
  },
}

export const DisabledChecked: Story = {
  args: {
    checked: true,
    disabled: true,
    onChange: () => {},
  },
}

export const WithLabel: Story = {
  args: {
    checked: false,
    label: 'Aceito os termos de uso',
    onChange: () => {},
  },
}

export const WithLabelAndDescription: Story = {
  args: {
    checked: false,
    label: 'Aceito os termos de uso',
    description: 'Ao marcar esta opção você concorda com nossa política de privacidade.',
    onChange: () => {},
  },
}

export const Interactive: Story = {
  render: () => {
    const [checked, setChecked] = useState(false)
    return (
      <Checkbox
        checked={checked}
        onChange={(e) => setChecked(e.target.checked)}
        label="Clique para alternar"
      />
    )
  },
}

export const Playground: Story = {
  args: {
    checked: false,
    disabled: false,
    indeterminate: false,
    label: 'Label do checkbox',
    description: '',
    onChange: () => {},
  },
}
