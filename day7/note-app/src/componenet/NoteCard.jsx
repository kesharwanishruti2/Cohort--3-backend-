import React from "react";

const NoteCard = ({ note,deleteNote,noteForupdate }) => {
  return (
    <div className="w-[30%] min-h-[180px] border border-gray-300 rounded-xl p-4 flex flex-col justify-between shadow-sm bg-white">
      
      <div>
        <h1 className="text-xl font-semibold text-gray-800 mb-2">
          {note.title}
        </h1>

        <p className="text-sm text-gray-600 leading-6">
          {note.description.length > 20 ?  note.description.substring(0,20):note.description}
        </p>
      </div>

      <div className="flex justify-between mt-5">
        <button onClick={()=>noteForupdate(note)} className="px-4 py-2 bg-yellow-500 text-black rounded-lg hover:bg-yellow-600">
          Update
        </button>

        <button  onClick={()=>{
            deleteNote(note._id)
        }}className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600">
          Delete
        </button>
      </div>

    </div>
  );
};

export default NoteCard;