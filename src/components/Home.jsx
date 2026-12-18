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




const createEmptyRow = () => ({
    id: crypto.randomUUID(),
    productID: null,
    itemDetail: "",
    qty: "",
    uom: "",
    rate: "",
});

const toIsoDocumentDate = (date) => {
    if (!date) return null;

    if (/^\d{4}-\d{2}-\d{2}$/.test(date)) {
        return `${date}T00:00:00Z`;
    }

    const ddMmYyyy = /^(\d{1,2})\/(\d{1,2})\/(\d{4})$/.exec(date);
    if (ddMmYyyy) {
        const [, day, month, year] = ddMmYyyy;
        return `${year}-${month.padStart(2, "0")}-${day.padStart(2, "0")}T00:00:00Z`;
    }

    const parsedDate = new Date(date);
    return Number.isNaN(parsedDate.getTime()) ? null : parsedDate.toISOString();
};

const getApiErrorMessage = (responseData, fallback) => {
    if (responseData?.message) return responseData.message;
    if (responseData?.errors) {
        return Object.values(responseData.errors).flat().join(" ");
    }
    return responseData?.title || fallback;
};

const toDisplayDate = (date) => {
    if (typeof date !== "string" || !date) return "";

    const isoDate = /^(\d{4})-(\d{2})-(\d{2})/.exec(date);
    if (isoDate) {
        const [, year, month, day] = isoDate;
        return `${day}/${month}/${year}`;
    }

    return date;
};

const getOrderTimestamp = (order) => {
    const timestamp = order?.createdAt || order?.documentDate;
    const parsed = typeof timestamp === "string" ? Date.parse(timestamp) : NaN;
    return Number.isNaN(parsed) ? 0 : parsed;
};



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
        const savedRecord = JSON.parse(localStorage.getItem("isLoggedIn") || "null");
        const loginData = savedRecord?.userinfo?.data;
        const listedData = JSON.parse(localStorage.getItem("listArray") || "[]");
        const loginRecords = Array.isArray(loginData) ? loginData : [];
        const listedRecords = Array.isArray(listedData) ? listedData : [];
        const highestVoucherNumber = [...loginRecords, ...listedRecords].reduce((highest, record) => {
            const match = /^ES-(\d+)$/i.exec(record?.voucherNo || "");
            return match ? Math.max(highest, Number(match[1])) : highest;
        }, 0);

        return String(highestVoucherNumber + 1).padStart(3, "0");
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
        const newDate = new Date().toLocaleDateString("en-GB");
        return {
            userId: sher,
            voucherNo: `ES-${generateVouherId()}`,
            // date: new Date().toISOString().split("T")[0],
            date : newDate.toString(),
            location: '',
            orderType: '',
            narration: '',
            rows: Array.from({ length: 6 }, createEmptyRow),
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
        const todayDateTemp = new Date().toISOString();
        // console.log(todayDateTemp);
        setFormData((previousData) => ({
            ...previousData,
            voucherNo: `ES-${generateVouherId()}`,
            // date: new Date().toISOString().split("T")[0],
            date: new Date(todayDateTemp).toLocaleDateString("en-GB"),
            location: '',   
            orderType: '',
            narration: '',
            rows: Array.from({ length: 5 }, createEmptyRow),
        }));
        setIsEditing(false);
        setListView(true);
        setIsListVisible(true);
    };
    const handleSave = async (event) => {
        // setListView(true);
        // setIsListVisible(true);
        event.preventDefault();
        const { date, location, rows } = formData;

        if (!location) {
            toast.warning("Select a room.", {
                theme: "dark"
            });
            return;
        }

        const documentDate = toIsoDocumentDate(date);
        if (!documentDate) {
            toast.warning("Select a valid date.", {
                theme: "dark"
            });
            return;
        }

        const salesRows = rows.filter((row) =>
            row.itemDetail || row.uom || row.qty !== "" || row.rate !== ""
        );
        console.log( salesRows );

        const RightAllValid = salesRows.some( p => p.itemDetail !== "" && p.qty !== ""  && p.rate !== "" && p.uom !=="");
        if( !RightAllValid ){
            toast.warning("Order Details are required" , { theme : "dark"});
            return;
        }

        if (salesRows.some((row) => !row.productID)) {
            toast.warning("Select a product from the catalog for every sales row.", {
                theme: "dark"
            });
            return;
        }

        

        const postData = {
            userId: formData.userId,
            documentDate,
            voucherNo: formData.voucherNo,
            narration: formData.narration,
            roomNumber: location,
            rows: salesRows.map((row, index) => ({
                    lineNo: index + 1,
                    productID: row.productID,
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
            window.alert(`Save failed (${response.status}): ${getApiErrorMessage(responseData, response.statusText)}`);
            return;
        }
        toast.success("Entry Saved", {
            theme: "dark"
        });
        console.log("Response from API:", responseData);

        if (responseData) {
            const existingList = JSON.parse(localStorage.getItem("listArray")) || [];
            localStorage.setItem("listArray", JSON.stringify([responseData, ...existingList]));
        }
        const todayDateTemp = new Date().toISOString();
        console.log(todayDateTemp);
        setFormData((previousData) => ({
            ...previousData,
            voucherNo: `ES-${generateVouherId()}`,
            // date: new Date().toISOString().split("T")[0],
            date: new Date(todayDateTemp).toLocaleDateString("en-GB"),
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
    const listInfo = (
        JSON.parse(localStorage.getItem("listArray")) || []
    ).slice().sort((first, second) => getOrderTimestamp(second) - getOrderTimestamp(first));
    console.log("208 | dataa Array ")
    console.log(dataArray);

    console.log("listInfo");
    console.log(listInfo);

    const [editId, setEditId] = useState(null);
    const [, setRefresh] = useState(0);
    function handleEditClick(ele) {
        console.log("handle Click Edit")
        setIsEditing(true);
        console.log("isEditing ? " + isEditing);
        setEditId(ele.id);
        setFormData({
            userId: ele.userId,
            voucherNo: ele.voucherNo,
            date: toDisplayDate(ele.documentDate),
            location: ele.roomNumber ?? "",
            orderType: "",
            narration: ele.narration || "",

            rows: (Array.isArray(ele.rows) ? ele.rows : []).map((r) => ({
                id: crypto.randomUUID(),
                productID: r.productID ?? null,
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

        const documentDate = toIsoDocumentDate(formData.date);
        if (!documentDate) {
            toast.warning("Select a valid date.", {
                theme: "dark"
            });
            return;
        }

        const salesRows = formData.rows.filter((row) =>
            row.itemDetail || row.uom || row.qty !== "" || row.rate !== ""
        );
        if (salesRows.some((row) => !row.productID)) {
            toast.warning("Select a product from the catalog for every sales row.", {
                theme: "dark"
            });
            return;
        }

        const postData = {
            userId: formData.userId,
            documentDate,
            voucherNo: formData.voucherNo,
            narration: formData.narration,
            roomNumber: formData.location,
            rows: salesRows.map((row, index) => ({
                    lineNo: index + 1,
                    productID: row.productID,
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
        if (!response.ok) {
            toast.error(getApiErrorMessage(updatedData, `Could not update record (${response.status}).`), {
                theme: "dark"
            });
            return;
        }

        const existingList = JSON.parse(localStorage.getItem("listArray")) || [];
        const newList = existingList.map((item) => (item.id === editId ? updatedData : item));
        localStorage.removeItem("listArray");
        localStorage.setItem("listArray", JSON.stringify(newList));

        setEditId(null);
        setFormData((previousData) => ({
            ...previousData,
            voucherNo: `ES-${generateVouherId()}`,
            date: new Date().toLocaleDateString("en-GB"),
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

        const confirmation = window.confirm("Delete this entry ?");
        if( !confirmation ){
            toast.warning("Transaction Cancelled " , { theme : "dark"});
            return;
        }
        try {
            const response = await fetch(
                `https://localhost:44336/api/SalesReportManagement/delete/${id}`,
                { method: "DELETE" }
            );

            if (!response.ok) {
                toast.error(
                    response.status === 404
                        ? "Record not found."
                        : `Could not delete record (${response.status}).`,
                    { theme: "dark" }
                );
                return;
            }

            const existingList = JSON.parse(localStorage.getItem("listArray") || "[]");
            localStorage.setItem(
                "listArray",
                JSON.stringify(existingList.filter((item) => item.id !== id))
            );
            setRefresh((previousRefresh) => previousRefresh + 1);
            toast.success("Record deleted.", { theme: "dark" });
        } catch (error) {
            console.error("Failed to delete sales record:", error);
            toast.error("Could not delete record. Please try again.", { theme: "dark" });
        }
    };

    function handleCancelEdit() {
        console.log("Handle Cancel Edit");
        setIsEditing(false);
        setFormData((previousData) => ({
            ...previousData,
            voucherNo: `ES-${generateVouherId()}`,
            date: new Date().toLocaleDateString("en-GB"),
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
                        {addProductVisible ? <AddProducts /> : <table className="productCategory-Table">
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
                                                    <button  onClick={() => handleEditClick(ele)}> <FaEdit /> </button>
                                                    <button  onClick={() => handleDeleteClick(ele.id)}> <MdDeleteForever /> </button>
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