import React from "react";
import {
  AppBar,
  Toolbar,
  Box,
  TextField,
  InputAdornment,
  IconButton,
  Badge,
  Typography,
} from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import NotificationsIcon from "@mui/icons-material/Notifications";
import PersonIcon from "@mui/icons-material/Person";

const Navbar = () => {
  return (
    <AppBar elevation={0} sx={{ bgcolor: "white",  color: "black" }}>
      <Toolbar sx={{ display: "flex", width:"100%", border:"none", p:"2"  }} >
        
      <Box sx={{  maxWidth: 400, height:"26"}}
      ml={40}>
          <TextField
            variant="outlined"
            size="small"
            fullWidth
            placeholder="Search..."
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <SearchIcon color="action" />
                </InputAdornment>
              ),
              sx: { borderRadius: 2, bgcolor: "#f5f5f5" },
            }}
          />
        </Box>

      <Box sx={{ display: "flex", alignItems: "center", gap: 2 }} ml={"auto"} mr={10} >
          
         <IconButton>
            <Badge badgeContent={""} color="error">
              <NotificationsIcon />
            </Badge>
          </IconButton>

         <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
            <Box
              sx={{
                bgcolor: "#e0e0e0",
                borderRadius: "50%",
                width: 40,
                height: 40,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <PersonIcon color="action" />
            </Box>
            <Box>
              <Typography sx={{ fontSize: "0.9rem", fontWeight: "bold" }}>
                K. Prashanth
              </Typography>
              <Typography sx={{ fontSize: "0.75rem", color: "gray" }}>
                Admin
              </Typography>
            </Box>
          </Box>

        </Box>

      </Toolbar>
    </AppBar>
  );
};

export default Navbar;
