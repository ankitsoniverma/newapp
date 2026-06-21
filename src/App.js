import './App.css';
import './styles/responsive.css'
import Login from './components/Login';
import Home from './components/Home';
import ReferralItemDetails from './components/ReferralItemDetails'
import NotFound from './components/NotFound'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
function App() {
  return (
    
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/home" element={<Home />} />
          <Route path="/" element={<Login />} />
          <Route path="*" element={<NotFound />} />
          <Route path="/referral/:id" element={<ReferralItemDetails />} />
        </Routes>
          
         
       
      </BrowserRouter>
  );
}

export default App;
