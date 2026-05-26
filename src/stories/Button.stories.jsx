import Button from '../components/Button'

export default {
  title: 'Components/Button',
  component: Button,
  argTypes: {
    variant: {
      control: 'select',
      options: ['primary', 'secondary', 'ghost']
    },
    size: {
      control: 'select',
      options: ['sm', 'md']
    }
  }
}

export const Primary = {
  args: {
    children: 'Start Game',
    variant: 'primary',
    size: 'md'
  }
}

export const Secondary = {
  args: {
    children: 'Settings',
    variant: 'secondary',
    size: 'md'
  }
}

export const Ghost = {
  args: {
    children: 'Learn More',
    variant: 'ghost',
    size: 'sm'
  }
}
