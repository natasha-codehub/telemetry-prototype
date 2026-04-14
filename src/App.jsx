import { BrowserRouter, Routes, Route } from 'react-router-dom';
import TopNav from './components/TopNav';
import AccountPage from './pages/AccountPage';
import FleetPage from './pages/FleetPage';
import TankDetailPage from './pages/TankDetailPage';
import './styles/global.css';

export default function App() {
  return (
    <BrowserRouter>
      <TopNav />
      <Routes>
        <Route path="/" element={<AccountPage />} />
        <Route path="/fleet" element={<FleetPage />} />
        <Route path="/tank/:id" element={<TankDetailPage />} />
      </Routes>
    </BrowserRouter>
  );
}
