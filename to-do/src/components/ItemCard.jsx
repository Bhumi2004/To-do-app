import React from 'react';
import './ItemCard.css';
import image from '../images/image.png';

const ItemCard = (props) => {
  const name = props.task;

  return (
    <div className='items'>
      <div className='contents'>
        <img id='img-task' src={image} alt='task-img' />
        <div className='headers'>{name}</div>

        {/* Right side buttons */}
        <div className="actions">
          <i
            className="fa fa-trash"
            onClick={() => props.clickHandler(props.task)}
          ></i>
          <button id='btn-edit' onClick={() =>   {const newVal = prompt("Edit task:", props.task);
    if (newVal) props.editHandler(props.task, newVal);}}>Edit</button>
        </div>
      </div>
    </div>
  );
};

export default ItemCard;
