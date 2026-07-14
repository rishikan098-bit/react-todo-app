import React, { useState } from 'react'

const Show=({text, onDelete})=>{
 return <div className='bg-amber-50 flex justify-between min-w-96 items-center p-3 min-h-14 font-bold  text-2xl '><span>{text} </span>
 <button 
 onClick={onDelete} className='bg-red-600 w-10  h-10 p-3 '>X</button>  </div>

}
const App = () => {

const [input, setInput] = useState("");
const [textvalue, setTextvalue] = useState("");
const [todo, setTodo] = useState([]);

const clicked= (el)=>{
 el.preventDefault();
if(input===""){
  alert("Please enter a task")
  return;
}
setTextvalue(input)
setTodo([...todo,input])


setInput("")
 

}
const deleteall=()=>{
  setTodo([]);
}
const deleteTodo = (idx) => {
  setTodo(prev => prev.filter((currtodoval,i) => i !== idx));
};
console.log(textvalue)
console.log();

  return (
    /*SIMPLE PAGE DIVISION  //  <div className='flex flex-col'>
    <div className='flex flex-row bg-green h-screen'></div>
    <div className=' flex w-full h-screen bg-amber-300 '>
    <div className='bg-amber-800 w-1/2'></div>
    <div className='bg-black w-1/2'>rishi</div>
    </div>
    </div> */
 
<div className='container bg-blue-400- flex flex-col  items-center justify-center gap-4  '>
  
  <div className=' flex  flex-col gap-14'>
    <h1 className='text-6xl font-light '>To-Do List</h1>
  <form className='flex flex-row'>
    <input value={input} onChange={(el)=>{
      setInput(el.target.value)
      console.log(el.target.value)

      
    }} className=' w-96 h-14 text-2xl  p-3 bg-amber-50 ' type="text" placeholder='Add a new task...' ></input>
  <button onClick={clicked} className=' h-14 w-14 text-5xl font-bold flex justify-center scale  bg-blue-500 '>+</button>
  </form>
  </div>
<div className='flex flex-col gap-2 ' >
 
 {todo.map((todo,idx)=> <Show key={idx} text={todo} onDelete={() => deleteTodo(idx)} />)}
</div>
<button onClick={deleteall} className='bg-red-600 text-white h-15 p-3'>Delete All</button>
    </div>
  )
}


export default App
