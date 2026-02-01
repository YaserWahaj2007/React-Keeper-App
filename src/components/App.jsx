import react, { useState } from "react";
import Header from "./Header"
import Box from "./Box"
import Footer from "./Footer"
import Create from "./Create";


function App(){
//////////////////handle insert item/items/////////////////////////////////
  const [notes, setNotes] = useState([])
  function addNote(newNote){
    setNotes(prevNotes => {
      return [...prevNotes, newNote]
    })
  }

//////////////////handle Delete each item/////////////////////////////////
  function deleteItem(id){
    return setNotes(prevNotes => {
      return prevNotes.filter((noteItem, index) => {return index !== id})
    })
  }  

    return (
        <div>
            <Header/>
            <Create onAdd={addNote}/>
            <div className="created-box"> 
              {notes.map((noteItem, index) => {

                  return <div>
                           <Box 
                            key={index} 
                            id={index} 
                            title={noteItem.title} 
                            content={noteItem.content} 
                            onDelete={deleteItem}
                            />
                        </div> 

                      })}
              </div>
            <Footer />
        </div>
    );

}

export default App;