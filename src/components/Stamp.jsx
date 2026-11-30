export default function Stamp({ text, tone = 'red', big = false }) {
  if (!text) return null
  return (
    <div className={`stamp stamp-${tone} ${big ? 'stamp-big' : ''}`} aria-hidden="true">
      <span>{text}</span>
    </div>
  )
}
