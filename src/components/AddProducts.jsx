import React from 'react'
import { useState } from 'react'
const AddProducts = () => {
    const [newProductName, setNewProductName] = useState('');

     const handleAddProduct =  async(e) => {
        e.preventDefault();
        try{
            const response = await fetch('' , {
                method : POST , 
                setContentType : 'application/json' ,
                body : JSON.stringify({ productName : newProductName })
            })
        }catch(error){
            console.log("Error adding product:", error.message);
        }


        console.log(newProductName);
        setNewProductName('');
    };

    return (
        <div>
            <form action="" onSubmit={handleAddProduct}>
                <input 
                type="text" 
                placeholder="Product Name"
                value = {newProductName}
                onChange={(e) => setNewProductName(e.target.value)}
                />
                <button type="submit">Add Product</button>
            </form>
        </div>
    )
}

export default AddProducts