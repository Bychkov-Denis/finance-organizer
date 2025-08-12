import { Route, Routes } from 'react-router-dom';
import Layout from '../layouts/Layout';
import AddPage from '../pages/AddPage';
import DashboardPage from '../pages/DashboardPage';
import ListPage from '../pages/ListPage';
import LoginPage from '../pages/LoginPage';
import NotFoundPage from '../pages/NotFoundPage';
import SettingsPage from '../pages/SettingsPage';
import StatsPage from '../pages/StatsPage';

const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<DashboardPage />} />
        <Route path="add" element={<AddPage />} />
        <Route path="list" element={<ListPage />} />
        <Route path="stats" element={<StatsPage />} />
        <Route path="settings" element={<SettingsPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>

      <Route path="/login" element={<LoginPage />} />
    </Routes>
  );
};

export default AppRoutes;
