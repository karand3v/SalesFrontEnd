import { NavLink, Outlet, useLocation } from "react-router-dom";
import { FiBox, FiHome, FiLogOut, FiUser } from "react-icons/fi";
import logo from "../assets/Sales/es.png";
import "./AppLayout.css";
import { CiSettings } from "react-icons/ci";
import { BiChat, BiLogoUnity, BiLogOut, BiNotification } from "react-icons/bi";
import { FcSettings } from "react-icons/fc";
import { GiEvilMinion, GiGemini } from "react-icons/gi";
import { SiGooglegemini } from "react-icons/si";
import { CgLogOut } from "react-icons/cg";
import { IoLogOutOutline } from "react-icons/io5";
import { DotLottieReact } from '@lottiefiles/dotlottie-react';
import geminiGif from "../assets/Sales/Gemini Google AI.gif"
import { MdCategory } from "react-icons/md";
import { TbCategoryFilled } from "react-icons/tb";
const AppLayout = () => {
    const location = useLocation();
    let pageTitle = "Home";


    if (location.pathname === "/addProducts") {
        pageTitle = "Add Product";
    } else if (location.pathname === "/profile") {
        pageTitle = "My Profile";
    }else if( location.pathname === "/newCategory"){
        pageTitle = "Create Category";
    }

    return (
        <div className="app-layout">
            <aside className="app-sidebar">
                <div className="app-sidebar-brand">
                    <img src={logo} alt="Sales Management" />
                    <span>Sales Management</span>
                </div>

                <p className="app-sidebar-label">WORKSPACE</p>
                <nav className="app-sidebar-navigation" aria-label="Main navigation">
                    <NavLink to="/" end className="app-sidebar-link">
                        <FiHome aria-hidden="true" />
                        <span>Home</span>
                    </NavLink>
                    <NavLink to="/addProducts" className="app-sidebar-link">
                        <FiBox aria-hidden="true" />
                        <span>Add Product</span>
                    </NavLink>
                    <NavLink to="/newCategory" className="app-sidebar-link">
                        <TbCategoryFilled aria-hidden="true" />
                        <span>New Category</span>
                    </NavLink>
                    <NavLink to="/profile" className="app-sidebar-link">
                        <FiUser aria-hidden="true" />
                        <span>My Profile</span>
                    </NavLink>
                </nav>

                <NavLink to="/logout" className="app-sidebar-link app-sidebar-logout">
                    <FiLogOut aria-hidden="true" />
                    <span>Logout</span>
                </NavLink>
            </aside>

            <div className="app-main">
                <header className="app-header">
                    <div>
                        <h1>{pageTitle}</h1>
                        <p>Sales Management Workspace</p>
                    </div>
                    <div className="right-section-header-class">


                        <NavLink to="/Settings" className="app-header-profile">
                            <CiSettings aria-hidden="true" />
                            <span>Settings</span>
                        </NavLink>
                        <NavLink to="/Notification" className="app-header-profile">
                            <BiNotification aria-hidden="true" />
                            <span>Notification</span>
                        </NavLink>
                        <NavLink to="/AskGemini" className="app-header-profile">
                            {/* <SiGooglegemini aria-hidden="true" /> */}
                            <img src={geminiGif} alt="Company Logo"
                                style={{ width: '80px', height: '20px', objectFit: 'contain' }} 
                                />
                            <span>Ai Mode</span>
                        </NavLink>
                        <NavLink to="/Chat" className="app-header-profile">
                            <BiChat aria-hidden="true" />
                            <span>Chat</span>
                        </NavLink>
                        <NavLink to="/profile" className="app-header-profile">
                            <FiUser aria-hidden="true" />
                            <span>Account</span>
                        </NavLink>
                        <NavLink to="/logout" className="app-header-profile">
                            <IoLogOutOutline aria-hidden="true" />
                            <span>Logout</span>
                        </NavLink>
                    </div>

                </header>
                <main className="app-page-content">
                    <Outlet />
                </main>
            </div>
        </div>
    );
};

export default AppLayout;
