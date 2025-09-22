/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable no-unused-vars */
// import React from 'react'

import { useEffect, useState } from "react"

function Body() {
  const [sec,setSec]=useState(2*60*60*24)
  const [days,setDays]=useState(0);
  const [hours,setHours]=useState(0);
  const [minutes,setMinutes]=useState(0);
  const [seconds,setSeconds]=useState(0);

  const timerLogic=()=>{
    if(sec<0){clearTimeout();return;}
    const d = Math.floor(Math.floor(sec/3600)/24);
    const h = Math.floor((sec-d*3600*24)/3600);
    const m= Math.floor((sec-d*3600*24-h*3600)/60)
    const s= Math.floor(sec-d*3600*24-h*3600-m*60)
    setDays(d);
    setHours(h);
    setMinutes(m)
    setSeconds(s)
    setSec(sec-1)
  }

 useEffect(()=>{
  const timeloop=setTimeout(() => {
    timerLogic()
  }, 1000);
  return ()=>clearTimeout(timeloop);
 },[sec]);

  

  return (
    <div className="body">
      <h3>we{`'`}er launching soon</h3>
      <div className="timer">
        <div>
          <div className="heading">{days<10?'0':null}{days}</div>
          <p>days</p>
        </div>
        <div>
          <div className="heading">{hours<10?'0':null}{hours}</div>
          <p>hours</p>
        </div>
        <div>
          <div className="heading">{minutes<10?'0':null}{minutes}</div>
          <p>minutes</p>
        </div>
        <div>
          <div className="heading">{seconds<10?'0':null}{seconds}</div>
          <p>seconds</p>
        </div>
      </div>
    </div>
  )
}

export default Body
