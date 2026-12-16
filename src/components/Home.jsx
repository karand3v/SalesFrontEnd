import React from 'react';
import "./Home.css";
import Header from "./Header.jsx";
import RightSection from './RightSection.jsx';
import MainBody from "./MainBody.jsx";
import Footer from './Footer.jsx';
import { useState, useEffect } from "react";
import { toast } from "react-toastify"
import { BsThreeDotsVertical } from "react-icons/bs";
import { FaRegSave } from "react-icons/fa";
import { MdDeleteForever } from "react-icons/md";
import { FaEdit } from "react-icons/fa";
import { useGSAP } from "@gsap/react"
import gsap from "gsap"
import AddProducts from "./AddProducts.jsx";

gsap.registerPlugin(useGSAP);




import ContextMenu from "../components/ContextMenu.jsx";
const createEmptyRow = () => ({
    id: crypto.randomUUID(),
    itemDetail: "",
    qty: "",
    uom: "",
    rate: "",
});



const Home = () => {
    // console.log();

    useEffect(() => {
        async function setDataInitialCallFromHome() {

            // const userSavedData = JSON.parse(localStorage.getItem("isLoggedIn"));
            const userId = JSON.parse(localStorage.getItem("isLoggedIn"))?.userinfo?.data.at(-1)?.userInfo?.id;
            const response = await fetch(
                `https://localhost:44336/api/SalesReportManagement/${userId}`
            );
            const data2 = await response.json();

            const filteredData = data2.filter((ele) => Array.isArray(ele.rows) && ele.rows.length >= 1);
            localStorage.removeItem("listArray");
            localStorage.setItem("listArray", JSON.stringify(filteredData));
            console.log("from setDataInitialCallFromHome()");
            console.log(filteredData);
        }
        console.log("initial call");
        setDataInitialCallFromHome();

        setPageLoaded(document.readyState);
    });







    const generateVouherId = () => {

        let voucher = "";
        // console.log(localStorage.getItem("isLoggedIn"));
        const savedRecord = JSON.parse(localStorage.getItem("isLoggedIn"));
        // console.log(savedRecord?.userinfo?.data.length);
        voucher = String(savedRecord?.userinfo?.data.length).padStart(3, '0');
        return voucher;
    }
    const [isEditing, setIsEditing] = useState(false);
    const [addProductVisible, setAddProductVisible] = useState(false);
    const [formData, setFormData] = React.useState(() => {
        const savedItem = localStorage.getItem("isLoggedIn");
        const user = savedItem ? JSON.parse(savedItem) : null;
        // console.log( user?.data );
        // console.log(user?.userinfo?.data);
        const temp = JSON.parse(savedItem);
        console.log("temp")
        console.log(temp);// check
        let sher = temp?.userinfo?.data[0]?.userInfo?.id;
        // console.log(sher);
        // console.log( sher );
        if (!sher) {
            sher = temp?.userinfo?.data.at(-1)?.userInfo?.id;
        }
        return {
            userId: sher,
            voucherNo: `ES-${generateVouherId()}`,
            date: new Date().toISOString().split("T")[0],
            location: '',
            orderType: '',
            narration: '',
            rows: Array.from({ length: 5 }, createEmptyRow),
        };
    });
    const [isListVisible, setIsListVisible] = useState(true);
    const [menuPos, setMenuPos] = useState(null);
    const handleFieldChange = (field, value) => {
        setFormData((previousData) => ({
            ...previousData,
            [field]: value,
        }));
    };
    const [listView, setListView] = useState(true);
    const [isPageLoaded, setPageLoaded] = useState(document.readyState === 'complete');
    // generateVouherId();

    const handleRowChange = (rowId, field, value) => {
        setFormData((previousData) => ({
            ...previousData,
            rows: previousData.rows.map((row) =>
                row.id === rowId ? { ...row, [field]: value } : row
            ),
        }));
    };
    const handleAddRow = () => {
        setFormData((previousData) => ({
            ...previousData,
            rows: [...previousData.rows, createEmptyRow()],
        }));
    };
    const handleRemoveRow = (rowId) => {

        setFormData((previousData) => ({
            ...previousData,
            rows: previousData.rows.filter((row) => row.id !== rowId),
        }));
    };
    const handleClearRows = () => {
        setIsEditing(false);
        setListView(true);
        setIsListVisible(true);
        setFormData((previousData) => ({
            ...previousData,
            rows: previousData.rows.map((row) => ({
                ...row,
                itemDetail: "",
                qty: "",
                uom: "",
                rate: "",
            })),
        }));
    };
    const handleSave = async (event) => {
        setListView(true);
        setIsListVisible(true);
        event.preventDefault();
        const { date, location, rows } = formData;

        if (!location) {
            toast.warning("Select a and room.", {
                theme: "dark"
            });
            return;
        }

        const postData = {
            userId: formData.userId,
            documentDate: date,
            voucherNo: formData.voucherNo,
            narration: formData.narration,
            roomNumber: location,
            rows: rows
                .filter((row) =>
                    row.itemDetail || row.uom || row.qty !== "" || row.rate !== ""
                )
                .map((row, index) => ({
                    lineNo: index + 1,
                    itemDetail: row.itemDetail,
                    qty: Number(row.qty) || 0,
                    uom: row.uom,
                    rate: Number(row.rate) || 0,
                })),
        };
        // console.log("Form data ready to POST:", postData);

        if (postData == formData) {
            toast.warning("fields are required", {
                theme: "dark"
            });
        }
        const response = await fetch("https://localhost:44336/api/SalesReportManagement", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(postData),
        });
        const responseData = response.status === 204 ? null : await response.json();
        if (!response.ok) {
            console.error(" failed:", responseData);
            window.alert(`Save failed (${response.status}): ${responseData?.title || response.statusText}`);
            return;
        }
        toast.success("Entry Saved", {
            theme: "dark"
        });
        console.log("Response from API:", responseData);

        if (responseData?.rows?.length) {
            const existingList = JSON.parse(localStorage.getItem("listArray")) || [];
            localStorage.setItem("listArray", JSON.stringify([...existingList, responseData]));
        }

        setFormData((previousData) => ({
            ...previousData,
            voucherNo: crypto.randomUUID(),
            date: new Date().toISOString().split("T")[0],
            location: '',
            orderType: '',
            narration: '',
            rows: Array.from({ length: 5 }, createEmptyRow),
        }));

    };

    const savedInfo = JSON.parse(localStorage.getItem("isLoggedIn"));
    console.log("203 | saved info 1");
    console.log(savedInfo);
    const dataArray = savedInfo?.userinfo?.data || [];
    const finishedInfo = dataArray.slice(0, -1).filter(item => item.rows?.length >= 1);
    const listInfo = JSON.parse(localStorage.getItem("listArray")) || [];
    console.log("208 | dataa Array ")
    console.log(dataArray);

    console.log("listInfo");
    console.log(listInfo);

    const [editId, setEditId] = useState(null);
    const [refresh, setRefresh] = useState(0);
    function handleEditClick(ele) {
        console.log("handle Click Edit")
        setIsEditing(true);
        console.log("isEditing ? " + isEditing);
        setEditId(ele.id);
        setFormData({
            userId: ele.userId,
            voucherNo: ele.voucherNo,
            date: typeof ele.documentDate === "string" ? ele.documentDate.slice(0, 10) : "",
            location: ele.roomNumber ?? "",
            orderType: "",
            narration: ele.narration || "",

            rows: (Array.isArray(ele.rows) ? ele.rows : []).map((r) => ({
                id: crypto.randomUUID(),
                itemDetail: r.itemDetail,
                qty: r.qty,
                uom: r.uom,
                rate: r.rate,
            }))

        });
        setIsListVisible(false);

    }



    const handleUpdate = async (event) => {
        event.preventDefault();

        const postData = {
            userId: formData.userId,
            documentDate: formData.date,
            voucherNo: formData.voucherNo,
            narration: formData.narration,
            roomNumber: formData.location,
            rows: formData.rows
                .filter((row) => row.itemDetail || row.uom || row.qty !== "" || row.rate !== "")
                .map((row, index) => ({
                    lineNo: index + 1,
                    itemDetail: row.itemDetail,
                    qty: Number(row.qty) || 0,
                    uom: row.uom,
                    rate: Number(row.rate) || 0,
                })),
        };

        const response = await fetch(`https://localhost:44336/api/SalesReportManagement/update/${editId}`, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(postData),
        });

        const updatedData = await response.json();
        const existingList = JSON.parse(localStorage.getItem("listArray")) || [];
        const newList = existingList.map((item) => (item.id === editId ? updatedData : item));
        localStorage.removeItem("listArray");
        localStorage.setItem("listArray", JSON.stringify(newList));

        setEditId(null);
        setFormData((previousData) => ({
            ...previousData,
            voucherNo: `ES-${generateVouherId()}`,
            date: new Date().toISOString().split("T")[0],
            location: '',
            orderType: '',
            narration: '',
            rows: Array.from({ length: 5 }, createEmptyRow),
        }));
        setIsListVisible(true);
        setIsEditing(false);
        toast.success("Entry Updated", { theme: "dark" });
    };

    const handleDeleteClick = async (id) => {
        console.log("Deleting......");
    };

    function handleCancelEdit() {
        console.log("Handle Cancel Edit");
        setIsEditing(false);
        setFormData((previousData) => ({
            ...previousData,
            voucherNo: `ES-${generateVouherId()}`,
            date: new Date().toISOString().split("T")[0],
            location: '',
            orderType: '',
            narration: '',
            rows: Array.from({ length: 5 }, createEmptyRow),
        }));
        setIsListVisible(true);
    }


    return (

        (isPageLoaded &&
            <div className="home">



                <Header isListVisible={isListVisible}
                    setIsListVisible={setIsListVisible}
                    listView={listView}
                    setListView={setListView}
                    setIsEditing={setIsEditing}
                    isEditing={isEditing}
                    addProductVisible={addProductVisible}
                    setAddProductVisible={setAddProductVisible}
                />



                <div className="home-main-container">

                    {/* <ContextMenu position={menuPos} setIsEditing={setIsEditing} isEditing={isEditing} /> */}

                    <div className={isListVisible ? "home-list-container" : "display-none"}>
                        {/* // show a list of all the data saved by the particular user */}
                        {addProductVisible ? <AddProducts /> : <table>
                            <thead> 
                                <tr> 
                                    <th> S.no </th>
                                    <th> Number of Items </th>
                                    <th> Creation Date </th>
                                    <th> Voucher Number </th>
                                    <th> Room Number </th>
                                    <th> Total Amount </th>
                                    <th> Narration </th>
                                    <th> Options </th>
                                </tr>
                            </thead> 
                            <tbody>
                                {
                                    listInfo.map((ele, index) => {
                                        const narration = ele.narration ?? "";
                                        const rows = Array.isArray(ele.rows) ? ele.rows : [];
                                        return (
                                            <tr key={index}>
                                                <td>

                                                    {index + 1}
                                                </td>
                                                <td>
                                                    {rows.length} </td>
                                                <td> {typeof ele.documentDate === "string" ? ele.documentDate.slice(0, 10) : "N/A"} </td>
                                                <td> {ele.voucherNo} </td>
                                                <td> {typeof ele.roomNumber === "string" ? ele.roomNumber.slice(4) : "N/A"} </td>
                                                <td> {ele.grandTotal} </td>
                                                <td> {narration.length > 20 ? narration.slice(0, 21) + "..." : narration === "" ? "N/A" : narration} </td>
                                                <td className='optionColumn-table'>
                                                    <div>
                                                    <button onClick={() => handleEditClick(ele)}> <FaEdit /> </button>
                                                    <button onClick={() => handleDeleteClick(ele.id)}> <MdDeleteForever /> </button>
                                                    </div>
                                                </td>

                                            </tr>
                                        );
                                    })
                                }
                            </tbody>
                        </table>}
                    </div>

                    <MainBody
                        className="main-body"
                        formData={formData}
                        onFieldChange={handleFieldChange}
                        isListVisible={isListVisible}
                        setIsListVisible={setIsListVisible}
                        generateVouherId={generateVouherId}
                    />
                    <RightSection
                        className="right-section"
                        rows={formData.rows}
                        onRowChange={handleRowChange}
                        onAddRow={handleAddRow}
                        onRemoveRow={handleRemoveRow}
                        onClearRows={handleClearRows}
                        onSave={editId ? handleUpdate : handleSave}
                        isListVisible={isListVisible}
                        setIsListVisible={setIsListVisible}
                        setIsEditing={setIsEditing}
                        setListView={setListView}
                    />
                    {/* <div className={isEditing ? "cancel-div" : "display-none"}> <button onClick={handleCancelEdit} className='Cancel-editing-button'> Cancel Editing </button></div> */}

                </div>

                {/* <Footer /> */}
            </div>
        )
    )
}

export default Home