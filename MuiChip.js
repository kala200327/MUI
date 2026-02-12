import Chip from '@mui/material/Chip';

function MuiChip(){
    return(
        <>
        <h2 style={{color:"red" ,textAlign:"center"}}>Chip</h2>
        <Chip label="Deletable" variant="outlined" onDelete={()=>alert("Deleted")} />
        
        </>


    );
}
export default MuiChip;