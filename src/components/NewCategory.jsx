import initCollapseMotion from "antd/es/_util/motion";
import { useEffect, useState } from "react";
import { toast } from "react-toastify";
// import { Table } from "antd"
import "./NewCategory.css";

const NewCategory = () => {
  const [isCategoryListVisible, setIsCategoryListVisible] = useState(true);


  const INTIAL_FORM_DATA = {
    categoryCode: "",
    categoryName: "",
    isActive: false
  }

  const [formData, setFormData] = useState(INTIAL_FORM_DATA);
  const [savedData, setSavedData] = useState([]);

  function handlerChangehandler(e) {
    const value = e.target.name === "isActive"
      ? e.target.value === "true"
      : e.target.value;

    setFormData((prev) => ({ ...prev, [e.target.name]: value }));
  }



  useEffect(() => {
    fetchCategories();
  }, []);



  async function fetchCategories() {
    try {
      const res = await fetch("https://localhost:44336/api/SalesReportManagement/category");
      const data = await res.json();
      if (res.ok) {
        localStorage.setItem("saved-categories", JSON.stringify(data));
        setSavedData(data);
      } else {
        setSavedData([]);
      }
    } catch (e) {
      console.log(e.message);
      toast.error("Cant load Categories", { theme: "dark" });
    }
  }


  async function createCategoryHandler(e) {
    e.preventDefault();

    if (!formData.categoryName.trim() || !formData.categoryCode.trim()) {
      toast.error("Category name and code are required.", { theme: "dark" });
      return;
    }


    try {
      const res = await fetch("https://localhost:44336/api/SalesReportManagement/category", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          categoryCode: formData.categoryCode.trim(),
          categoryName: formData.categoryName.trim(),
          isActive: formData.isActive
        })
      });


      if (!res.ok) {
        const errorMessage = await res.text();
        toast.error(errorMessage || `Couldn't create category (${res.status})`, { theme: "dark" });
        return;
      }

      toast.success("New Category Created", { theme: "dark" });
      setFormData(INTIAL_FORM_DATA);
      await fetchCategories();
    } catch (error) {
      toast.error(error.message || "Couldn't create category", { theme: "dark" });
      setFormData(INTIAL_FORM_DATA);
      return;
    }
  }

  function addCategoryHandler(e){
    e.preventDefault();
    setIsCategoryListVisible(!isCategoryListVisible);
  }
  return (
    <div className="create-Category-main">
      <h2 className="heading-top-category-list"> { isCategoryListVisible ? "Category List" : "Add Category"} </h2>
      <button className="categoryLis-toggle-button" onClick={addCategoryHandler}> { isCategoryListVisible ? "Add + " : "Quit"} </button>
      {isCategoryListVisible ? <div>
        <table className="Category-list-table">
          <thead>
            <tr>
              <th> Category Name </th>
              <th> Category Code </th>
              <th> Active Status </th>
            </tr>
          </thead>
          <tbody>
            {
              savedData.map((row) => {
                return (
                  <tr key={row.categoryID}>
                    <td> {row.categoryName}</td>
                    <td> {row.categoryCode}</td>
                    <td> {row.isActive ? "true" : "false"}</td>
                  </tr>
                )
              })
            }
          </tbody>
        </table>
      </div> : 
      <div className="Category-Form">
        <form action="" className="category-add-form" onSubmit={createCategoryHandler}>
          <div>
            <label htmlFor="category-name"> Category Name : </label>
            <input
              id="category-name"
              type="text"
              name="categoryName"
              value={formData.categoryName}
              onChange={handlerChangehandler}
              placeholder="Category Name"
            />
          </div>

          <div className="hori-rule"></div>

          <div>
            <label htmlFor="category-code"> Category Code : </label>
            <input
              id="category-code"
              placeholder="Category Code"
              type="text"
              name="categoryCode"
              value={formData.categoryCode}
              onChange={handlerChangehandler}
            />
          </div>
          <div className="hori-rule"></div>
          <div>
            <label htmlFor="select-is-active"> Active Status : </label>
            <select
              placeholder="Active Status"
              name="isActive"
              id="select-is-active"
              value={formData.isActive}
              onChange={handlerChangehandler}
            >
              <option value="true"> true </option>
              <option value="false"> False </option>
            </select>
          </div>
          <div className="hori-rule"></div>
          <div>
            <button type="submit"> Save  </button>
          </div>
        </form>
      </div>}


    </div>
  )
}

export default NewCategory;