import React from 'react'

const Search = ({search,setSearch}) => {
  return (
    <div>
      <input 
      type='text'
      value={search}
      placeholder='search here....'
      onChange={(h)=>setSearch(h.target.value)}
      />
    </div>
  )
}

export default Search
