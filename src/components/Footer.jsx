import { React, useEffect, useState } from 'react'
import "./Footer.css"
const Footer = () => {

  const [date, setDate] = useState(new Date());

  useEffect(() => {
    const timerId = setInterval(() => {
      
      setDate(new Date())

    }, 1000);

    // return clearInterval(timerId);
  } , []);

  return (
    <footer className='footer-container'>
      <p> Busy To ERP | </p>
      <p> {date.toString()} </p>
      <p> User - Busy to ERP </p>
    </footer>
  )
}

export default Footer