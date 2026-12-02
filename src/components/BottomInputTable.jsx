import { TbRadar } from "react-icons/tb";
import "./RightSection.css";
import DataListInput from "./Form/DataListInput";
import InputText from "./Form/InputText";


const BottomInputTable = () => {
    let rowNumber = 1;
    return (
        <div>
            <form action="">



                <table>
                    <thead>
                        <tr>
                            <th> S.NO.</th>
                            <th>Item Detail</th>
                            <th>Qty</th>
                            <th>UOM</th>
                            <th>Alt. Qty</th>
                            <th>Alt. UOM</th>
                            <th>Rate</th>
                            <th>Amount</th>
                        </tr>
                    </thead>
                    <tbody>
                        {
                            Array.from({ length: rowNumber }).map((_, index) => (
                                <tr key={index}>
                                    <td> {index + 1}.</td>
                                    <td><DataListInput onChange={() => {
                                        console.log("Click Ho gaya bhai ");
                                    }} /></td>
                                    <td><InputText /></td>
                                    <td><DataListInput /></td>
                                    <td><InputText /></td>
                                    <td><DataListInput /></td>
                                    <td><InputText /></td>
                                    <td>0.00</td>
                                </tr>
                            ))
                        }
                    </tbody>
                </table>
            </form>
        </div>
    )
}

export default BottomInputTable