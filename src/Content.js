import React, { useEffect, useState } from 'react'
import Content2 from './Content2'
import Search from './Search'
import AddItem from './AddItem'

const Content = () => {
    const[my,setmy]=useState(()=>{
        try{
            const sec=localStorage.getItem("lakshmi")
            return sec?JSON.parse(sec):[]
        }
        catch(e){
            console.log("localstorage error",e)
            return
         }
    })
    const[pro,setpro]=useState("")
    const[pr,setpr]=useState("")

    const handleSubmit=(e)=>{
        e.preventDefault()
    

    const fi={
        id:my.length?my[my.length-1].id+1:1,
        product:pro,
        price:pr
    }
    setmy([...my,fi])
    setpro("")
    setpr("")
}

    const[search,setSearch]=useState("")

    useEffect(()=>{
        let a=JSON.stringify(my)
        localStorage.setItem("lakshmi",a)

    },[my])

    function handleDelete(id){
        console.log(id)

        const to=my.filter((j)=>{
            return j.id!==id
        })
        setmy(to)
    }

  return (
    <div>
      <Search
      search={search}
      setSearch={setSearch}
      />
      <br />
      <br />
      <AddItem 
      pro={pro}
      setpro={setpro}
      pr={pr}
      setpr={setpr}
      handleSubmit={handleSubmit}
      />
      <Content2 
      my={my.filter((j)=>j.product.toLowerCase
        ().includes(search.toLowerCase()))}
      handleDelete={handleDelete}
      />
    </div>
  )
}

export default Content
