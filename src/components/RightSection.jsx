import { IoSaveOutline } from "react-icons/io5";

import "./RightSection.css";
import DataListInput from "./Form/DataListInput";
import InputText from "./Form/InputText";
import productData from "../../productsData.json";
import UnitOfMeasurement from "../../UnitOfMeasurement.json";

const RightSection = ({
    rows,
    onRowChange,
    onAddRow,
    onRemoveRow,
    onClearRows,
    onSave,
}) => {
    const grandTotal = rows.reduce((sum, row) => {
        const qty = Number(row.qty) || 0;
        const rate = Number(row.rate) || 0;
        return sum + qty * rate;
    }, 0);

    return (
        <div>
            <form onSubmit={onSave}>
                <table className="cashTable">
                    <thead>
                        <tr>
                            <th>S.NO.</th>
                            <th>Item Detail</th>
                            <th>Qty</th>
                            <th>UOM</th>
                            <th>Rate</th>
                            <th>Amount</th>
                            <th>Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {rows.map((row, index) => {
                            const rowAmount = (Number(row.qty) || 0) * (Number(row.rate) || 0);

                            return (
                                <tr key={row.id}>
                                    <td>{index + 1}.</td>
                                    <td>
                                        <DataListInput
                                            options={productData.products}
                                            value={row.itemDetail}
                                            onChange={(value) => onRowChange(row.id, "itemDetail", value)}
                                        />
                                    </td>
                                    <td>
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
                                    <td>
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
                                            type="button"
                                            onClick={() => onRemoveRow(row.id)}
                                            aria-label={`Remove row ${index + 1}`}
                                        >
                                            Remove
                                        </button>
                                    </td>
                                </tr>
                            );
                        })}
                    </tbody>
                    <tfoot>
                        <tr>
                            <td colSpan={6} style={{ textAlign: "right", fontWeight: "bold" }}>
                                Grand Total:
                            </td>
                            <td style={{ fontWeight: "bold" }}>{grandTotal.toFixed(2)}</td>
                        </tr>
                        <tr>
                            <td colSpan={2}>
                                <button type="button" className="ClearButton" onClick={onClearRows}>
                                    Clear
                                </button>
                            </td>
                            <td colSpan={2}>
                                <button type="button" onClick={onAddRow}>Add row</button>
                            </td>
                            <td colSpan={3}>
                                <button type="submit" className="submitButton" aria-label="Prepare form data">
                                    <IoSaveOutline />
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
