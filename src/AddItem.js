import React, { useRef } from 'react'

const AddItem = ({pro,setpro,pr,setpr,handleSubmit}) => {
    const ra=useRef()
    function fi(){
        ra.current.focus()
    }
  return (
    <div>
      <form onSubmit={handleSubmit}>
        <input
        ref={ra}
        type='text'
        placeholder='Enter Prodcut'
        value={pro}
        onChange={(e)=>setpro(e.target.value)}
        />
        <br /> 
        <br />

        <input 
        type='number'
        placeholder='Enter Price'
        value={pr}
        onChange={(e)=>setpr(e.target.value)}
        />
        <br />
        <br />

        <button type='submit' onClick={()=>fi()}>AddItem</button>

      </form>

      <hr />

      

      
    </div>
  )
}

export default AddItem
