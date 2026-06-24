import React from 'react'

const Searchitem = ({search,setSearch}) => {
  return (
    <form className='searchForm ' onSubmit={(e)=>e.preventDefault()}>
        <label htmlFor="">Search</label>
        <input type="text"
            input='text'
            id='search'
            role='search'
            placeholder='Search Items'
            value={search}
            onChange={(e)=>{setSearch(e.target.value)}}
            />
    </form>
  )
}

export default Searchitem