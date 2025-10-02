import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Provider } from "react-redux";
import { Container } from "@mui/material";
import { store as devStore } from "./devStore";

import Navbar from "./components/Navbar";
import ReportPage from "./components/ReportDashboard";

const isStandalone = !!document.getElementById("root");

if (isStandalone) {
  const root = ReactDOM.createRoot(document.getElementById("root")!);

  root.render(
    <Provider store={devStore}>
      <BrowserRouter>
        <Navbar />
        <Container sx={{ mt: 3 }}>
          <Routes>
            <Route path="/report" element={<ReportPage />} />
          </Routes>
        </Container>
      </BrowserRouter>
    </Provider>
  );
}
