 function TableHeader() {
    //responsible for rendering the header of the table
    return (
        <thead>
            <tr>
                <th>Name</th>
                <th>URL</th>
                <th>Remove</th>
            </tr>
        </thead>
    )
 }

 function TableBody() {
    //responsible for rendering the body of the table
    return (
        <tbody></tbody>
        
    )
 }

 function Table() {
    return (
        <table>
            <TableHeader />
            <TableBody />
        </table>
    )
 }

 export default Table

