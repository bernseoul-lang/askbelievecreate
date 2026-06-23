const SECTIONS = [
  { id: 'dream', label: '🌙 Dream' },
  { id: 'language', label: '💬 Language' },
  { id: 'ask', label: '❓ Ask' },
  { id: 'believe', label: '💖 Believe' },
  { id: 'create', label: '🎨 Create' },
]

export default function Header() {
  return (
    <header>
      <div className="crown">👑</div>
      <h1>Dream • Believe • Create</h1>
      <p>A magical little corner for girls who dare to dream big ✨🌸</p>
      <nav>
        {SECTIONS.map((s) => (
          <a key={s.id} href={`#${s.id}`}>
            {s.label}
          </a>
        ))}
      </nav>
    </header>
  )
}
