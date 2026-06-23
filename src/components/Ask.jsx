import Section from './Section'

const PROMPTS = [
  'What makes me happy?',
  'Who can I learn from?',
  "What's one small step I can take today?",
]

export default function Ask() {
  return (
    <Section id="ask" step="STEP 3" title="❓ Ask">
      <p>
        Curious minds change the world! Never be afraid to ask questions — to
        your teachers, your parents, your books, and most of all, to
        yourself.
      </p>
      <div className="grid">
        {PROMPTS.map((prompt) => (
          <div className="mini-card" key={prompt}>
            <span className="icon">🌟</span>
            {prompt}
          </div>
        ))}
      </div>
    </Section>
  )
}
