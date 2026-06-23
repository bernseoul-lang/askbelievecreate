import { useSparkles } from '../hooks/useSparkles'

export default function Sparkles({ count = 28 }) {
  const sparkles = useSparkles(count)

  return (
    <div className="sparkles" aria-hidden="true">
      {sparkles.map((s) => (
        <div
          key={s.id}
          className="sparkle"
          style={{
            left: s.left,
            top: s.top,
            animationDelay: s.delay,
            fontSize: s.size,
          }}
        >
          {s.emoji}
        </div>
      ))}
    </div>
  )
}
