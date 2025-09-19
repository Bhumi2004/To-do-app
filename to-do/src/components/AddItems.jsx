import React,{useState} from 'react'
import './AddItems.css';

const AddItems = ({ onAdd }) => {
   const [input, setInput] = useState("");

    const handleAdd = (e) => {
      e.preventDefault();
        if (input.trim() === "") {
      alert("Task cannot be empty! 🚫");
      return;
    }
console.log(input);

    onAdd(input);   // pass input to App
    setInput("");   
  };
  return (
    <div>
      <div className='add-items'>
      <input id='add-item' type='text' name='add-item' placeholder='add-items...'  value={input}
          onChange={(e) => setInput(e.target.value)}/>
    </div>
   <div className='btn-add'>
 <button id='btn-add'  onClick={handleAdd}>add</button>
   </div>
    </div>
  )
}

export default AddItems
