import React from 'react'
import './index.css'

const Additem =({newItem,setNewItem,handleSubmit}) => {
  return (
    <form className='addform' onSubmit={handleSubmit}>
        <label htmlFor="">Add Item</label>
        <input type="text"
            autoFocus
            id='additem'
            type="text"
            placeholder='Add Item'
            required
            value={newItem}
            onChange={(e)=>setNewItem(e.target.value)}
        />
        <button type='submit'>Add</button>

    </form>
  )
}

export default Additem