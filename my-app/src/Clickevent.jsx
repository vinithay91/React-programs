import React from 'react'
import { useState } from 'react'
const Clickevent = () => {
    const [number,setNumber]=useState(0)
    const increment=()=>{
        setNumber(number+1)
    }
    const decrement=()=>{
        if(number>=1){
        setNumber(number-1)
        }
    }
    const reset=()=>{
        setNumber(0)
    }
  return (
    <div>
        <h1>{number}</h1>
        <button className="longbutton" onClick={increment}>Increment</button>
        <button className="longbutton" onClick={decrement}>Decrement</button>
        <button className="longbutton" onClick={reset}>reset</button>
    </div>
  )
}

export default Clickevent