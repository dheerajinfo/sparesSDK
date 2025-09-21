import react from 'react'
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Landingpage from './Landingpage';
import Aboutpage from './Aboutpage';
import Pricingpage from './Pricingpage';
import Contactpage from './Contactpage';
import Termspage from './Termspage';
import Notfoundpage from './Notfoundpage';

import Loginpage from './Loginpage';

import Dashboardpage from './Dashboardpage';
import ProtectedRoute from './reusables/ProtectedRoute';
import Createaccountpage from './Createaccountpage';


function App() {

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Landingpage />} />
        <Route path="/about" element={<Aboutpage />} />
        <Route path="/pricing" element={<Pricingpage />} />
        <Route path="/contact" element={<Contactpage />} />
        <Route path="/terms" element={<Termspage />} />
        <Route path="*" element={<Notfoundpage />} />

        <Route path="/login" element={<Loginpage />} />
        <Route path="/createaccount" element={<Createaccountpage />} />

        <Route path="/dashboard" element={
          <ProtectedRoute>
            <Dashboardpage />
          </ProtectedRoute>
          } />

      </Routes>
    </BrowserRouter>
  )
}

export default App
