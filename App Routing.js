import { Route, BrowserRouter as Router, Routes } from "react-router-dom";
import DoctorProfile from "./pages/DoctorProfile";
import HomePage from "./pages/HomePage";

function App() {
    return (
        <Router>
            <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/doctor/:id" element={<DoctorProfile />} />
            </Routes>
        </Router>
    );
}

export default App;