import React from 'react'

const Content2 = ({my,handleDelete}) => {
  return (
    <div>
      {my.map((k)=>{
        return(
            <div key={k.id}>
                <h4>{k.product}</h4>
                <h4>{k.price}</h4>
                <button onClick={()=>handleDelete(k.id)}>Delete</button>

            </div>
        )
      })}
    </div>
  )
}

export default Content2
