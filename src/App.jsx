import React, { useState } from "react";
import { Box, Toolbar } from "@mui/material";
import Sidebar from "./Components/Sidebar";
import Navbar from "./Components/Navbar";
import Content from "./Components/Content"; // Import the content component

function App() {
  const [activeTab, setActiveTab] = useState(null);

  return (
    <Box sx={{ display: "flex" }}>
      {/* Sidebar */}
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />

      {/* Main content wrapper */}
      <Box
        component="main"
        sx={{
          flexGrow: 1,
          bgcolor: "#f5f5f5",
          minHeight: "100vh",
          // ml: { sm: "280px" }, // push content right on desktop
        }}
      >
        {/* Navbar */}
        <Navbar />

        {/* Toolbar spacer to push content below navbar */}
        <Toolbar />

        {/* Main Content */}
        <Content activeTab={activeTab} />
      </Box>
    </Box>
  );
}

export default App;
