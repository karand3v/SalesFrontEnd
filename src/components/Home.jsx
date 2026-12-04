import React from 'react';
import "./Home.css";
import Header from "./Header.jsx";
import RightSection from './RightSection.jsx';
import MainBody from "./MainBody.jsx";
import Footer from './Footer.jsx';

const createEmptyRow = () => ({
    id: crypto.randomUUID(),
    itemDetail: "",
    qty: "",
    uom: "",
    rate: "",
});

const Home = () => {
    const [formData, setFormData] = React.useState(() => ({
        userId: '',
        voucherNo: '',
        date: '',
        location: '',
        orderType: '',
        narration: '',
        rows: Array.from({ length: 5 }, createEmptyRow),
    })); 

    const handleFieldChange = (field, value) => {
        setFormData((previousData) => ({
            ...previousData,
            [field]: value,
        }));
    };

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
        event.preventDefault();


        const { date, location, rows } = formData;
        if (!date || !location) {
            window.alert("Select a document date and room.");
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
        console.log("Form data ready to POST:", postData);

        const response = await fetch("https://localhost:44336/api/SalesReportManagement" , {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(postData),
        });

        const responseData = response.status === 204 ? null : await response.json();
        if (!response.ok) {
            console.error("API request failed:", responseData);
            window.alert(`Save failed (${response.status}): ${responseData?.title || response.statusText}`);
            return;
        }

        console.log("Response from API:", responseData);

    };

    return (
        <div className="home">
            <Header />
            <div className="home-main-container">
                <MainBody
                    formData={formData}
                    onFieldChange={handleFieldChange}
                />    
                <RightSection
                    rows={formData.rows}
                    onRowChange={handleRowChange}
                    onAddRow={handleAddRow}
                    onRemoveRow={handleRemoveRow}
                    onClearRows={handleClearRows}
                    onSave={handleSave}
                />
            </div>
            <Footer />
        </div>
    )
}

export default Home