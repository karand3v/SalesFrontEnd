import { useEffect, useRef, useState } from "react";
import "./AddProducts.css";
import { toast } from "react-toastify";
// import Header from "./Header.jsx";

const INITIAL_FORM_STATE = {
    productName: "",
    productCategory: "electronics-Tech",
    productDescription: "",
    productPrice: "",
    productImage: "",
};

const AddProducts = () => {

    const [isOpen, setIsOpen] = useState(false);
    const [savedProducts, setSavedProducts] = useState(() => {
        const local = localStorage.getItem("savedProducts");
        return local ? JSON.parse(local) : [];
    });

    const [productPostForm, setProductPostForm] = useState(INITIAL_FORM_STATE);
    const fileInputRef = useRef(null);

    function handleFieldChange(e) {
        const { name, value, files } = e.target;

        if (name === "productImage") {
            const file = files?.[0];
            if (!file) {
                toast.warning("Cannot read file", { theme: "dark" });
                return;
            }

            const reader = new FileReader();
            reader.onloadend = () => {
                setProductPostForm((prev) => ({
                    ...prev,
                    productImage: reader.result,
                }));
            };
            reader.readAsDataURL(file);
            return;
        }

        setProductPostForm((prev) => ({
            ...prev,
            [name]: value,
        }));
    }

    useEffect(() => {
        async function loadProducts() {
            try {
                const response = await fetch(
                    "https://localhost:44336/api/SalesReportManagement/products"
                );
                if (!response.ok) {
                    throw new Error(`HTTP error! Status: ${response.status}`);
                }
                const productsData = await response.json();
                setSavedProducts(productsData);
            } catch (error) {
                console.error("Error loading products:", error.message);
                toast.error("Something Went Wrong", { theme: "dark" });
            }
        }
        loadProducts();
    }, []);

    const handleAddProduct = async (e) => {
        e.preventDefault();
        if (!productPostForm.productName.trim()) {
            toast.warning("Product name is required", { theme: "dark" });
            return;
        }

        const productPayload = {
            productName: productPostForm.productName.trim(),
            productCategory: productPostForm.productCategory.trim(),
            productDescription: productPostForm.productDescription.trim(),
            productImage: productPostForm.productImage,
            productPrice:
                productPostForm.productPrice === ""
                    ? null
                    : Number(productPostForm.productPrice),
        };

        try {
            const response = await fetch(
                "https://localhost:44336/api/SalesReportManagement/product",
                {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify(productPayload),
                }
            );

            if (response.ok) {
                setSavedProducts((previous) => [...previous, productPayload]);
                toast.success("New product added successfully", { theme: "dark" });
                setProductPostForm(INITIAL_FORM_STATE);
                if (fileInputRef.current) {
                    fileInputRef.current.value = "";
                }
            } else {
                const errorText = await response.text();
                console.error(`Error adding product (${response.status}):`, errorText);
                toast.error("Something went wrong", { theme: "dark" });
            }
        } catch (error) {
            console.error("Error adding product:", error.message);
            toast.error("Unable to add product", { theme: "dark" });
        }
    };

    useEffect(() => {
        localStorage.setItem("savedProducts", JSON.stringify(savedProducts));
    }, [savedProducts]);

    const [isFormVisible, setIsFormVisible] = useState(false);


    function addProductHandler() {
        setIsFormVisible((prev) => {
            const nextState = !prev;
            console.log("New state will be:", nextState);
            return nextState;
        });
    }

    return (
        <div className="add-product-main-container">
            {/* <Header /> */}
            <button className="add-product-button" onClick={addProductHandler}> { isFormVisible ?"QUIT" : "Add Product"} </button>
            {!isFormVisible ? <div className="all-products-table">
                <table className="all-Listing-Table">
                    <thead>
                        <tr>
                            <th>S.no</th>
                            <th>Product name</th>
                            <th>Product Category</th>
                            <th>Product Description</th>
                            <th>Product Image</th>
                            <th>Product Price</th>
                        </tr>
                    </thead>
                    <tbody>
                        {savedProducts.map((product, index) => (
                            <tr key={product.productID || index}>
                                <td>{index + 1}</td>
                                <td>{product.productName}</td>
                                <td>{product.productCategory}</td>
                                <td>{product.productDescription}</td>
                                <td onClick={() => setIsOpen(true)}>
                                    {product.productImage ? (
                                        <img
                                            src={product.productImage}
                                            alt={product.productName}
                                            style={{ width: "50px", height: "50px", objectFit: "cover" }}
                                        />
                                    ) : (
                                        "No image"
                                    )}
                                </td>
                                <td>{product.productPrice}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
                :
                <div className="below-div">
                    <form className="AddProductForm" onSubmit={handleAddProduct}>
                        <label htmlFor="productNameId">Product Name:</label>
                        <input

                            type="text"
                            placeholder="Product Name"
                            value={productPostForm.productName}
                            name="productName"
                            onChange={handleFieldChange}
                            id="productNameId"
                        />

                        <label htmlFor="select-category">Select Category:</label>
                        <select
                            id="select-category"
                            className="select-category-class"
                            name="productCategory"
                            onChange={handleFieldChange}
                            value={productPostForm.productCategory}
                        >
                            <option value="electronics-Tech">Electronics & Tech</option>
                            <option value="Apparel-Accessories">Apparel & Accessories</option>
                            <option value="Home-Living">Home & Living</option>
                            <option value="Beauty-Personal-Care">Beauty & Personal Care</option>
                            <option value="Food-Grocery">Food & Grocery</option>
                            <option value="Software-Digital">Software & Digital</option>
                        </select>

                        <label htmlFor="productDescriptionId">Product Description:</label>
                        <input
                            type="text"
                            name="productDescription"
                            placeholder="Product Description"
                            value={productPostForm.productDescription}
                            onChange={handleFieldChange}
                            id="productDescriptionId"
                        />

                        <label htmlFor="prodImage">Product Image:</label>
                        <input
                            type="file"
                            name="productImage"
                            id="prodImage"
                            ref={fileInputRef}
                            accept="image/*"
                            onChange={handleFieldChange}
                        />

                        <label htmlFor="productPriceId">Product Price:</label>
                        <input
                            type="number"
                            name="productPrice"
                            id="productPriceId"
                            value={productPostForm.productPrice}
                            placeholder="Product Price"
                            onChange={handleFieldChange}
                        />

                        <button type="submit">Add Product</button>
                    </form>
                </div>}
        </div>
    );
};

export default AddProducts;
