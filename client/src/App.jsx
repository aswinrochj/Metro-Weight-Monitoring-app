import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import AuthPage from './pages/AuthPage';
import MetroPage from './pages/MetroPage';
import LineSelectionPage from './pages/LineSelectionPage';
import TimingPage from './pages/TimingPage';
import WeightDisplayPage from './pages/WeightDisplayPage';
import AdminMonitorPage from './pages/AdminMonitorPage';
import SubstationPage from './pages/SubstationPage';
function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<AuthPage />} />
        <Route path="/metro" element={<MetroPage />} />
        <Route path="/lines" element={<LineSelectionPage />} />
           <Route path="/weight" element={<WeightDisplayPage />} />
        <Route path="/substations" element={<SubstationPage />} />
        <Route path="/timing" element={<TimingPage />} />
        <Route path="/admin" element={<AdminMonitorPage />} />
      </Routes>
    </Router>
  );
}

export default App;
