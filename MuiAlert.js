import React from 'react';
import Alert from "@mui/material/Alert";

function MuiAlert() {
    return(
        <>
        <h2 style={{color:"white" ,textAlign:"center", backgroundColor:"#003049", padding:"15px"}}>Alert</h2>
        <Alert severity="error">This is an error alert — check it out!</Alert>
        <Alert severity="warning">This is a warning alert — check it out!</Alert>
        <Alert severity="info">This is an info alert — check it out!</Alert>
        <Alert severity="success">This is a success alert — check it out!</Alert>
        </>
    );
}
export default MuiAlert;