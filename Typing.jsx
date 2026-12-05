import { useEffect, useState } from 'react'

export default function Typing({ words }) {
  const [i, setI] = useState(0)
  const [text, setText] = useState('')
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    const word = words[i]
    const done = !deleting && text === word
    const empty = deleting && text === ''
    const delay = done ? 1400 : empty ? 300 : deleting ? 35 : 80
    const t = setTimeout(() => {
      if (done) setDeleting(true)
      else if (empty) { setDeleting(false); setI((i + 1) % words.length) }
      else setText(word.slice(0, text.length + (deleting ? -1 : 1)))
    }, delay)
    return () => clearTimeout(t)
  }, [text, deleting, i, words])

  return <span className="typing" aria-label={words.join(', ')}>{text}<i className="caret" /></span>
}
