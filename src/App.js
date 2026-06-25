import Header from './Header';
import './App.css';
import Content from './Content';
import Footer from './Footer';
import './index.css'
import React, { useState } from 'react'
import Additem from './Additem';
import Searchitem from './Searchitem';

function App() {
  const [items, setItems]=useState(JSON.parse(localStorage.getItem('todo_list')));

    const [newItem, setNewItem]=useState([])
    const  [search,setSearch ]=useState('')

    const addItem=(item)=>{
        const id = items.length ? items[items.length -1].id +1 : 1
        const addNewItem = {id,checked:false,item}
        const listItems =[...items,addNewItem]
        setItems(listItems)
        localStorage.setItem("todo_list",JSON.stringify(listItems))
    }
    const handelCheck = (id) =>{
        const listItems = items.map((item)=> item.id===id ? {...item, checked:!item.checked} : item)
        setItems(listItems)
        localStorage.setItem("todo_list",JSON.stringify(listItems))
      }
    const handleDelete=(id)=>{
        const listItems = items.filter((item)=>item.id!==id )
        setItems(listItems)
        localStorage.setItem("todo_list",JSON.stringify(listItems))

    }    
    const handleSubmit = (e)=>{
      e.preventDefault()
      addItem(newItem)
      setNewItem('')
    }
    

  return (
    <div className='App'>
        <Header title="React_Based_Do_To_List"/>
        <Additem 
          newItem={newItem}
          setNewItem={setNewItem}
          handleSubmit={handleSubmit}
        />
        <Searchitem
          search={search}
          setSearch={setSearch}
        />
        <Content
            items={(items || []).filter(item =>
              item.item.toLowerCase().includes(search.toLowerCase())
            )}
            setItem={setItems}
            handelCheck={handelCheck}
            handleDelete={handleDelete}
          />
        <Footer
          length={items.length}
        />

    </div>
  );
}

export default App;
