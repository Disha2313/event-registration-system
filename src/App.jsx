import { useState, useEffect } from 'react';
import RegistrationForm from './components/RegistrationForm';
import Dashboard from './components/Dashboard';
import { getRegistrations } from './utils/localStorage';
import './App.css';

function App() {
  const [registrations, setRegistrations] = useState([]);

  // Component mount hone pe localStorage se data load karna
  useEffect(() => {
    const data = getRegistrations();
    setRegistrations(data);
  }, []);

  // Registration success hone pe dashboard update karna
  const handleRegistrationSuccess = () => {
    const updatedData = getRegistrations();
    setRegistrations(updatedData);
  };

  return (
    <div className="App">
      <header className="app-header">
        <h1>Event Registration System</h1>
      </header>

      {/* Dashboard - Header Section */}
      <Dashboard registrations={registrations} />

      {/* Registration Form */}
      <RegistrationForm onRegistrationSuccess={handleRegistrationSuccess} />
    </div>
  );
}

export default App;