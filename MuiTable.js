import { Table, TableCell, TableRow } from "@mui/material";

import { TableHead } from "@mui/material";
import { TableBody } from "@mui/material";          


function MuiTable(){
    return(
        <>
        <Table>
            <TableHead>
                <TableRow>
                    <TableCell>Id</TableCell>
                    <TableCell>Name</TableCell>
                    <TableCell>Age</TableCell>
                </TableRow>
            </TableHead>
            <TableBody>
                <TableRow>
                    <TableCell>1</TableCell>
                    <TableCell>Kavitha</TableCell>
                    <TableCell>25</TableCell>
                </TableRow>
                <TableRow>
                    <TableCell>2</TableCell>
                    <TableCell>Revathy</TableCell>
                    <TableCell>30</TableCell>
                </TableRow>
            </TableBody>
        </Table>
        </>
    );

}
export default MuiTable;