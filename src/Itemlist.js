import React from 'react'
import Lineitems from './Lineitems'

const Itemlist = ({items,handelCheck,handleDelete}) => {
  return (
        <ul>
        {items.map((item)=>(
            <Lineitems
                item={item}
                key={item.id}
                handelCheck={handelCheck}
                handleDelete={handleDelete}
            />
           
        ))}

      </ul>
  )
}

export default Itemlist