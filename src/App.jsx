import { Table, X } from 'lucide-react'
import React, { Suspense, useState } from 'react'

const App = () => {
 const [title, setTitle] = useState('')
 const [details, setDetails] = useState('')
 const [task, setTask] = useState([])

  const submitHandler=(e)=>{
      e.preventDefault();
 
      const copyTask=[...task];//it use create copy of current array and maintain past array copy

      copyTask.push({title,details});// add new note to copy

      setTask(copyTask);// update state with new array
 

      console.log(title);
      console.log(details);
      setTitle('')
      setDetails('')
  }

 const deleteNote=(idx)=>{
 const copyTask=[...task]
 copyTask.splice(idx,1);
 setTask(copyTask);
 }
  return (
    <div className='h-screen lg:flex bg-black text-white'>
      <form onSubmit={(e)=>{
        submitHandler(e);
      }} className='flex gap-2 lg:w-1/2 flex-col  items-start p-10 '>
      <h1 className='text-3xl font-bold'>Add Notes</h1>
         <input 
        type='text'
        placeholder='Enter Notes Details'
        className='px-5 w-full font-medium py-2 border-2 outline-none rounded'
        value={title}
        onChange={(e)=>{
          setTitle(e.target.value)
        }}
      
        />
        <textarea
        type='text'
        placeholder='Write Details here'
        className='px-5 h-32 w-full font-medium py-2 flex items-start flex-row border-2 outline-none rounded'
        value={details}
        onChange={(e)=>{
         setDetails(e.target.value)
        }}
        />
        <button className='bg-white w-full active:scale-90 text-black outline-none px-5 py-2 rounded'>Add Note</button>
      
      
      </form>
      <div className=' lg:w-1/2 lg:border-l-2 p-10 '>
      <h1 className='text-3xl font-bold'>Recent Notes</h1>
      <div className='flex flex-wrap items-start gap-5 mt-5 h-[90%] overflow-auto'>
        {task.map(function(elem,idx){

   return <div key={idx} className=' flex justify-between flex-col items-start relative bg-[url(https://static.vecteezy.com/system/resources/previews/037/152/677/non_2x/sticky-note-paper-background-free-png.png)]  bg-cover text-black pt-9 pb-4 px-4 rounded-xl h-52 w-40'>
   
   <div>
     <h3 className=' leading-tight text-xl font-bold'>{elem.title}</h3>
   <p className='mt-2 leading-tight font-medium text-gray-500 break-words whitespace-pre-wrap'>{elem.details}</p>
    </div>
    <button onClick={()=>{
      deleteNote(idx);
    }}  className='w-full cursor-pointer active:scale-95 bg-red-600 text-white py-1 text-xs rounded fomt-bold' >Delete</button>
    </div>
        })}
       

       </div>
      </div>
      </div>
  
  )
}

export default App