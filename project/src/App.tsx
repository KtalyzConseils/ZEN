
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './hooks/useAuth';
import { PrivateRoute } from './admin/components/PrivateRoute';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { WhatsAppFloatingButton } from './components/WhatsAppFloatingButton';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

// Pages
import { Home } from './pages/Home';
import { Contact } from './pages/Contact';
import { ReportSimulator } from './pages/ReportSimulator';

// Admin pages
import { Login } from './admin/Login';
import { Dashboard } from './admin/Dashboard';
import { Leads } from './admin/Leads';
import { Contacts } from './admin/Contacts';

function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="min-h-screen bg-zen-white">
          <Routes>
            {/* Route de connexion admin */}
            <Route path="/login" element={<Login />} />
            
            {/* Routes admin protégées */}
            <Route path="/admin" element={
              <PrivateRoute>
                <Dashboard />
              </PrivateRoute>
            } />
            <Route path="/admin/leads" element={
              <PrivateRoute>
                <Leads />
              </PrivateRoute>
            } />
            <Route path="/admin/contacts" element={
              <PrivateRoute>
                <Contacts />
              </PrivateRoute>
            } />
            
            {/* Routes publiques avec layout principal */}
            <Route path="/*" element={
              <>
                <Navbar />
                <Routes>
                  <Route path="/" element={<Home />} />
                  <Route path="/contact" element={<Contact />} />
                  <Route path="/rapport-simulateur" element={<ReportSimulator />} />
                </Routes>
                <Footer />
                <WhatsAppFloatingButton />
              </>
            } />
          </Routes>
        </div>
      </Router>
      <ToastContainer position="top-right" autoClose={3000} />
    </AuthProvider>
  );
}

export default App;