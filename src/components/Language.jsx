import Section from './Section'

const SWAPS = [
  { from: '"I can\'t do this"', to: '"I\'m still learning!"' },
  { from: '"I\'m not good enough"', to: '"I\'m getting better every day"' },
  { from: '"It\'s too hard"', to: '"This is a challenge I can grow from"' },
]

export default function Language() {
  return (
    <Section id="language" step="STEP 2" title="💬 Language">
      <p>
        The words you say to yourself matter. Speak kindly, speak boldly,
        speak like the hero of your own story. Try swapping these phrases:
      </p>
      <div className="grid">
        {SWAPS.map((swap) => (
          <div className="mini-card" key={swap.from}>
            <span className="icon">🙅‍♀️</span>
            {swap.from}
            <br />
            <strong>→ {swap.to}</strong>
          </div>
        ))}
      </div>
    </Section>
  )
}
