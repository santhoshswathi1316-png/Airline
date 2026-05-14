
import React, { useState, useEffect } from "react";

import {
  Avatar,
  Box,
  Button,
  Card,
  CardContent,
  CssBaseline,
  Divider,
  Grid,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Paper,
  Stack,
  TextField,
  ThemeProvider,
  Typography,
  createTheme
} from "@mui/material";

import DashboardIcon from "@mui/icons-material/Dashboard";
import AssignmentIcon from "@mui/icons-material/Assignment";
import ApprovalIcon from "@mui/icons-material/Approval";
import SearchIcon from "@mui/icons-material/Search";
import PolicyIcon from "@mui/icons-material/Policy";
import NotificationsIcon from "@mui/icons-material/Notifications";
import SettingsIcon from "@mui/icons-material/Settings";

import defaultData from "./defaultData.json";

const theme = createTheme({
  palette: {
    primary: {
      main: "#165DFF"
    },
    background: {
      default: "#F4F7FC"
    }
  },
  typography: {
    fontFamily: "Inter, sans-serif"
  },
  shape: {
    borderRadius: 16
  }
});

export default function App() {
  const [store, setStore] = useState(() => {
    const saved = localStorage.getItem("deviationStore");
    return saved ? JSON.parse(saved) : defaultData;
  });

  const [formData, setFormData] = useState({
    type: "Billing Credit Beyond Threshold",
    impact: "High",
    amount: "25000",
    duration: "One-Time",
    justification: ""
  });

  useEffect(() => {
    localStorage.setItem("deviationStore", JSON.stringify(store));
  }, [store]);

  const handleFormChange = (field) => (e) => {
    setFormData({ ...formData, [field]: e.target.value });
  };

  const handleSubmit = () => {
    const baseId = store.requests.length > 0 
      ? parseInt(store.requests[0].id.split("-")[2], 10) 
      : 0;
    const newId = `DEV-2024-${String(baseId + 1).padStart(5, '0')}`;
    const newRequest = {
      id: newId,
      type: formData.type || "New Deviation", // Fallback if type is empty
      stage: "Operations Approval", // Default stage for new requests
      status: "Pending" // New requests are pending
    };

    const newLog = `Request ${newId} created - ${new Date().toLocaleTimeString()}`;

    setStore((prev) => {
      const newStats = prev.stats.map(s => ({ ...s }));
      newStats[0].value = (parseInt(newStats[0].value, 10) + 1).toString(); // Increment Total Requests
      newStats[1].value = (parseInt(newStats[1].value, 10) + 1).toString(); // Increment Pending Approvals

      return {
        ...prev,
        stats: newStats,
        requests: [newRequest, ...prev.requests], // Add new request at the beginning
        auditLogs: [newLog, ...prev.auditLogs] // Add new log at the beginning
      };
    });

    // Clear form fields after submission
    setFormData({
      type: "",
      impact: "",
      amount: "",
      duration: "",
      justification: ""
    });
  };

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Box sx={{ display: "flex", minHeight: "100vh", bgcolor: "#F4F7FC" }}>

        <Box
          sx={{
            width: 280,
            bgcolor: "#071B3B",
            color: "#fff",
            p: 3
          }}
        >
          <Typography variant="h5" fontWeight={700}>
            Deviation Governance
          </Typography>

          <Stack direction="row" spacing={2} mt={5} mb={4} alignItems="center">
            <Avatar sx={{ bgcolor: "#165DFF" }}>BK</Avatar>

            <Box>
              <Typography fontWeight={600}>
                Bharath Konduru
              </Typography>

              <Typography variant="body2" color="gray">
                Operations Manager
              </Typography>
            </Box>
          </Stack>

          <List>
            {[
              ["Dashboard", <DashboardIcon />],
              ["My Requests", <AssignmentIcon />],
              ["Approvals", <ApprovalIcon />],
              ["Search Requests", <SearchIcon />],
              ["Policies", <PolicyIcon />],
              ["Notifications", <NotificationsIcon />],
              ["Settings", <SettingsIcon />]
            ].map(([label, icon]) => (
              <ListItemButton
                key={label}
                sx={{
                  borderRadius: 3,
                  mb: 1,
                  color: "#fff",
                  "&:hover": {
                    bgcolor: "#102A54"
                  }
                }}
              >
                <ListItemIcon sx={{ color: "#fff" }}>
                  {icon}
                </ListItemIcon>

                <ListItemText primary={label} />
              </ListItemButton>
            ))}
          </List>
        </Box>

        <Box sx={{ flex: 1, p: 4 }}>
          <Stack
            direction="row"
            justifyContent="space-between"
            alignItems="center"
            mb={4}
          >
            <Box>
              <Typography variant="h4" fontWeight={700}>
                Operational Deviation Workflow
              </Typography>

              <Typography color="text.secondary">
                Secure • Compliant • Transparent
              </Typography>
            </Box>

            <Button variant="contained" size="large">
              Create Request
            </Button>
          </Stack>

          <Grid container spacing={3}>
            {store.stats.map((item) => (
              <Grid item xs={12} md={3} key={item.title}>
                <Card elevation={0} sx={{ border: "1px solid #E5E7EB" }}>
                  <CardContent>
                    <Typography color="text.secondary">
                      {item.title}
                    </Typography>

                    <Typography variant="h3" fontWeight={700} mt={2}>
                      {item.value}
                    </Typography>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>

          <Grid container spacing={3} mt={1}>
            <Grid item xs={12} lg={7}>
              <Paper sx={{ p: 4 }}>
                <Typography variant="h5" fontWeight={700} mb={4}>
                  Create New Deviation Request
                </Typography>

                <Grid container spacing={3}>
                  <Grid item xs={12} md={6}>
                    <TextField
                      fullWidth
                      label="Request Type"
                      value={formData.type}
                      onChange={handleFormChange('type')}
                    />
                  </Grid>

                  <Grid item xs={12} md={6}>
                    <TextField
                      fullWidth
                      label="Business Impact"
                      value={formData.impact}
                      onChange={handleFormChange('impact')}
                    />
                  </Grid>

                  <Grid item xs={12} md={6}>
                    <TextField
                      fullWidth
                      label="Requested Amount"
                      value={formData.amount}
                      onChange={handleFormChange('amount')}
                    />
                  </Grid>

                  <Grid item xs={12} md={6}>
                    <TextField
                      fullWidth
                      label="Deviation Duration"
                      value={formData.duration}
                      onChange={handleFormChange('duration')}
                    />
                  </Grid>

                  <Grid item xs={12}>
                    <TextField
                      fullWidth
                      multiline
                      rows={5}
                      label="Business Justification"
                      placeholder="Provide detailed business justification..."
                      value={formData.justification}
                      onChange={handleFormChange('justification')}
                    />
                  </Grid>
                </Grid>

                <Paper
                  elevation={0}
                  sx={{
                    mt: 4,
                    p: 3,
                    bgcolor: "#EEF4FF",
                    border: "1px solid #D6E4FF"
                  }}
                >
                  <Typography variant="h6" fontWeight={700} mb={2}>
                    AI Governance Assistant
                  </Typography>

                  <Grid container spacing={2}>
                    {[
                      "Generate Justification",
                      "Find Policies",
                      "Summarize Customer",
                      "Suggest Approval Notes"
                    ].map((item) => (
                      <Grid item xs={12} md={6} key={item}>
                        <Button fullWidth variant="outlined">
                          {item}
                        </Button>
                      </Grid>
                    ))}
                  </Grid>
                </Paper>

                <Stack direction="row" spacing={2} justifyContent="flex-end" mt={4}>
                  <Button variant="outlined">
                    Save Draft
                  </Button>

                  <Button variant="contained" onClick={handleSubmit}>
                    Submit Request
                  </Button>
                </Stack>
              </Paper>
            </Grid>

            <Grid item xs={12} lg={5}>
              <Paper sx={{ p: 4 }}>
                <Typography variant="h5" fontWeight={700} mb={3}>
                  Governance Workflow
                </Typography>

                {[
                  "Operations Approval",
                  "Finance Approval",
                  "Network Approval",
                  "Compliance Approval",
                  "Final Executive Approval"
                ].map((step, index) => (
                  <Paper
                    key={step}
                    variant="outlined"
                    sx={{
                      p: 2,
                      mb: 2
                    }}
                  >
                    <Typography fontWeight={600}>
                      {index + 1}. {step}
                    </Typography>

                    <Typography variant="body2" color="text.secondary">
                      Mandatory governance checkpoint
                    </Typography>
                  </Paper>
                ))}
              </Paper>
            </Grid>
          </Grid>

          <Grid container spacing={3} mt={1}>
            <Grid item xs={12} lg={8}>
              <Paper sx={{ p: 4 }}>
                <Typography variant="h5" fontWeight={700} mb={3}>
                  My Requests
                </Typography>

                {store.requests.map((request) => (
                  <Box key={request.id}>
                    <Stack
                      direction="row"
                      justifyContent="space-between"
                      py={2}
                    >
                      <Box>
                        <Typography fontWeight={600}>
                          {request.id}
                        </Typography>

                        <Typography color="text.secondary">
                          {request.type}
                        </Typography>
                      </Box>

                      <Box textAlign="right">
                        <Typography>
                          {request.stage}
                        </Typography>

                        <Typography color="primary">
                          {request.status}
                        </Typography>
                      </Box>
                    </Stack>

                    <Divider />
                  </Box>
                ))}
              </Paper>
            </Grid>

            <Grid item xs={12} lg={4}>
              <Paper sx={{ p: 4 }}>
                <Typography variant="h5" fontWeight={700} mb={3}>
                  Audit Logs
                </Typography>

                {store.auditLogs.map((log) => (
                  <Box key={log} mb={3}>
                    <Typography fontWeight={600}>
                      {log}
                    </Typography>

                    <Typography variant="body2" color="text.secondary">
                      17 May 2024 • 11:45 AM
                    </Typography>
                  </Box>
                ))}
              </Paper>
            </Grid>
          </Grid>

          <Paper sx={{ p: 4, mt: 4, bgcolor: '#1e1e1e', color: '#d4d4d4', overflowX: 'auto' }}>
            <Typography variant="h6" color="#fff" mb={2}>
              JSON Store Preview
            </Typography>
            <pre style={{ margin: 0, fontFamily: 'monospace' }}>
              {JSON.stringify(store, null, 2)}
            </pre>
          </Paper>
        </Box>
      </Box>
    </ThemeProvider>
  );
}
