import {useState, useEffect} from 'react'
import BeatLoader from 'react-spinners/BeatLoader'
import NoteInput from '../NoteInput'
import NoteList from '../NoteList'
import './index.css'

const API_URL = 'https://6999653b9a9ce1d259f1bf8a.mockapi.io/notes'

const Notes = () => {
  const [notesList, setNotesList] = useState([])
  const [searchInput, setSearchInput] = useState('')
  const [isLoading, setIsLoading] = useState(true)

  //  GET NOTES (Fetch on page load)
  useEffect(() => {
    const fetchNotes = async () => {
      try {
        const userId = localStorage.getItem('jwt_token')

        // If no token, stop execution
        if (!userId) {
          setIsLoading(false)
          return
        }

        const response = await fetch(`${API_URL}?userId=${userId}`)
        if (response.ok) {
          const data = await response.json()
          setNotesList(data)
        }
      } catch (error) {
        console.log('Error fetching notes:', error)
      } finally {
        setIsLoading(false)
      }
    }

    fetchNotes()
  }, [])

  //  ADD NOTE (POST)
  const addNote = async note => {
    try {
      const noteWithUser = {
        ...note,
        userId: localStorage.getItem('jwt_token'),
      }

      const response = await fetch(API_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(noteWithUser),
      })

      if (response.ok) {
        const newNote = await response.json()
        setNotesList(prev => [...prev, newNote])
      }
    } catch (error) {
      console.log('Error adding note:', error)
    }
  }

  //  DELETE NOTE
  const deleteNote = async id => {
    try {
      const response = await fetch(`${API_URL}/${id}`, {
        method: 'DELETE',
      })

      if (response.ok) {
        setNotesList(prev => prev.filter(each => each.id !== id))
      } else {
        console.log('Delete failed')
      }
    } catch (error) {
      console.log('Error deleting note:', error)
    }
  }

  //  UPDATE NOTE (PUT)
  const updateNote = async (id, newTitle, newContent) => {
    try {
      const existingNote = notesList.find(each => each.id === id)

      const updatedData = {
        ...existingNote,
        title: newTitle,
        content: newContent,
      }

      const response = await fetch(`${API_URL}/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(updatedData),
      })

      if (response.ok) {
        const updatedNote = await response.json()
        setNotesList(prev =>
          prev.map(each => (each.id === id ? updatedNote : each)),
        )
      }
    } catch (error) {
      console.log('Error updating note:', error)
    }
  }

  const filteredNotes = notesList.filter(
    each =>
      each.title.toLowerCase().includes(searchInput.toLowerCase()) ||
      each.content.toLowerCase().includes(searchInput.toLowerCase()),
  )

  return (
    <div className="notes-container">
      <h2 className="section-title">Add New Note</h2>
      <NoteInput addNote={addNote} />

      <h2 className="section-title search-title">Search a Note</h2>
      <input
        type="search"
        placeholder="Search by title or content..."
        className="search-input"
        value={searchInput}
        onChange={e => setSearchInput(e.target.value)}
      />

      {isLoading ? (
        <div className="loading-container">
          <BeatLoader color="red" />
        </div>
      ) : filteredNotes.length === 0 ? (
        <div className="no-notes-container">
          <img
            src="https://assets.ccbp.in/frontend/react-js/no-jobs-img.png"
            alt="no notes"
            className="no-notes-image"
          />
          <p className="no-notes-message">
            🗒️ No notes found. Start by adding a new note!
          </p>
        </div>
      ) : (
        <NoteList
          notesList={filteredNotes}
          deleteNote={deleteNote}
          updateNote={updateNote}
        />
      )}
    </div>
  )
}

export default Notes
