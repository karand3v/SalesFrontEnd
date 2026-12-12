import { useEffect, useState } from 'react'
import "./AddProducts.css";
import { toast } from "react-toastify";
import Header from "./Header.jsx";
const AddProducts = () => {
    // const [newProductName, setNewProductName] = useState('');
    const [savedProducts, setSavedProducts] = useState(() => {
        const local = localStorage.getItem("savedProducts");
        return local ? JSON.parse(local) : [];  
    });

    /*
    
      {
    "productID": 1,
    "productName": "Compact Printer Air Advanced Digital",
    "productCategory": "Books & Stationery",
    "productDescription": "Situation organization these memory much off.",
    "productPrice": 265,
    "productImage": "image"
  }
  
  
  */
    const [productPostForm, setProductPostForm] = useState({
        productName: "",
        productCategory: "",
        productDescription: "",
        productPrice: "",
        productImage: ""
    });
    function handleFieldChange(e) {
        const { name, value } = e.target;
        setProductPostForm((previ) => ({
            ...previ,
            [name]: value
        }));

    }
    // console.log(savedProducts.length + 1); this is my id
    useEffect(() => {
        async function loadProducts() {
            try {
                const response = await fetch('https://localhost:44336/api/SalesReportManagement/products');
                if (!response.ok) {
                    console.log(`error : ) : (${response.status})`);
                }
                const productsData = await response.json();
                setSavedProducts(productsData);
            } catch (error) {
                console.log("Error : O " + error.message);
                toast.error("Something Went Wrong", { theme: "dark" });
            }
        }

        loadProducts();
    }, []);

    const handleAddProduct = async (e) => {
        e.preventDefault();
        const productNamee = productPostForm.productName;
        if (!productNamee) return;
        const productPayload = {
            productName: productPostForm.productName.trim(),
            productCategory: productPostForm.productCategory.trim(),
            productDescription: productPostForm.productDescription.trim(),
            productImage: productPostForm.productImage.trim(),
            productPrice: productPostForm.productPrice === ""
                ? null
                : Number(productPostForm.productPrice)
        };
        try {
            const response = await fetch(`https://localhost:44336/api/SalesReportManagement/product`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(productPayload)
            })
            if (response.ok) {
                setSavedProducts((previous) => [
                    ...previous,
                    productPayload
                ]);
                toast.success("New product added successfully", { theme: "dark" });
                setProductPostForm({
                    productName: "",
                    productCategory: "",
                    productDescription: "",
                    productPrice: "",
                    productImage: ""
                })
            } else {
                const errorText = await response.text();
                console.log(`Error adding product (${response.status}):`, errorText);
                toast.error("Something went wrong", { theme: "dark" });
            }
        } catch (error) {
            console.log("Error adding product:", error.message);
            toast.error("Unable to add product", { theme: "dark" });
        }
    };

    useEffect(() => {
        localStorage.setItem("savedProducts", JSON.stringify(savedProducts));
    }, [savedProducts]);

    return (
        <div className="add-product-main-container">
            {/* <Header/> */}
            <div className="all-products-table">
                <table className='all-Listing-Table'>
                    <thead>
                        <tr>
                            <th> S.no </th>
                            <th> Product name </th>
                            <th> Product Category </th>
                            <th> Product Description </th>
                            <th> Product Image </th>
                            <th> Product Price </th>
                        </tr>
                    </thead>
                    <tbody>

                        {/*     "productID": 3,
    "productName": "Portable Mouse Monitor Phone",
    "productCategory": "Kids Clothing",
    "productDescription": "Feeling back religious however author room scientist.",
    "productPrice": 209,
    "productImage": "image" */}
                        {
                            savedProducts.map((product, index) => {
                                return (
                                    <tr key={index}>
                                        <td> {index + 1}</td>
                                        <td> {product.productName} </td>
                                        <td> {product.productCategory} </td>
                                        <td> {product.productDescription} </td>
                                        <td> {product.productImage} </td>
                                        <td> {product.productPrice} </td>
                                    </tr>
                                )
                            })
                        }
                    </tbody>

                </table>
            </div>
            <div className="below-div">
                <form className="AddProductForm" action="" onSubmit={handleAddProduct}>
                    <label htmlFor="productNameId">Product Name : </label>
                    <input
                        type="text"
                        placeholder="productName"
                        value={productPostForm.productName}
                        name='productName'
                        onChange={(e) => handleFieldChange(e)}
                        id='productNameId'
                    />
                    <label htmlFor="productCategoryId"> Product Category : </label>
                    <input
                        type="text"
                        name='productCategory'
                        placeholder='productCategory'
                        id='productCategoryId'
                        value={productPostForm.productCategory}
                        onChange={(e) => handleFieldChange(e)}
                    />
                    <label htmlFor="productDescriptionId"> Product Description : </label>
                    <input
                        type="text"
                        name="productDescription"
                        placeholder="Product Description"
                        value={productPostForm.productDescription}
                        onChange={(e) => handleFieldChange(e)}
                        id="productDescriptionId"
                    />
                    <label htmlFor="prodImage"> Product Image : </label>
                    <input type="text"
                        name="productImage"
                        value={productPostForm.productImage}
                        id="prodImage"
                        onChange={(e) => handleFieldChange(e)}
                    // accept="image/*"
                    />
                    <label htmlFor="productPriceId"> Product Price : </label>
                    <input type="number"
                        name="productPrice"
                        id="productPriceId"
                        value={productPostForm.productPrice}
                        placeholder='Product Price'
                        onChange={(e) => handleFieldChange(e)}
                    />
                    <button type="submit">Add Product</button>
                </form>
            </div>
        </div>
    )
}

export default AddProducts