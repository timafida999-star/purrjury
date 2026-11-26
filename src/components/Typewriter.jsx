import { useEffect, useState } from 'react'

export default function Typewriter({ text, speed = 16, onDone }) {
  const [count, setCount] = useState(0)
  const done = count >= text.length

  useEffect(() => {
    if (done) {
      onDone?.()
      return
    }
    const id = setTimeout(() => setCount((c) => Math.min(text.length, c + 2)), speed)
    return () => clearTimeout(id)
  }, [count, done, speed, text.length, onDone])

  return (
    <p className="typewriter" onClick={() => setCount(text.length)}>
      {text.slice(0, count)}
      {!done && <span className="caret" />}
    </p>
  )
}
