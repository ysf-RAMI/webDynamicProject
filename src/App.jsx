import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './Compenent/Header';
import AppRoutes from './Routes/Routes';
import Login from './Pages/Login';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/login" element={<Login />} />
        <Header />
        <AppRoutes />
      </Routes>
    </Router>
  );
}

export default App;
