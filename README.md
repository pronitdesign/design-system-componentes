# Design System Componentes

Design system with React + TypeScript + Storybook, built from Figma (Componentes e Estilos).

## Setup

```bash
npm install
```

## Development

```bash
# Storybook
npm run storybook

# Tests
npm run test

# Build
npm run build
```

## Components

### Input

```tsx
import { Input } from './src/components/Input'

<Input
  placeholder="Insira seu nome"
  variant="default"        // 'default' | 'focus' | 'filled' | 'error'
  size="md"               // 'sm' | 'md' | 'lg'
  label="Nome"
  helperText="Texto de ajuda"
  errorMessage="Campo obrigatório"
  leadingIcon={<UserIcon />}
  disabled={false}
/>
```

### Button

```tsx
import { Button } from './src/components/Button'

<Button
  variant="cta"           // 'cta' | 'secondary' | 'link-text'
  size="md"               // 'sm' | 'md' | 'lg'
  loading={false}
  fullWidth={false}
  leadingIcon={<ArrowIcon />}
>
  Comprar Agora
</Button>
```

### Checkbox

```tsx
import { Checkbox } from './src/components/Checkbox'

<Checkbox
  checked={false}
  indeterminate={false}
  disabled={false}
  label="Aceito os termos"
  description="Texto de descrição"
  onChange={(e) => console.log(e.target.checked)}
/>
```

## Design Tokens

```typescript
import { colors, typography, spacing } from './src/tokens'

// Primary color: #ff5959
// Font: Plus Jakarta Sans
// Border radius: 8px
```
