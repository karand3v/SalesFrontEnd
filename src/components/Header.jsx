import { Link, useNavigate } from "react-router-dom";
import { CiChat1, CiSettings } from "react-icons/ci";
import { RxAvatar } from "react-icons/rx";
import { IoIosNotificationsOutline } from "react-icons/io";
import { IoIosAdd } from "react-icons/io";
import { RiGeminiLine } from "react-icons/ri";
import { TbLogout } from "react-icons/tb";
import { FaListUl } from "react-icons/fa";
import "./Header.css";
import { toast } from "react-toastify"
import { SplitText } from "gsap/SplitText";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { useRef } from "react";
import { Outlet } from "react-router-dom"
// Register plugins once outside the component
gsap.registerPlugin(useGSAP, SplitText);

const Header = ({ isListVisible, 
  setIsListVisible,
   listView, 
   setListView, 
   setIsEditing, 
   isEditing ,
   addProductVisible,
    setAddProductVisible
  }) => {


// there is a layout mistake i did i did a header in the react folder but i also should have sidebar in there , i have made a side bar in newLayout i wanna 
// merge both newlayout sidebar , and the header in the react , 

  const container = useRef(null);

  useGSAP(
    () => {
      const split = SplitText.create(".animated-header", { type: "chars" });

      gsap.set(".animated-header", { visibility: "visible" });

      gsap.from(split.chars, {
        y: 30,
        opacity: 0,
        color: "#41e9ff",
        stagger: 0.05,
        duration: 0.5,
        ease: "power2.out",
        force3D: true,
        willChange: "transform, opacity",
        clearProps: "transform,willChange",
      });
    },
    { scope: container, dependencies: [listView, isEditing], revertOnUpdate: true }
  );


  function addRecordHandler() {
    if (isListVisible === false || listView == false) {
      toast.warning("Please add info and then click on save button", {
        theme: "dark"
      });
    } else {
      setIsListVisible(false);
      setListView(false);
      setIsEditing(false)
    }
  }



  async function showListHandle(e) {
    e.preventDefault();
    const userSavedData = JSON.parse(localStorage.getItem("isLoggedIn"));
    const userId = userSavedData?.userinfo?.data.at(-1)?.userInfo?.id;
    
    const response = await fetch(
      `https://localhost:44336/api/SalesReportManagement/${userId}`
    );
    const data2 = await response.json();

    const filteredData = data2.filter((ele) => Array.isArray(ele.rows) && ele.rows.length >= 1);

    localStorage.setItem("listArray", JSON.stringify(filteredData));
    console.log(" 84 | List Array");
    const listArray = localStorage.getItem("listArray");
    console.log(listArray);     
    setIsListVisible(true);
    setListView(true);
    setIsEditing(false)
  }

  const navigate = useNavigate();
  function addProductHandler(e){
    // alert(' add Product Handler' );
    setAddProductVisible(!addProductVisible);
    // navigate("/addProducts");
  }

  return (
    <>
      <nav className="navBar-1" ref={container}>

        <div className="header-section left-header-section">
          <img src="src/assets/Sales/es.png" alt="Logo" />
          <h3 key={`${listView}-${isEditing}`} className="animated-header">
            {isEditing
              ? "Modifying Order"
              : listView
                ? "Orders List"
                : "Add Sales Orders"}</h3>
        </div>


        {/* <div className="header-section middle-header-section">
          <search> hi </search>
        </div> */}

        <div className="header-section right-header-section">

          {/* <button className ="add-new-product" title="Add New Product">
            Add Product
          </button> */}
          {(isListVisible ? 
          <button title="Add New Record" className="new-record-button" onClick={addRecordHandler}>
            <IoIosAdd />
            Add Record
          </button>
            :
            isEditing ?
              <button title="Show list" className="Show-list display-none" onClick={showListHandle}>
                <FaListUl />
                Orders List
              </button>
              : <button title="Show list" className="Show-list" onClick={showListHandle}>
                <FaListUl />
                Orders List
              </button>)}
            
              {/* {(
                isListVisible ? <button onClick={addProductHandler} className="add-Product-class">{addProductVisible ? "Quit Adding" : "Add Product"}</button> : ""
              )} */}

          {/* <Link to="/Chat">
            <CiChat1 />
          </Link>
          <Link to="/Profile">
            <RxAvatar />
          </Link>
          <Link to="/Notification">
            <IoIosNotificationsOutline />
          </Link>
          <Link to="AskGemini">
            <RiGeminiLine />
          </Link>
          <Link to="Settings">
            <CiSettings />
          </Link>
          <Link to="/logout">
            <TbLogout />
          </Link> */}
        </div>
      </nav>
      {/* <div className="bottom-border-line-header"></div> */}
      <Outlet />
    </>
  );
};

export default Header;
