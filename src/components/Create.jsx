import { useState } from 'react'
import Section from './Section'

export default function Create() {
  const [wish, setWish] = useState('')
  const [message, setMessage] = useState(null)

  function makeWish() {
    const trimmed = wish.trim()
    setMessage(
      trimmed
        ? `✨ Your wish "${trimmed}" has been sent out into the stars! Believe in it, and start creating it today. 💫`
        : 'Type your dream first, sweetie! 🌸',
    )
  }

  return (
    <Section id="create" step="STEP 5" title="🎨 Create">
      <p>
        Now it's time to make your dream real! Write down one wish, and
        let's send a little sparkle of belief out into the universe.
      </p>
      <textarea
        value={wish}
        onChange={(e) => setWish(e.target.value)}
        placeholder="My dream is to..."
        rows={3}
      />
      <button className="dream-btn" onClick={makeWish}>
        ✨ Make a Wish ✨
      </button>
      {message && <div className="wish-output">{message}</div>}
    </Section>
  )
}
