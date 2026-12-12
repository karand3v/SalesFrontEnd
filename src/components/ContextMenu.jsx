import React from 'react';
import { FiEdit } from "react-icons/fi";
import { MdDelete } from "react-icons/md";
import "./ContextMenu.css";
import { useNavigate } from 'react-router-dom';
import { toast } from "react-toastify";
const ContextMenu = ( { position , setIsEditing , isEditing }) => {
    const navigate = useNavigate();
    
    function handleEdit(){
        setIsEditing(true);
        navigate("/" , { replace : true });
    }
    async function handleDelete(){
        const reponse =await fetch('delete url/delete/{DocId}');
        if( reponse.ok ){
            toast.success("Deleted Successfull " , {
                theme: "dark",
            });
            return;
        }else{
            toast.warning("update Failed" , {
                theme : "dark",
            })
            return;
        }
    }

    return (
        <div
            className='context-menu-container'
            style={position ? { ...position, display: "block" } : { display: "none" }}
        >
            <button onClick={handleEdit} > <FiEdit/>  </button>
            <button onClick={handleDelete}> <MdDelete />
            </button>
        </div>
    )
}

export default ContextMenu