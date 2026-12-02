import { Link } from "react-router-dom";
import { CiChat1 } from "react-icons/ci";
import { RxAvatar } from "react-icons/rx";
import { IoIosNotificationsOutline } from "react-icons/io";
import { RiGeminiLine } from "react-icons/ri";
import { CiSettings } from "react-icons/ci";
import { TbLogout } from "react-icons/tb";


import "./Header.css"
const Header = () => {
    return (
        <>
        <nav className='navBar-1'>
            <div className="header-section left-header-section">
                <img src='src\assets\Sales\es.png' alt="" />
                <h3>Add Sales Order</h3>
            </div> 
            <div className="header-section right-header-section">
                <Link to="/Chat"> <CiChat1 /> </Link>
                <Link to="/Profile"> <RxAvatar/> </Link>
                <Link to="/Notification"> <IoIosNotificationsOutline /> </Link>
                <Link to="AskGemini"> <RiGeminiLine /> </Link>
                <Link to="Settings"> <CiSettings /> </Link>
                <Link to="/logout"> <TbLogout /> </Link>
            </div>
        </nav>
            <div className="bottom-border-line-header"></div>
        </>
    )
}

export default Header