import NoteItem from '../NoteItem'
import './index.css'

const NoteList = ({notesList, deleteNote, updateNote}) => {
  return (
    <ul className="notes-list">
      {notesList.map(each => (
        <NoteItem
          key={each.id}
          noteDetails={each}
          deleteNote={deleteNote}
          updateNote={updateNote}
        />
      ))}
    </ul>
  )
}

export default NoteList
