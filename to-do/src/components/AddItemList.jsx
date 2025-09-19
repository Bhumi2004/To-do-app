import React from 'react'

import ItemCard from './ItemCard';

const AddItemList = (props) => {
   const deleteTasks=(task)=>
   {
    props.getTasks(task)
   }
 const renderTask = props.tasks.map((task, index) => {
      return <ItemCard key={index} task={task} clickHandler={deleteTasks}   editHandler={props.editHandler} ></ItemCard>;
   });
  return (
    <div>
      {renderTask}
    </div>
  )
}

export default AddItemList
