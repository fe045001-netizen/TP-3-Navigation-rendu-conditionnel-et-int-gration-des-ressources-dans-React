import SiteLogo from './Logo'; // Ton fichier s'appelle Logo.js
import LecteurAudio from './LecteurAudio';
import ListeTaches from './ListeTaches'; // ou TaskList selon ton fichier

function Accueil() {
  return (
    <div>
      <h2>Bienvenue sur la page principale</h2>
      <SiteLogo />
      <LecteurAudio />
      <ListeTaches />
    </div>
  );
}

export default Accueil;