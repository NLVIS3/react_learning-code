function TableStored ( { rows, onDelete, onEdit }) {
    return (
        <table border="1" cellPadding="10" style={{ marginTop: "20px" }}>
            <thead>
                <tr>
                    <th>First name</th>
                    <th>lastName</th>
                    <th> Full Name</th>
                    <th> Actions </th>
                </tr>
            </thead>
            <tbody>
                {rows.length === 0 ? (
                    <tr>
                        <td colSpan="2" style={{ textAlign: "center" }}>
                            No data
                        </td>
                    </tr>
                ) : (
                    rows.map((row, index) => (
                        <tr key={index}>
                            <td>{row.userName}</td>
                            <td>{row.password}</td>
                            <td>{row.userName} {row.password}</td>
                            <td>
                                <button onClick={() => onDelete(index)}>Delete</button>
                                <button onClick={() => onEdit(index)}>Edit</button>
                            </td>
                        </tr>
                    ))
                )
                }

            </tbody>
        </table>
    )
}

export default TableStored;