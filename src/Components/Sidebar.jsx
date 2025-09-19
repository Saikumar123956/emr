import React, { useState } from "react";
import {
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
  IconButton,
  AppBar,
  Toolbar,
  Box,
  TextField,
  InputAdornment,
  Collapse,
} from "@mui/material";
import { GiHamburgerMenu } from "react-icons/gi";
import SearchIcon from "@mui/icons-material/Search";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import ExpandLessIcon from "@mui/icons-material/ExpandLess";
import logo from "../assets/logo-agi.png";

const drawerWidth = 250;


const towers = [
  {
    id: "tower1",
    name: "Tower 1",
    floors: [
      { id: 1, name: "1F Floor", count: 32 },
      { id: 2, name: "2F Floor", count: 32 },
      { id: 3, name: "3F Floor", count: 12 },
      { id: 4, name: "4F Floor", count: 32 },
      { id: 5, name: "5F Floor", count: 5 },
      { id: 6, name: "6F Floor", count: 15 },
      { id: 7, name: "7F Floor", count: 9 },
      { id: 8, name: "8F Floor", count: 11 },
      { id: 9, name: "9F Floor", count: 7 },
    ],
  },
  {
    id: "tower2",
    name: "Tower 2",
    floors: [
      { id: 10, name: "1F Floor", count: 22 },
      { id: 11, name: "2F Floor", count: 18 },
      // { id: 12, name: "3F Floor", count: 14 },
      // { id: 13, name: "4F Floor", count: 9 },
      // { id: 14, name: "5F Floor", count: 20 },
      // { id: 15, name: "6F Floor", count: 17 },
      // { id: 16, name: "7F Floor", count: 25 },
      // { id: 17, name: "8F Floor", count: 13 },
      // { id: 18, name: "9F Floor", count: 10 },
    ],
  },
];

const Sidebar = ({ activeTab=2, setActiveTab }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [openTower, setOpenTower] = useState({});

  const handleToggleTower = (towerId) => {
    setOpenTower((prev) => ({
      ...prev,
      [towerId]: !prev[towerId],
    }));
  };

  const drawerContent = (
    <Box
      sx={{
        height: "100%",
        bgcolor: "white",
        color: "#232a25ff",
        display: "flex",
        flexDirection: "column",

      }}
    >

      <Box sx={{ display: { xs: "flex", sm: "none" }, justifyContent: "flex-end", p: 1, mt:10 }}>
        <IconButton onClick={() => setIsOpen(false)}>✕</IconButton>
      </Box>


      <Box sx={{ bgcolor: "white", }}>
              <Box sx={{ display: { xs: "none", md: "flex" , sm:"flex" }, justifyContent: "flex-start", ml: 4,  marginTop:{xs:"-30px", sm:"30px", md:0}   }}>
                <img src={logo} alt="Logo" style={{ height: "90px", objectFit: "contain" }}/>
              </Box>
        <TextField 
          variant="outlined"
          size="small"
          fullWidth
          borderRadius="8px"
          placeholder="Search..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          InputProps={{
            sx: { bgcolor: "white", borderRadius: 1,   maxWidth: 200, height:"2", ml:"20px" },
            startAdornment: (
              <InputAdornment position="start">
                <SearchIcon color="action" />
              </InputAdornment>
            ),
          }}
        />
      </Box>


      <List sx={{ flexGrow: 1, overflowY: "auto", px: 2 }}>
        {towers.map((tower) => (
          <React.Fragment key={tower.id}>

            <ListItem sx={{ bgcolor: "white" }}>
              <ListItemButton onClick={() => handleToggleTower(tower.id)}>
                <ListItemText
                  primary={tower.name}
                  primaryTypographyProps={{ fontWeight: "bold", color: "black" }}
                />
                {openTower[tower.id] ? <ExpandLessIcon /> : <ExpandMoreIcon />}
              </ListItemButton>
            </ListItem>


            <Collapse in={openTower[tower.id]} timeout="auto" unmountOnExit>
              {tower.floors
                .filter((floor) =>
                  floor.name.toLowerCase().includes(searchQuery.toLowerCase())
                )
                .map((floor) => (
                  <ListItem key={floor.id} disablePadding>
                    <ListItemButton
                      onClick={() => {
                        setActiveTab(floor.id);
                        setIsOpen(false);
                      }}
                      sx={{
                        pl: 4,
                        display: "flex",
                        justifyContent: "space-between",
                        bgcolor: activeTab === floor.id ? "#073678" : "transparent",
                        color: activeTab === floor.id ? "white" : "#23252A",
                        borderRadius: "8px",
                        height: "48px",
                        transition: "all 0.3s ease",

                        "&:hover": {
                          bgcolor: "#073678",
                          color: "white", 
                        },
                      }}
                    >
                      <ListItemText
                        primary={floor.name}
                        primaryTypographyProps={{
                          fontSize: "1rem",
                          lineHeight: "20px",
                          fontWeight: "600",
                        }}
                      />


                      <Box
                        sx={{
                          minWidth: 18,
                          px: 1.5,
                          py: 0.5,
                          borderRadius: "20px",
                          bgcolor: activeTab === floor.id ? "#e0e0e0" : "#e0e0e0",
                          color: activeTab === floor.id ? "black" : "inherit",
                          fontSize: "0.8rem",
                          fontWeight: "bold",
                          textAlign: "center",
                         
                        }}
                      >
                        {floor.count}
                      </Box>
                    </ListItemButton>
                  </ListItem>
                ))}
            </Collapse>
          </React.Fragment>
        ))}
      </List>
    </Box>
  );

  return (
    <>

      <AppBar
        position="fixed"
        sx={{ display: { sm: "none" }, bgcolor: "white", color: "black", zIndex: 1400 }}
      >
        <Toolbar sx={{ display: "flex", justifyContent: "space-between" }}>
          <img src={logo} alt="Logo" style={{ height: "40px", objectFit: "contain" }} />
          <IconButton onClick={() => setIsOpen(true)}>
            <GiHamburgerMenu />
          </IconButton>
        </Toolbar>
      </AppBar>


      <Box component="nav" sx={{ width: { sm: drawerWidth }, flexShrink: { sm: 0 } }}>

        <Drawer
          variant="temporary"
          open={isOpen}
          onClose={() => setIsOpen(false)}
          ModalProps={{ keepMounted: true }}
          sx={{
            display: { xs: "block", sm: "none" },
            "& .MuiDrawer-paper": { width: drawerWidth, boxSizing: "border-box" },
          }}
        >
          {drawerContent}
        </Drawer>

        <Drawer
          variant="permanent"
          sx={{
            display: { xs: "none", sm: "block" },
            "& .MuiDrawer-paper": { width: drawerWidth, boxSizing: "border-box" },
          }}
          open
        >
          {drawerContent}
        </Drawer>
      </Box>
    </>
  );
};

export default Sidebar;
