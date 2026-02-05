import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { MobileLayout } from './components/MobileLayout';
import { Home } from './pages/Home';
import { ProgramView } from './pages/ProgramView';
import { WorkoutDetail } from './pages/WorkoutDetail';
import './App.css';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<MobileLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/program" element={<ProgramView />} />
          <Route path="/workout/:workoutId" element={<WorkoutDetail />} />
          <Route path="/profile" element={<div className="p-4">Profile (Coming Soon)</div>} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
