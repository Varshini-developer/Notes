import {useState} from 'react'
import './index.css'

const NoteInput = ({addNote}) => {
  const [title, setTitle] = useState('')
  const [content, setContent] = useState('')
  const [error, setError] = useState('')

  const [isBold, setIsBold] = useState(false)
  const [isItalic, setIsItalic] = useState(false)
  const [isUnderline, setIsUnderline] = useState(false)
  const [isBullet, setIsBullet] = useState(false)

  // ✅ Toggle formatting
  const toggleBold = () => setIsBold(prev => !prev)
  const toggleItalic = () => setIsItalic(prev => !prev)
  const toggleUnderline = () => setIsUnderline(prev => !prev)

  const toggleBullet = () => {
    setIsBullet(prev => !prev)

    // If turning on bullet and content is not empty
    if (!isBullet && content.length > 0) {
      setContent('• ' + content)
    }
  }

  // ✅ Handle typing
  const handleContentChange = e => {
    setContent(e.target.value)
  }

  // ✅ Handle Enter key for bullets
  const handleKeyDown = e => {
    if (isBullet && e.key === 'Enter') {
      e.preventDefault()
      setContent(prev => prev + '\n• ')
    }
  }

  // ✅ Add Note
  const handleAdd = () => {
    if (title.trim() === '' && content.trim() === '') {
      setError('Title and Content are required')
      return
    }
    if (title.trim() === '') {
      setError('Title is required')
      return
    }
    if (content.trim() === '') {
      setError('Content is required')
      return
    }

    addNote({
      title,
      content,
      isBold,
      isItalic,
      isUnderline,
    })

    // Reset
    setTitle('')
    setContent('')
    setIsBold(false)
    setIsItalic(false)
    setIsUnderline(false)
    setIsBullet(false)
    setError('')
  }

  return (
    <div className="editor-container">
      <label className="input-label" htmlFor="title">
        Title
      </label>

      <input
        id="title"
        type="text"
        value={title}
        onChange={e => setTitle(e.target.value)}
        placeholder="Enter note title"
        className="title-input"
      />

      <label className="input-label" htmlFor="content">
        Content
      </label>

      <div className="editor-box">
        <div className="toolbar">
          <button
            type="button"
            onClick={toggleBold}
            className={isBold ? 'active' : ''}
          >
            B
          </button>

          <button
            type="button"
            onClick={toggleItalic}
            className={isItalic ? 'active' : ''}
          >
            I
          </button>

          <button
            type="button"
            onClick={toggleUnderline}
            className={isUnderline ? 'active' : ''}
          >
            U
          </button>

          <button
            type="button"
            onClick={toggleBullet}
            className={isBullet ? 'active' : ''}
          >
            •
          </button>
        </div>

        <textarea
          value={content}
          onChange={handleContentChange}
          onKeyDown={handleKeyDown}
          placeholder="Enter note content"
          className={`content-textarea 
            ${isBold ? 'bold' : ''} 
            ${isItalic ? 'italic' : ''} 
            ${isUnderline ? 'underline' : ''}`}
        />
      </div>

      {error && <p className="error-message">{error}</p>}

      <button type="button" onClick={handleAdd} className="post-btn">
        Add Note
      </button>
    </div>
  )
}

export default NoteInput
