import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Login from '../Pages/Login';

const Home = () => <h2>Home</h2>;
const About = () => <h2>About</h2>;

function AppRoutes() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/login" element={<Login />} />
      </Routes>
    </Router>
  );
}

export default AppRoutes;