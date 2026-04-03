import { useState } from 'react';

function LoginStatus() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const toggleLogin = () => setIsLoggedIn(prev => !prev);

  return (
    <div style={{ margin: '10px 0' }}>
      <p>
        Statut : {isLoggedIn ? "Utilisateur connecté " : "Utilisateur déconnecté "}
      </p>
      <button onClick={toggleLogin}>
        {isLoggedIn ? "Se déconnecter" : "Se connecter"}
      </button>
    </div>
  );
}

export default LoginStatus;