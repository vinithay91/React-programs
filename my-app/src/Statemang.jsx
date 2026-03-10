
import React from "react"
import { useState,useEffect } from "react"
const Statemang = () => {
    const [city,setCity]=useState("hyd")
    useEffect(()=>{
         if(city=="hyd"){
        setCity("Banglur")
    }else{
        setCity("dekhi")
    }
    },[])
  return (
    <div>
        <h1> i am born{city}</h1>
    </div>
  )
}

export default Statemang