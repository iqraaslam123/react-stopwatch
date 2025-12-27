import React, { useState, useEffect } from "react";
import './App.css';
export default function App() {
const [seconds, setSeconds] = useState(0);
const [isRunning, setIsRunning] = useState(false);

useEffect(()=>{
  let timer;

  if(isRunning){
    timer = setInterval(()=>{
      setSeconds(s=>s+1);
    }, 1000);

  }

  return ()=> clearInterval(timer);
},[isRunning]);

  return(
    <div className="main container">
      <h1 className="heading">Stopwatch with React 🔥</h1>
      <h2 className="sub-heading">⏱️ timer: {seconds} seconds</h2>
      <div className="btns">
        <button className="start" onClick={() => setIsRunning(true)}>Start</button>
        <button className="stop" onClick={() => setIsRunning(false)}>Stop</button>
        <button className="reset" onClick={() => {
          setIsRunning(false);
          setSeconds(0);
        }}>Reset</button>
      </div>
    </div>
  )
}