import React from 'react'

const Lineitems = ({item, setItems, handelCheck, handleDelete}) => {
  return (
         <li className="item" key={item.id}>
            <input 
              type ="checkbox"
              onChange={()=>{handelCheck(item.id)}}
              checked = {item.checked}
              />
              <label 
              style={(item.checked)?{textDecoration:'line-through'}:null}
                onDoubleClick={()=>{handelCheck(item.id)}}
              >{item.item}</label>
              <button  
                tabIndex="0"
                onClick={()=>{handleDelete(item.id)}}
              
              >Delete</button>
          </li>
  )
}

export default Lineitems