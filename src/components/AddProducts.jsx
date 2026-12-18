import { useEffect, useRef, useState } from "react";
import "./AddProducts.css";
import { toast } from "react-toastify";
import { BiEditAlt } from "react-icons/bi";
import { CiTrash } from "react-icons/ci";
// import Header from "./Header.jsx";

const INITIAL_FORM_STATE = {
    productName: "",
    productCategory: "electronics-Tech",
    productDescription: "",
    productPrice: "",
    productImage: "",
};







const AddProducts = () => {



    console.log();
    const [isFormVisible, setIsFormVisible] = useState(false);
    const [, setIsOpen] = useState(false);
    const [savedProducts, setSavedProducts] = useState(() => {
        const local = localStorage.getItem("savedProducts");
        return local ? JSON.parse(local) : [];
    });
    console.log(JSON.parse(localStorage.getItem("isLoggedIn")));
    console.log(savedProducts);


    const [productPostForm, setProductPostForm] = useState(INITIAL_FORM_STATE);
    const [isEditingProduct, setIsEditingProduct] = useState(false);
    const [editingProdId, setEditingProdId] = useState(undefined);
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
    }, [isFormVisible,]);

    const handleAddProduct = async (e) => {
        e.preventDefault();
        if (!isEditingProduct) {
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
                    return;
                } else if (response.status == 409) {
                    const errorText = await response.text();
                    console.error(`Error adding product (${response.status}):`, errorText);
                    toast.error("Product Already Exist", { theme: "dark" });
                    return;
                }
            } catch (error) {
                console.error("Error adding product:", error.message);
                toast.error("Unable to add product", { theme: "dark" });
                return;
            } finally {
                // setIsFormVisible(false);
            }
        } else {
            const id = editingProdId;
            try {
                const res = await fetch(`https://localhost:44336/api/SalesReportManagement/update/product/${id}`, {
                    method: "PUT",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify(productPostForm)
                });
                const response = await res.text();
                console.log(response);

                if (res.ok) {
                    toast.success("Item Updated", {
                        theme: 'dark'
                    });
                    return;
                } else {
                    toast.error("Something went wrong While Updating Item", {
                        theme: "dark"
                    });
                    return;
                }
            } catch (e) {
                console.error("error in editing product : " + e.message);
            } finally {
                setProductPostForm(INITIAL_FORM_STATE);
                setIsFormVisible(false);
            }
        }
    };



    useEffect(() => {
        localStorage.setItem("savedProducts", JSON.stringify(savedProducts));
    }, [savedProducts]);



    function addProductHandler() {
        setIsFormVisible((prev) => {
            setProductPostForm(INITIAL_FORM_STATE)
            const nextState = !prev;
            console.log("New state will be:", nextState);
            return nextState;
        });
    }

    function editProductHandler(product) {
        const temp = JSON.stringify(product);
        const temp2 = JSON.parse(temp);
        delete temp2.productID;
        setEditingProdId(product.productID);
        setIsEditingProduct(true);
        setProductPostForm(temp2);
        setIsFormVisible(true);
    }

    async function deleteProductHandler(product) {



        const confirmation = window.confirm(
            "This product may be used in sales records associated with other accounts.\nAre you sure you want to delete this product?"
        );
        // console.log("this is from delete product handler");
        if (!confirmation) {
            toast.warning("Deletion Cancelled", { theme: "dark" });
            return;
        }
        const prodId = product.productID;
        // console.log(prodId);

        try {
            const res = await fetch(`https://localhost:44336/api/SalesReportManagement/delete/product/${prodId}`, {
                method: "DELETE",
                headers: {
                    "Content-Type": "application/json"
                }
            });
            const response = await res.json();
            if (res.ok) {
                setSavedProducts((products) => products.filter((item) => item.productID !== prodId));
                toast.success(response.message || "Product deleted.", { theme: "dark" });
            } else {
                toast.error(response.message || `Could not delete product (${res.status}).`, { theme: "dark" });
            }
        } catch (err) {
            console.error("Error deleting product:", err);
            toast.error("Could not delete product. Please try again.", { theme: "dark" });
        }
    }

    const productCategoriesData = JSON.parse(localStorage.getItem("saved-categories"));
    console.log(productCategoriesData);
    return (
        <div className="add-product-main-container">
            {/* <Header /> */}
            <h2 className="header-top-name" > {isFormVisible ? "Add Product" : "Product List"} </h2>
            <button className="add-product-button" onClick={addProductHandler}> {isFormVisible ? "QUIT" : "Add Product"} </button>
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
                            <th> Actions </th>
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
                                <td> {
                                    <div className="add-product-div">
                                        <button className="edit-product" onClick={() => editProductHandler(product)}>
                                            <BiEditAlt />
                                        </button>
                                        <button className="delete-product" onClick={() => deleteProductHandler(product)}>
                                            <CiTrash />

                                        </button>
                                    </div>
                                } </td>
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
                            {/* <option value="electronics-Tech">Electronics & Tech</option>
                            <option value="Apparel-Accessories">Apparel & Accessories</option>
                            <option value="Home-Living">Home & Living</option>
                            <option value="Beauty-Personal-Care">Beauty & Personal Care</option>
                            <option value="Food-Grocery">Food & Grocery</option>
                            <option value="Software-Digital">Software & Digital</option> */}
                            {
                                productCategoriesData.map((cat) => {
                                    return (
                                        <option key={cat.categoryID} value={cat.categoryName}>{cat.categoryName}</option>
                                    )
                                })
                            }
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

                        <button className="Save-product-button" type="submit">Save Product</button>
                    </form>
                </div>}
        </div>
    );
};

export default AddProducts;
