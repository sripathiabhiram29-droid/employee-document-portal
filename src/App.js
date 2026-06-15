import { BrowserRouter, Routes, Route } from "react-router-dom";

import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import Profile from "./pages/Profile";
import EmployeeSearch from "./pages/EmployeeSearch";
import UploadDocument from "./pages/UploadDocument";
import MyDocuments from "./pages/MyDocuments";

function App() {

    return (

        <BrowserRouter>

            <Routes>

                <Route path="/" element={<Login />} />

                <Route path="/register" element={<Register />} />

                <Route path="/dashboard" element={<Dashboard />} />

                <Route path="/profile" element={<Profile />} />

                <Route path="/employees" element={<EmployeeSearch />} />

                <Route path="/upload" element={<UploadDocument />} />

                <Route path="/documents" element={<MyDocuments />} />

            </Routes>

        </BrowserRouter>

    );

}

export default App;