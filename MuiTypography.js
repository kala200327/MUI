import React from 'react';
import Typography from '@mui/material/Typography';





function MuiTypography(){
    return(
        <>
        <h2 style={{color:"white" ,textAlign:"center", backgroundColor:"#003049", padding:"15px"}}>Typography</h2>
        <Typography variant="h1" gutterBottom>h1. Heading</Typography>
        <Typography variant="h2" gutterBottom>h2. Heading</Typography>
        <Typography variant="h3" gutterBottom>h3. Heading</Typography>
        </>
    );
}
export default MuiTypography;