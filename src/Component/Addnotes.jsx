import React, { useState, useContext } from "react";
import noteContext from "../context/notes/noteContext";

function Addnotes() {
  const context = useContext(noteContext);
  const { addNote } = context;

  const [note, setNote] = useState({
    title: "",
    description: "",
    tag: "",
  });
  const handleClick = (e) => {
    e.preventDefault();
    addNote(note.title, note.description, note.tag);
    setNote({ title: "",description: "",tag: ""})
  };
  const onChange = (e) => {
    setNote({ ...note, [e.target.name]: e.target.value });
    
  };

  return (
    <div className="container my-3">
      <h2>Add a Note</h2>
      <form id="addnoteform">
        <div className="mb-3">
          <label htmlFor="title" className="form-label">
            Title
          </label>
          <input
            type="text"
            value={note.title}
            onChange={onChange}
            className="form-control"
            id="title"
            name="title"
            aria-describedby="emailHelp"
          />
        </div>
        <div className="mb-3">
          <label htmlFor="description" className="form-label">
            Description
          </label>
          <input
            type="text"
            value={note.description}
            onChange={onChange}
            className="form-control"
            name="description"
            id="description"
          />
        </div>
         <div className="mb-3">
          <label htmlFor="tag" className="form-label">
            Tag
          </label>
          <input
            value={note.tag}
            onChange={onChange}
            type="text"
            className="form-control"
            name="tag"
            id="tag"
          />
        </div>
        <button  disabled={note.title.length <= 5 || note.description.length <= 5} type="submit" className="btn btn-primary" style={{float: "left", marginRight: "10px"}} onClick={handleClick}>
          Add Note
        </button>
        <div className="text-left p-2">{'( Note - minimum length title and description should be 5 )'}</div>
      </form>
    </div>
  );
}

export default Addnotes;
