import React from "react";
import Snackbar from "@mui/material/Snackbar";
import Button from "@mui/material/Button";

function MuiSnackbar() {
  const [open, setOpen] = React.useState(false);

  const handleClick = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  return (
    <>
    <h2 style={{color:"white" ,textAlign:"center", backgroundColor:"#bb6b00", padding:"15px"}}>Snackbar</h2>
      <Button variant="contained" onClick={handleClick}>
        Show Snackbar
      </Button>

      <Snackbar
        open={open}
        autoHideDuration={3000}
        onClose={handleClose}
        message="Successfully Saved!"
      />
    </>
  );
}
export default MuiSnackbar;
