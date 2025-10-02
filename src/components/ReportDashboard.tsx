import React, { useMemo } from "react";
import { useSelector } from "react-redux";
import { RootState } from "../devStore"; 
import {
  Card,
  CardContent,
  Typography,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  Box,
  Paper,
} from "@mui/material";
import InfoOutlinedIcon from "@mui/icons-material/InfoOutlined";

import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ChartOptions,
} from "chart.js";
import { Bar } from "react-chartjs-2";

// Register Chart.js modules
ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

const ReportPage: React.FC = () => {
  const bookings = useSelector(
    (state: RootState) => state.bookings?.items ?? []
  );
  const users = useSelector((state: RootState) => state.user?.users ?? []);

  // Map userId → userName
  const userMap = useMemo(() => {
    const map: Record<number, string> = {};
    users.forEach((u) => {
      map[u.id] = u.name;
    });
    return map;
  }, [users]);

  // Aggregate stats per user
  const userStats = useMemo(() => {
    return users.map((u) => {
      const userBookings = bookings.filter((b) => b.userId === u.id);
      const totalBookings = userBookings.length;
      const avgPeople = totalBookings
        ? (
            userBookings.reduce((sum, b) => sum + b.people, 0) / totalBookings
          ).toFixed(1)
        : "0";
      return { ...u, totalBookings, avgPeople };
    });
  }, [users, bookings]);

  // Chart data
  const chartData = useMemo(() => {
    return {
      labels: userStats.map((u) => u.name),
      datasets: [
        {
          label: "Total Bookings",
          data: userStats.map((u) => u.totalBookings),
          backgroundColor: "rgba(54, 162, 235, 0.75)",
        },
        {
          label: "Avg People per Booking",
          data: userStats.map((u) => Number(u.avgPeople)),
          backgroundColor: "rgba(255, 99, 132, 0.75)",
        },
      ],
    };
  }, [userStats]);

  const chartOptions: ChartOptions<"bar"> = {
    responsive: true,
    animation: {
      duration: 1000,
      easing: "easeOutQuart",
    },
    plugins: {
      legend: { position: "top" },
      title: { display: true, text: "User Booking Statistics (Dynamic)" },
    },
    scales: {
      y: {
        beginAtZero: true,
        ticks: { stepSize: 1 },
      },
    },
  };

  if (bookings.length === 0) {
    return (
      <Box sx={{ maxWidth: 600, margin: "48px auto" }}>
        <Paper
          sx={{
            p: 4,
            textAlign: "center",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 2,
          }}
        >
          <InfoOutlinedIcon color="action" sx={{ fontSize: 48 }} />
          <Typography variant="h6" gutterBottom>
            No bookings yet
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Once users start booking rooms, you’ll see the reports and charts here.
          </Typography>
        </Paper>
      </Box>
    );
  }


  return (
    <Box sx={{ maxWidth: 1200, margin: "24px auto" }}>
      <Card>
        <CardContent
          sx={{
            display: "flex",
            gap: 3,
            alignItems: "flex-start",
          }}
        >
          {/* Left: two stacked tables */}
          <Box sx={{ flex: 1 }}>
            <Box sx={{ mb: 4 }}>
              <Typography variant="h6" gutterBottom>
                Booking Report
              </Typography>
              <Table size="small">
                <TableHead>
                  <TableRow>
                    <TableCell>Room</TableCell>
                    <TableCell>Date</TableCell>
                    <TableCell>People</TableCell>
                    <TableCell>Booked By</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {bookings.map((b) => (
                    <TableRow key={b.id}>
                      <TableCell>{b.room}</TableCell>
                      <TableCell>{b.date}</TableCell>
                      <TableCell>{b.people}</TableCell>
                      <TableCell>{userMap[b.userId] || "Unknown"}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </Box>

            <Box>
              <Typography variant="h6" gutterBottom>
                User Stats
              </Typography>
              <Table size="small">
                <TableHead>
                  <TableRow>
                    <TableCell>User</TableCell>
                    <TableCell>Role</TableCell>
                    <TableCell>Total Bookings</TableCell>
                    <TableCell>Avg People per Booking</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {userStats.map((u) => (
                    <TableRow key={u.id}>
                      <TableCell>{u.name}</TableCell>
                      <TableCell>{u.role}</TableCell>
                      <TableCell>{u.totalBookings}</TableCell>
                      <TableCell>{u.avgPeople}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </Box>
          </Box>

          {/* Right: animated dynamic chart */}
          <Box
            sx={{
              width: 520,
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
            }}
          >
            <Bar data={chartData} options={chartOptions} />
          </Box>
        </CardContent>
      </Card>
    </Box>
  );
};

export default ReportPage;
