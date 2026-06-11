import { useState } from "react";
import '../App.css'
import TableStored from "./TablesStored";
import { useDispatch, useSelector } from "react-redux";

import { addRow, deleteRows, editRows } from '../redux/UserSlice'
function Demo() {
    const [userName, setuserName] = useState("")
    const [password, setPassword] = useState("")
    const [editIndex, setEditIndex] = useState(null)
    const rows = useSelector((state) => state.user.rows);
    const dispatch = useDispatch();

    const handleAddOrUpdate = () => {
        if(!userName || !password) return;
        const isDuplicate = rows.some((row, idx) => row.userName === userName && row.password === password && idx !== editIndex)
        if(isDuplicate) {
            alert('user is already stored in table ');
            return;
        }
        if(editIndex !== null) {
            dispatch(editRows({index: editIndex, newRow: {userName, password} }))
            setEditIndex(null)
        } else {
            dispatch(addRow({userName, password}))
            setuserName("")
            setPassword("")
        }
    }

    const handleDelete = (index) => {
        dispatch(deleteRows(index))
    }

    const handleOnEdit = (index) => {
        const row = rows[index];
        setuserName(row.userName)
        setPassword(row.password)
        setEditIndex(index)
    }
    return (
        <div>
            <div className="containerBox">
                <input type="text" placeholder="first name" value={userName} onChange={(e) => {setuserName(e.target.value)}} className="inputField"></input>
                <input type="text" placeholder="last name" value={password} onChange={(e) => {setPassword(e.target.value)}} className="inputField"></input>
                <button onClick={handleAddOrUpdate}> {editIndex !== null ? "Update" : "Add"} </button>
        </div>
            <TableStored rows={rows} onDelete={handleDelete} onEdit={handleOnEdit} />
        </div>

        
    )

};

export default Demo;