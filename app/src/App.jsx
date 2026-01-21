import { useState } from 'react'
import './App.css'

function App() {
  const [notes, setNotes] = useState([
    { id: 2, title: 'Покупки', content: 'Молоко, хлеб, яблоки, кофе.' },
    { id: 3, title: 'Учёба', content: 'Повторить HTML, CSS. Доделать макет.' },
    { id: 4, title: 'Список дел', content: 'Позвонить по работе. Отправить документы. Написать заметку.' }
  ])
  const [newTitle, setNewTitle] = useState('')
  const [newContent, setNewContent] = useState('')

  const addNote = () => {
    if (newTitle.trim() || newContent.trim()) {
      const newNote = {
        id: Date.now(),
        title: newTitle,
        content: newContent
      }
      setNotes([...notes, newNote])
      setNewTitle('')
      setNewContent('')
    }
  }

  return (
    <div style={{
      margin: "0 auto",
      background: '#e4e4e4ff',
      padding: '24px',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      color: '#1f2937',
      fontFamily: 'Inter, system-ui, sans-serif',
      width:"90%"
    }}>
      <h1 style={{
        margin: '0 0 20px 0',
        fontSize: '22px',
        fontWeight: 600
      }}>Мини Keep — JSX приложение</h1>

      <section className="new-note" style={{
        width: '100%',
        maxWidth: '700px',
        background: '#ffffff',
        boxShadow: '0 3px 10px rgba(0, 0, 0, 0.08)',
        borderRadius: '12px',
        padding: '14px 18px',
        marginBottom: '24px',
        display: 'flex',
        flexDirection: 'column',
        gap: '8px'
      }}>
        <input
          type="text"
          placeholder="Заголовок"
          value={newTitle}
          onChange={(e) => setNewTitle(e.target.value)}
          style={{
            width: '100%',
            border: 1,
            outline: 'none',
            fontSize: '15px',
            background: 'transparent',
            color: "black"
          }}
        />
        <textarea
          placeholder="Заметка..."
          value={newContent}
          onChange={(e) => setNewContent(e.target.value)}
          style={{
            width: '100%',
            border: 1,
            outline: 'none',
            resize: 'none',
            fontSize: '15px',
            background: 'transparent',
            minHeight: '40px',
            color: "black"
          }}
        />
        <button onClick={addNote} style={{
          alignSelf: 'flex-end',
          padding: '8px 16px',
          background: '#fbbc04',
          border: 'none',
          borderRadius: '8px',
          cursor: 'pointer'
        }}>Добавить</button>
      </section>

      <section style={{
        width: '100%',
        maxWidth: '1100px',
        display: 'flex',
        flexWrap: 'wrap',
        gap: '16px',
      }}>
        {notes.map(note => (
          <article key={note.id} className="note" style={{
            background: '#ffffff',
            borderRadius: '12px',
            boxShadow: '0 3px 10px rgba(0, 0, 0, 0.08)',
            padding: '14px 16px',
            display: 'flex',
            flexDirection: 'column',
            gap: '8px',
            minHeight: '120px'
          }}>
            <h3 style={{
              margin: 0,
              fontSize: '16px',
              fontWeight: 600
            }}>{note.title}</h3>
            <p style={{
              margin: 0,
              fontSize: '14px',
              lineHeight: 1.45,
              color: '#374151'
            }}>{note.content}</p>
          </article>
        ))}
      </section>

      <footer style={{
        marginTop: '40px',
        color: '#6b7280',
        fontSize: '13px'
      }}>
        Мини Keep — динамическое JSX приложение
      </footer>
    </div>
  )
}

export default App
