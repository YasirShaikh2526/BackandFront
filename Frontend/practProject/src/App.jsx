import React, { useEffect, useState } from 'react'
import axios from 'axios'
const App = () => {
  const [note, setnote] = useState([])

  function fetchNotes() {
    axios.get("http://localhost:3000/data")

      .then((res) => {
        setnote(res.data.notes)
      })
  }
  useEffect(() => {
    fetchNotes()
  }, [])

  function handleSubmit(e) {
    e.preventDefault()
    const { title, description } = e.target.elements;
    console.log(title.value, description.value)


    axios.post("http://localhost:3000/data", {
      title: title.value,
      description: description.value
    })
      .then(res => {
        console.log(res.data);
        fetchNotes();
      })
      .catch(err => console.log(err));

  }

  function handleDelete(noteID) {

    axios.delete(`http://localhost:3000/data/${noteID}`)
      .then(res => {
        console.log(res.data);
        fetchNotes();
      })
      .catch(err => console.log(err));
  }

  function handleUpdate(note) {
    const newTitle = prompt("Enter new title", note.title);
    const newDescription = prompt("Enter new description", note.description);
    axios.patch(`http://localhost:3000/data/${note._id}`, {
      title: newTitle,
      description: newDescription
    })
      .then(res => {
        console.log(res.data);
        fetchNotes()
      })
  }
  return (
    <>
      <div className="inp-forms">
        <form onSubmit={handleSubmit}>
          <input name='title' type="text" placeholder="Enter title" />
          <input name='description' type="text" placeholder="Enter description" />
          <button>Submit</button>


        </form>
      </div>

      <div className="notes-main">
        {note.map((note) => (
          <div className="note-child" key={note._id}>
            <h1>{note.title}</h1>
            <h3>{note.description}</h3>
            <div className="buttons">
              <button className='dlt' onClick={() => { handleDelete(note._id) }}>Delete</button>
              <button className='dlt' onClick={() => handleUpdate(note)}>Update</button>
            </div>
          </div>
        ))}
      </div>
    </>
  )
}

export default App