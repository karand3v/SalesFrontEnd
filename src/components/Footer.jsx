import { React, useEffect, useState } from 'react'
import "./Footer.css"
const Footer = () => {

  const [date, setDate] = useState(new Date());

  const savedItem = localStorage.getItem("isLoggedIn");
  const temp = savedItem ? JSON.parse(savedItem) : null;
  // console.log();



  useEffect(() => {
    const timerId = setInterval(() => {
      setDate(new Date())
    }, 1000);

    // return clearInterval(timerId);
  }, []);

  return (
    <footer className='footer-container'>
      <p> Busy To ERP | </p>
      <p> {date.toString()} </p>
      <p> {temp?.userinfo?.data.at(-1)?.userInfo?.userName ? temp?.userinfo?.data.at(-1)?.userInfo?.userName : temp?.userinfo?.data[0]?.userInfo?.userName} - Busy to ERP </p>
    </footer>
  )
}

export default Footer