import { useState } from 'react';
import Login from './components/Login';
import Gallery from './components/Gallery';

function App() {
  const [authenticated, setAuthenticated] = useState(
    () => localStorage.getItem('am_session') === 'active'
  );

  const handleSuccess = () => setAuthenticated(true);

  const handleLogout = () => {
    localStorage.removeItem('am_session');
    setAuthenticated(false);
  };

  if (!authenticated) {
    return <Login onSuccess={handleSuccess} />;
  }

  return <Gallery onLogout={handleLogout} />;
}

export default App;
