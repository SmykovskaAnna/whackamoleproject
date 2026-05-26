import ScorePanel from '../components/ScorePanel'

export default {
  title: 'Components/ScorePanel',
  component: ScorePanel,
  argTypes: {
    score: { control: 'number' },
    time: { control: 'number' },
    status: { control: 'text' },
    highlight: { control: 'boolean' }
  }
}

export const Ready = {
  args: {
    score: 0,
    time: 30,
    status: 'Ready to play',
    highlight: false
  }
}

export const LateGame = {
  args: {
    score: 12,
    time: 5,
    status: 'Hurry up, last few seconds!',
    highlight: false
  }
}

export const Highlighted = {
  args: {
    score: 8,
    time: 20,
    status: 'New high score candidate',
    highlight: true
  }
}
