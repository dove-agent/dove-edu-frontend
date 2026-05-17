import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import "./styles/tailwind.css";

import Landing from "./pages/index";
import Login from "./pages/login";
import ProfessorDashboard from "./pages/professor_dashboard";
import StudentDashboard from "./pages/student_dashboard";
import DoveChat from "./pages/dove_chat";
import Pipeline from "./pages/pipeline";
import Result from "./pages/result";
import Account from "./pages/account";

const root = ReactDOM.createRoot(document.getElementById("root")!);
root.render(
  <React.StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/login" element={<Login />} />
        <Route path="/professor" element={<ProfessorDashboard />} />
        <Route path="/student" element={<StudentDashboard />} />
        <Route path="/chat" element={<DoveChat />} />
        <Route path="/pipeline/:evalId" element={<Pipeline />} />
        <Route path="/result/:evalId" element={<Result />} />
        <Route path="/account" element={<Account />} />
      </Routes>
    </BrowserRouter>
  </React.StrictMode>,
);
