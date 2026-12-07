import React, { useEffect, useState } from 'react'
import axios from 'axios';
import NoteCard from './componenet/NoteCard';
const App = () => {
  let [formValue,setFormValue] = useState({
    title:"",
    description:"",
  })
  let [allNotes ,setAllNotes] = useState([])
 const [updateNoteId, setUpdateNoteId] = useState(null)
  const handleChange = (e)=>{
    setFormValue((prev)=>({...prev,[e.target.name]:e.target.value}))
  }


let getAllNote = async()=>{
  try{
 let res = await axios.get("http://localhost:3000/notes/allNotes")
 console.log(res)
 setAllNotes(res.data.data)
  }
  catch(error){
console.log("error in get all note api ",error);
  }
}
useEffect(()=>{
getAllNote()
},[])
const handleSubmit = async(e)=> {
e.preventDefault();

if(updateNoteId){
let res = await axios.put(`http://localhost:3000/notes/${updateNoteId}`,formValue)
console.log(formValue);
setUpdateNoteId(null)
}
else{
//api call
let res = await axios.post("http://localhost:3000/notes/create",formValue)
console.log(formValue);
}

setFormValue({
  title : "",
  description:"",

})
getAllNote()
}

let deleteNote = async (id)=>{
  try{
let res = await axios.delete(`http://localhost:3000/notes/${id}`);
getAllNote()
console.log(res.data)
  }

  catch(error){
    console.log("error in delete note",error)
  }
}
let noteForupdate = async (note)=>{
  console.log(note);
setUpdateNoteId(note._id)
  setFormValue({
    title: note.title,
    description:note.description,

  })
}

  return (
    <div className='h-screen flex p-5 flex-col gap-5' >
    <h1 className='text-3xl font-semibold'>  Notes app</h1>
    <form onSubmit={handleSubmit}
    className='flex w-70 border gap-5 border-black  p-4 rounded-xl flex-col' >
      <input
      onChange={handleChange}
      name= "title"
      value={formValue.title}
      className='p-2 outline rounded text-xl border-black'
      type="text"
       placeholder='Title'
       
       />
      <input
      name = "description"
      onChange={handleChange}
      value = {formValue.description}
      className='p-2 outline rounded text-xl border-black' type="text"
      placeholder='Description'
       minLength={20}
       required
      />
      <button className='bg-blue-500 p-3 rounded'>{updateNoteId ?"Update note": "Add note"}</button>
    </form>
<div className="w-full border border-gray-300 rounded-xl p-5 flex flex-wrap gap-5 bg-gray-50">
        {allNotes.map((val) => (
           <NoteCard
            key={val._id}
            note={val}
            deleteNote={deleteNote}
            noteForupdate={noteForupdate}
          />
        ))}
      </div>
    </div>
  )
}

export default App
