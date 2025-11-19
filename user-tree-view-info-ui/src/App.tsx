import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import {AppLayout} from "./components/Layout/AppLayout";
import {UsersPage} from "./pages/UsersPage";
// import DashboardPage from "./pages/DashboardPage";
import SettingsPage from "./pages/ActionsPage";

export const App = () => (
  <Router>
    <AppLayout>
      <Routes>
        {/* <Route path="/" element={<DashboardPage />} /> */}
        <Route path="/users" element={<UsersPage />} />
        <Route path="/action" element={<SettingsPage />} />
      </Routes>
    </AppLayout>
  </Router>
);
