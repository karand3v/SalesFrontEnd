import { IoSaveOutline } from "react-icons/io5";
import { useState, useEffect, useMemo } from "react";
import "./RightSection.css";
import DataListInput from "./Form/DataListInput";
import InputText from "./Form/InputText";
import Select from "react-select";
import UnitOfMeasurement from "../../UnitOfMeasurement.json";
import { FaTrash } from "react-icons/fa";




const RightSection = ({
    rows,
    onRowChange,
    onAddRow,
    onRemoveRow,
    onClearRows,
    onSave,
    isListVisible,
}) => {




    const [productsData, setProductsData] = useState([]);

    useEffect(() => {
        async function featchProductsData() {
            try {
                const response = await fetch('https://localhost:44336/api/SalesReportManagement/products');
                const data = await response.json();
                setProductsData(data);
                // console.log(data);
            } catch (err) {
                console.error("error while fetching products data : ", err.message);
            }
        }

        featchProductsData();
    }, []);

    
    const productOptions = useMemo(
        () => productsData.map((product) => ({
            value: product.productID,
            label: product.productName,
        })),
        [productsData]
    );

    if (productsData.length === 0) {
        return <div>Loading products data...</div>;
    }

    // console.log(transoformedData);

    const grandTotal = rows.reduce((sum, row) => {
        const qty = Number(row.qty) || 0;
        const rate = Number(row.rate) || 0;
        return sum + qty * rate;
    }, 0);

    return (
        <div className={isListVisible ? "display-none" : "right-section-container-div"}>
            <form className="sherTable" onSubmit={onSave}>
                <table className="cashTable">
                    <thead>
                        <tr>
                            <th>S.NO.</th>
                            <th>Item Name</th>
                            <th className="col-small">Qty</th>
                            <th>UOM</th>
                            <th className="col-small">Rate</th>
                            <th>Amount</th>
                            <th>Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {
                            rows.map((row, index) => {
                                const rowAmount = (Number(row.qty) || 0) * (Number(row.rate) || 0);

                                return (
                                    <tr key={row.id}>
                                        <td>{index + 1}.</td>
                                        <td>
                                            <Select
                                                className="Select-Class"
                                                classNamePrefix="select"
                                                isClearable
                                                options={productOptions}
                                                value={
                                                    productOptions.find((option) => option.value === row.productID) ??
                                                    (row.itemDetail ? { value: null, label: row.itemDetail } : null)
                                                }
                                                onChange={(option) => {
                                                    onRowChange(row.id, "productID", option?.value ?? null);
                                                    onRowChange(row.id, "itemDetail", option?.label ?? "");
                                                }}
                                                placeholder="Select product"
                                            />
                                        </td>
                                        <td className="col-small">
                                            <InputText
                                                placeholder="Qty"
                                                value={row.qty}
                                                type="number"
                                                min="0"
                                                step="any"
                                                onChange={(value) => onRowChange(row.id, "qty", value)}
                                            />
                                        </td>
                                        <td>
                                            <DataListInput
                                                options={UnitOfMeasurement.UOM}
                                                value={row.uom}
                                                onChange={(value) => onRowChange(row.id, "uom", value)}
                                            />
                                        </td>
                                        <td className="col-small">
                                            <InputText
                                                placeholder="Rate"
                                                value={row.rate}
                                                type="number"
                                                min="0"
                                                step="any"
                                                onChange={(value) => onRowChange(row.id, "rate", value)}
                                            />
                                        </td>
                                        <td>{rowAmount.toFixed(2)}</td>
                                        <td>
                                            <button
                                                className="right-section-remove-btn"
                                                type="button"
                                                onClick={() => onRemoveRow(row.id)}
                                                aria-label={`Remove row ${index + 1}`}
                                            >
                                                <FaTrash />
                                            </button>
                                        </td>
                                    </tr>
                                );
                            })}
                    </tbody>
                    <tfoot>
                        <tr>
                            <td colSpan={5} style={{ textAlign: "right", fontWeight: "bold" }}>
                                Grand Total:
                            </td>
                            <td colSpan={2} style={{ fontWeight: "bold", textAlign: "start" }}>{grandTotal.toFixed(2)}</td>
                        </tr>   
                        <tr>
                            <td colSpan={2} className="Save-button-row" >
                                <button type="submit" className="submitButton" aria-label="Prepare form data">
                                    <IoSaveOutline />
                                </button>
                            </td>
                            <td colSpan={2}>
                                <button className="add-row-button" type="button" onClick={onAddRow}>Add row</button>
                            </td>
                            <td colSpan={3}>
                                <button type="button" className="ClearButton" onClick={onClearRows}>
                                    Quit
                                </button>
                            </td>
                        </tr>
                    </tfoot>
                </table>
            </form>
        </div>
    );
};

export default RightSection;
