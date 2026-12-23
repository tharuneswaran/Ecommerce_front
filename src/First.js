import React from "react";
import axios from "axios";
import { useState,useEffect } from "react";
const First=()=>{
    const [count,setCount]=useState('')
      useEffect(()=>{
           axios.get('http://localhost:5000/dot')

                
      },[])
    return(
        <>
        <h1>Hello This is the First Page</h1>
        <h1>Backend says: {count}</h1>
        </>
    )
  }
  export default First