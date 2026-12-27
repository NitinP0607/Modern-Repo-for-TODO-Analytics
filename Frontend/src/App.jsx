import React from "react";
import "./index.css";
import { Toaster } from "react-hot-toast";
import { Routes, Route } from "react-router-dom";
import Auth from "./pages/Auth";
import Dashboard from "./pages/Dashboard";
import ProtectedRoute from "./routes/ProtectedRoutes";
import MyTasks from "./pages/MyTasks";

const App = () => {
  return (
    <>
      <Toaster position="top-right" />
      <Routes>
        <Route path="/join-us" element={<Auth />} />
        <Route path="/dashboard" element={<ProtectedRoute><Dashboard /> </ProtectedRoute> } />
        <Route path="/tasks" element={ <ProtectedRoute> <MyTasks /> </ProtectedRoute> }/>
      </Routes>
    </>
  );
};

export default App;
