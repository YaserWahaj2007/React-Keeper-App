import React, { useState } from "react";
import AddIcon from '@mui/icons-material/Add';


function Create(props){
    const [note, setNote] = useState({title:"", content:""})

    function handleChange(event){
      const {name, value} = event.target

      setNote(prevNote => {return {...prevNote, [name]:value} })
    }


  function handleClick(event){
    props.onAdd(note)
    event.preventDefault()

    //to Make inputs clear
    setNote({title:"", content:""})
  }
  
  
    return <form className="form">
            <input name="title" placeholder="TITLE" className="title" onChange={handleChange} value={note.title}/><br/>
            <input name="content" placeholder="Content..." onChange={handleChange} value={note.content}/><br/>
            <button onClick={handleClick} className="addBtn"><AddIcon/></button>
        </form>
}
export default Create;