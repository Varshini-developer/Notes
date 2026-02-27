import {useState} from 'react'
import './index.css'

const NoteItem = props => {
  const {noteDetails, deleteNote, updateNote} = props
  const {id, title, content, isBold, isItalic, isUnderline} = noteDetails

  const [isEditing, setIsEditing] = useState(false)
  const [editedTitle, setEditedTitle] = useState(title)
  const [editedContent, setEditedContent] = useState(content)

  const onSave = () => {
    if (editedTitle.trim() === '' || editedContent.trim() === '') return

    updateNote(id, editedTitle, editedContent)
    setIsEditing(false)
  }

  const onCancel = () => {
    setEditedTitle(title)
    setEditedContent(content)
    setIsEditing(false)
  }

  return (
    <li className="note-item">
      {isEditing ? (
        <>
          <input
            type="text"
            className="note-title-input"
            value={editedTitle}
            onChange={e => setEditedTitle(e.target.value)}
          />

          <textarea
            className="note-content-input"
            value={editedContent}
            onChange={e => setEditedContent(e.target.value)}
          />

          <div className="note-buttons">
            <button type="button" className="save-button" onClick={onSave}>
              Save
            </button>

            <button type="button" className="cancel-button" onClick={onCancel}>
              Cancel
            </button>
          </div>
        </>
      ) : (
        <>
          <h3 className="note-title">{title}</h3>

          <p
            className={`note-content 
              ${isBold ? 'bold' : ''} 
              ${isItalic ? 'italic' : ''} 
              ${isUnderline ? 'underline' : ''}`}
          >
            {content}
          </p>

          <div className="note-buttons">
            <button
              type="button"
              className="edit-button"
              onClick={() => setIsEditing(true)}
            >
              Edit
            </button>

            <button
              type="button"
              className="delete-button"
              onClick={() => deleteNote(id)}
            >
              Delete
            </button>
          </div>
        </>
      )}
    </li>
  )
}

export default NoteItem
