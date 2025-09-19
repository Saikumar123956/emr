import { useState } from "react";
import { Box, Typography, Grid, IconButton, Avatar, Button, } from "@mui/material";
import CircleIcon from "@mui/icons-material/Circle";
import HotelIcon from "@mui/icons-material/Hotel";
import TrendingUpIcon from "@mui/icons-material/TrendingUp";
import MoreVertIcon from "@mui/icons-material/MoreVert";
import Chip from '@mui/material/Chip';
import TrendingUpOutlinedIcon from '@mui/icons-material/TrendingUpOutlined';
import WarningAmberOutlinedIcon from '@mui/icons-material/WarningAmberOutlined';
import CalendarTodayOutlinedIcon from '@mui/icons-material/CalendarTodayOutlined';
import NoteAltOutlinedIcon from '@mui/icons-material/NoteAltOutlined';


const statusColors = {
  danger: "red",
  available: "green",
  maintenance: "orange",
  diabetic: "#FF8E8E",
  cleaning: "#B19C00CC"
};


const xray = {
  danger: "#006AFF",
  available: "#FF0000",
  maintenance: "#00CC00",
};


const cards = [
  { title: "GENERAL BEDS", content: "19%", numerator: 3, denominator: 16, icon: <TrendingUpIcon />, status: "danger", bgcolor: xray.danger },
  { title: "ICUS BEDS", content: "63%", numerator: 5, denominator: 8, icon: <TrendingUpIcon />, status: "available", bgcolor: xray.available },
  { title: "PRIVATE BEDS", content: "19%", numerator: 3, denominator: 16, icon: <TrendingUpIcon />, status: "maintenance", bgcolor: xray.maintenance },
];


const cardsgeneral = [
  { id: 1, title: "2F-01", name: "K. Prashanth", ipnumber: "IP2008156", status: "danger", icon: <HotelIcon fontSize="small" /> },
  { id: 2, title: "2F-02", name: "K. Prashanth", ipnumber: "IP2008156", icon: <HotelIcon fontSize="small" /> },
  { id: 3, title: "2F-03", name: "K. Prashanth", ipnumber: "IP2008156", icon: <HotelIcon fontSize="small" /> },
  { id: 4, title: "2F-01", name: "K. Prashanth", ipnumber: "IP2008156", icon: <HotelIcon fontSize="small" /> },
  { id: 5, title: "2F-01", name: "K. Prashanth", ipnumber: "IP2008156", icon: <HotelIcon fontSize="small" /> },
  { id: 6, title: "2F-06", namebed: "available", status: "available", icon: <HotelIcon fontSize="small" /> },
  { id: 7, title: "2F-06", namebed: "available", status: "available", icon: <HotelIcon fontSize="small" /> },
  { id: 8, title: "2F-06", namebed: "available", status: "available", icon: <HotelIcon fontSize="small" /> },
  { id: 9, title: "2F-06", namebed: "available", status: "available", icon: <HotelIcon fontSize="small" /> },
  { id: 10, title: "2F-06", namebed: "available", status: "available", icon: <HotelIcon fontSize="small" /> },
  { id: 11, title: "2F-06", namebed: "cleaning", status: "cleaning", icon: <HotelIcon fontSize="small" /> },
  { id: 12, title: "2F-06", namebed: "cleaning", status: "cleaning", icon: <HotelIcon fontSize="small" /> },
  { id: 13, title: "2F-06", namebed: "available", status: "available", icon: <HotelIcon fontSize="small" /> },
  { id: 14, title: "2F-06", namebed: "available", status: "available", icon: <HotelIcon fontSize="small" /> },

];


const cardsicu = [
  { id: 1, title: "2F-01", name: "K. Prashanth", ipnumber: "IP2008156", status: "danger", icon: <HotelIcon fontSize="small" /> },
  { id: 2, title: "2F-02", name: "K. Prashanth", ipnumber: "IP2008156", icon: <HotelIcon fontSize="small" /> },
  { id: 3, title: "2F-03", name: "K. Prashanth", ipnumber: "IP2008156", icon: <HotelIcon fontSize="small" /> },
  { id: 4, title: "2F-01", name: "K. Prashanth", ipnumber: "IP2008156", icon: <HotelIcon fontSize="small" /> },
  { id: 5, title: "2F-01", name: "K. Prashanth", ipnumber: "IP2008156", icon: <HotelIcon fontSize="small" /> },
  { id: 6, title: "2F-06", namebed: "available", status: "available", icon: <HotelIcon fontSize="small" /> },
  { id: 7, title: "2F-06", namebed: "available", status: "available", icon: <HotelIcon fontSize="small" /> },
];

const privatebed = [
  { id: 1, title: "2F-01", name: "K. Prashanth", ipnumber: "IP2008156", status: "danger", icon: <HotelIcon fontSize="small" /> },
  { id: 2, title: "2F-02", name: "K. Prashanth", ipnumber: "IP2008156", icon: <HotelIcon fontSize="small" /> },
  { id: 3, title: "2F-03", name: "K. Prashanth", ipnumber: "IP2008156", icon: <HotelIcon fontSize="small" /> },
  { id: 4, title: "2F-01", namebed: "available", status: "available", icon: <HotelIcon fontSize="small" /> },
  { id: 5, title: "2F-01", namebed: "available", status: "available", icon: <HotelIcon fontSize="small" /> },
  { id: 6, title: "2F-06", namebed: "available", status: "available", icon: <HotelIcon fontSize="small" /> },
  { id: 7, title: "2F-06", namebed: "available", status: "available", icon: <HotelIcon fontSize="small" /> },
];

const patientdetails = [
  { id: 1, icon: <Chip label="Danger" sx={{ bgcolor: "#F05400", color: "white" }} />, joind: "17-07-2025", Discharge: "1-08-2025", age: "24", Gender: "male", Btype: "B+", condition: "Recovering" },
  { id: 2, icon: <Chip label="Danger" />, joind: "15-07-2025", Discharge: "17-08-2025", age: "25", Gender: "male", Btype: "AB+", condition: "Recovering" },
  { id: 3, icon: <Chip label="Danger" />, joind: "1-07-2025", Discharge: "19-07-2025", age: "26", Gender: "female", Btype: "o-", condition: "Recovering" },
  { id: 4, icon: <Chip label="Danger" />, joind: "12-07-2025", Discharge: "1-08-2025", age: "27", Gender: "male", Btype: "AB+", condition: "Recovering" },
  { id: 5, icon: <Chip label="Danger" />, joind: "22-07-2025", Discharge: "19-08-2025", age: "28", Gender: "female", Btype: "B+", condition: "Recovering" },
  { id: 6, icon: <Chip label="Danger" />, joind: "", Discharge: "", age: "", Gender: "", Btype: "", condition: "" },
  { id: 7, icon: <Chip label="Danger" />, joind: "", Discharge: "", age: "", Gender: "", Btype: "", condition: "" },
  { id: 8, icon: <Chip label="Danger" />, joind: "", Discharge: "", age: "", Gender: "", Btype: "", condition: "" },
  { id: 9, icon: <Chip label="Danger" />, joind: "", Discharge: "", age: "", Gender: "", Btype: "", condition: "" },
  { id: 10, icon: <Chip label="Danger" />, joind: "", Discharge: "", age: "", Gender: "", Btype: "", condition: "" },


]

export default function BedLayout() {
  const [selectedPatient, setSelectedPatient] = useState(null);


  const handleToggleDetails = (card) => {
    if (selectedPatient && selectedPatient.id === card.id) {
      setSelectedPatient(null);
    } else {
      setSelectedPatient(card);
    }
  };

  const renderBedCard = (card) => (
    <Grid item xs={12} sm={6} md={4} key={card.id}  >
      <Box
        bgcolor="white"
        cursor="pointer"
        width={"150px"}
        height={"110px"}
        borderRadius="8px"
        border="1px solid #E5E7EB"
        p={1}
      >

        <Box display="flex" alignItems="center" justifyContent="space-between" mb={1}>
          <Box display="flex" alignItems="center" gap={1} color={"#073678"} >
            {card.icon}
            <Typography fontWeight="bold" color="#073678">
              {card.title}
            </Typography>
          </Box>
          <IconButton size="small" onClick={() => handleToggleDetails(card)}>
            <MoreVertIcon fontSize="small" />
          </IconButton>
        </Box>

        <Box display="flex" alignItems="center" gap={1} mb={1}>
          {card.name && (
            <>
              <Avatar sx={{ width: 24, height: 24, bgcolor: "white", color: "#073678" }} src={card.avatar} />
              <Typography fontSize={12}>
                {card.name}
              </Typography>
            </>
          )}
          {card.namebed && !card.name && (
            <Typography fontSize={12}>
              {card.namebed}
            </Typography>
          )}
        </Box>


        <Box display="flex" justifyContent="space-between" alignItems="center">
          {card.ipnumber && <Typography variant="caption">{card.ipnumber}</Typography>}
          {card.status && <CircleIcon sx={{ fontSize: 14, color: statusColors[card.status] || "grey" }} />}
        </Box>
      </Box>
    </Grid>

  );

  return (
    <Box display="flex" gap={2} p={2}>

      <Box flex={selectedPatient ? 10 : 12} borderRadius="8px">

        <Box display="flex" flexDirection={{ xs: "column", sm: "row" }} justifyContent="space-between" alignItems={{ xs: "flex-start", sm: "center" }} mb={2}>
          <Box>
            <Typography variant="h6" fontWeight={700}>Tower A - 2F Floor</Typography>
            <Typography fontWeight={400} color="#6B7280">Real-time bed management and patient tracking</Typography>
          </Box>
          <Box bgcolor="white" border="1px solid #E5E7EB" borderRadius="8px" p={1} display="flex" flexDirection="column" alignItems="center" justifyContent="center" width="160px">
            <Typography fontSize={12} color="#6B7280">Total Occupancy</Typography>
            <Typography fontWeight={700}>11/3</Typography>
          </Box>
        </Box>


        <Grid container spacing={3} mb={3}>
          {cards.map((card, index) => (
            <Grid item xs={12} sm={6} md={4} key={index}>
              <Box bgcolor="white" p={2} borderRadius="8px" border="2px solid #E5E7EB">
                <Box display="flex" justifyContent="space-between" mb={2} gap={16}>
                  <Typography fontWeight="bold" color="#6B7280">{card.title}</Typography>
                  <Typography>{card.content}</Typography>
                </Box>
                <Box display="flex" justifyContent="space-between" alignItems="center">
                  <Box display="flex" alignItems="center" gap={1}>
                    <Box sx={{ width: 10, height: 10, borderRadius: "50%", bgcolor: card.bgcolor || "#073678" }} />
                    <Typography fontWeight="bold">{card.numerator}</Typography>
                    <Typography>/</Typography>
                    <Typography color="#6B7280">{card.denominator}</Typography>
                  </Box>
                  <Box sx={{ width: 32, height: 32, color: "white", bgcolor: xray[card.status] || "#00CC00", borderRadius: "8px", display: "flex", justifyContent: "center", alignItems: "center" }}>
                    {card.icon}
                  </Box>
                </Box>
              </Box>
            </Grid>
          ))}
        </Grid>


        <Box bgcolor="#FFFFFF" p={2} border="1px solid #E5E7EB" borderRadius="8px">
          <Typography fontWeight={700} mb={2}>General Beds</Typography>
          <Grid container spacing={2} >
            {cardsgeneral.map(renderBedCard)}
          </Grid>


          <Typography fontWeight={700} mt={4} mb={2}>ICU Beds</Typography>
          <Grid container spacing={2}>
            {cardsicu.map(renderBedCard)}
          </Grid>


          <Typography fontWeight={700} mt={4} mb={2}>Private Beds</Typography>
          <Grid container spacing={2}>
            {privatebed.map(renderBedCard)}
          </Grid>
          <Grid display="flex" justifyContent="flex-end" gap={2}>
            <Box display="flex" alignItems="center" gap={1}>
              <Box
                sx={{
                  width: 11,
                  height: 11,
                  borderRadius: "20%",
                  bgcolor: statusColors.diabetic,
                }}
              />
            <Typography variant="captions">Diabetic</Typography>
            </Box>

            <Box display="flex" alignItems="center" gap={1}>
              <Box
                sx={{
                  width: 11,
                  height: 11,
                  borderRadius: "20%",
                  bgcolor: statusColors.diabetic,
                }}
              />
            <Typography variant="captions">Danger</Typography>
            </Box>

            <Box display="flex" alignItems="center" gap={1}>
              <Box
                sx={{
                  width: 11,
                  height: 11,
                  borderRadius: "20%",
                  bgcolor: statusColors.available,
                }}
              />
             <Typography variant="captions">Available</Typography>
            </Box>

            <Box display="flex" alignItems="center" gap={1} variant="captions">
              <Box 
                sx={{
                  width: 11,
                  height: 11,
                  borderRadius: "20%",
                  bgcolor: statusColors.cleaning,
                }}
              />
             <Typography variant="captions"> Maintance</Typography>
            </Box>
          </Grid>
        </Box>
      </Box>


      {selectedPatient && (
        <Box flex={5} bgcolor="white" p={0} border="1px solid #E5E7EB" borderRadius="8px" display={"flex"} flexDirection={"column"} >
          <Box bgcolor="background.Box" p={2}>
            <Typography variant="body2" color="white" mb={2}>Patient Details</Typography>
            <Box display="flex" alignItems="center" gap={2}>
              <Avatar src={selectedPatient.avatar} sx={{ width: 24, height: 24 }} />
              <Box color={"white"}>
                <Typography variant="body2" color="white" fontWeight="bold">{selectedPatient.name || selectedPatient.title}</Typography>
                {selectedPatient.bed && <Typography variant="body2" >Bed: {selectedPatient.bed}</Typography>}
                {selectedPatient.ipnumber && <Typography variant="body2" color="white" >IP:{selectedPatient.ipnumber}</Typography>}

              </Box>
            </Box>
          </Box>
          <Grid spacing={2} p={2} overflow-y={"auto"} maxHeight={"70vh"}>

            {patientdetails
              ?.filter(item => item.id === selectedPatient.id)
              ?.map((patient, index) => (
                <Grid item xs={12} sm={6} md={4} key={index} gap={4}>

                  <Box display="flex" justifyContent="space-between" alignItems="center" p={2} borderRadius={1}>
                    <Box display="flex" alignItems="center" >
                      <TrendingUpOutlinedIcon sx={{ color: "#0D3BFF", mr: 1 }} />
                      <Typography variant="body2" sx={{ color: "body2.color", fontSize: "body2.fontSize" }}>Priority Status</Typography>
                    </Box>
                    <Typography p={1} borderRadius={1} color="white"> {patient.icon}</Typography>
                  </Box>
                  <Box display="flex" flexDirection={"column"} gap={2} justifyContent="space-between" alignItems="center" p={1} sx={{ border: "2px solid #C4CA00", bgcolor: "#FEFFEF", borderRadius: "8px" }}>
                    <Typography fontSize={11} sx={{ color: "#8C9100" }}> <WarningAmberOutlinedIcon /></Typography>
                    <Typography variant="captions" sx={{ color: "captions.color", fontFamily: "captions.fontFamily" }} > High Risk Patient - Constant Monitoring Required </Typography>
                  </Box>
                  <Box display="flex" flexDirection={"column"} justifyContent="space-between" mt={2}>
                    <Box display="flex" alignItems="center" p={2} borderRadius={1}>
                      <CalendarTodayOutlinedIcon sx={{ color: "#028336", mr: 1 }} />
                      <Typography variant="body2" sx={{ color: "body2.color", fontSize: "body2.fontSize" }}  >Key Dates</Typography>
                    </Box>
                  </Box>
                  <Box display={"flex"} flexDirection={"column"} gap={2} mt={2} p={1} sx={{ border: "2px solid #E5E7EB", borderRadius: "5px" }} >
                    <Box display={"flex"} justifyContent={"space-between"}>
                      <Typography variant="captions" color="#4A5565">Joining Date: </Typography>
                      <Typography variant="captions" color="#101828" >{patient.joind}</Typography>
                    </Box>
                    <Box display={"flex"} justifyContent={"space-between"}>
                      <Typography variant="captions" color="#4A5565">Expected Discharge:  </Typography>
                      <Typography variant="captions" color="#101828"> {patient.Discharge}</Typography>
                    </Box>
                  </Box>

                  <Box display="flex" flexDirection={"column"} justifyContent="space-between" mt={5}>
                    <Box display="flex" alignItems="center" p={2} borderRadius={1}>
                      <TrendingUpOutlinedIcon sx={{ color: "#AD46FF", mr: 1 }} />
                      <Typography variant="body2" sx={{ color: "body2.color", fontSize: "body2.fontSize" }}>Medical Information</Typography>
                    </Box>
                  </Box>
                  <Box display="flex" flexDirection="column" gap={2} p={1} sx={{ border: "1px solid #E5E7EB", borderRadius: "5px" }}>
                    <Box display="flex" flexDirection="row" gap={2} p={0} justifyContent={"space-around"}>
                      <Box display={"flex"} flexDirection={"column"}>
                        <Typography variant="captions">Age</Typography>
                        <Typography>{patient.age}</Typography>
                      </Box>
                      <Box display={"flex"} flexDirection={"column"}>
                        <Typography variant="captions">Gender</Typography>
                        <Typography variant="captions">{patient.Gender}</Typography>
                      </Box>
                    </Box>

                    <Box display="flex" flexDirection="column" gap={2}  >
                      <Box display="flex" justifyContent={"space-around"} gap={2} textAlign={"left"} >
                        <Typography variant="captions">Blood Type</Typography>
                        <Typography variant="captions">Condition</Typography>
                      </Box>
                      <Box display="flex" gap={2} justifyContent={"space-around"} textAlign={"left"} >
                        <Chip label={patient.Btype} variant="bloodType" />
                        <Chip label={patient.condition} variant="conditionChip" />
                      </Box>
                    </Box>
                  </Box>
                  <Box display="flex" flexDirection={"column"} justifyContent="space-between" mt={5}>
                    <Box display="flex" alignItems="center" p={2} borderRadius={1}>
                      <NoteAltOutlinedIcon sx={{ color: "#AD46FF", mr: 1 }} />
                      <Typography variant="body2" sx={{ color: "body2.color", fontSize: "body2.fontSize" }}>Summary Notes</Typography>
                    </Box>
                  </Box>
                  <Box display="flex" flexDirection="column" gap={2} mt={2} p={3} sx={{ border: "2px solid #E5E7EB", borderRadius: "5px" }}>
                    <Typography fontSize={11} >
                      Urgent priority patient. Special attention required for all medical procedures.</Typography>
                  </Box>
                  <Box p={2} borderTop="1px solid #E5E7EB">
                    <Button variant="contained" fullWidth sx={{ borderRadius: "8px" }}> Discharge patient</Button>
                  </Box>



                </Grid>
              ))}
          </Grid>
        </Box>
      )}
    </Box>
  );
}

