import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import Home from './Home';
import Success from './Success';
import ErrorPage from './Error';
import Orders from './Orders';
import './index.css';

export default function App() {
  return (
    <BrowserRouter>
      <nav style={{ padding: '1rem', background: '#f0f0f0' }}>
        <Link to="/">Home</Link> | <Link to="/orders">Order Report</Link>
      </nav>
      <div style={{ padding: '2rem' }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/success" element={<Success />} />
          <Route path="/error" element={<ErrorPage />} />
          <Route path="/orders" element={<Orders />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}
