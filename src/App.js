import './App.css';
import { Routes, Route, Link } from 'react-router-dom';
import Accueil from './Accueil';
import Apropos from './Apropos';
import Connexion from './Connexion';
import Contact from './Contact';
import Notifications from './notifications';
import ListeCourses from './ListeCourses';
import Galerie from './Galerie';

function App() {
  const courses = ["Math", "React", "JavaScript"];

  return (
    <div>
      <h1 className="titre">Mon Application React</h1>

      <nav style={{ marginBottom: "20px" }}>
        <Link to="/">Accueil</Link> |{" "}
        <Link to="/apropos">À propos</Link> |{" "}
        <Link to="/contact">Contact</Link>
      </nav>

      {/* Connexion utilisateur */}
      <Connexion />

      {/* Routes */}
      <Routes>
        <Route path="/" element={<Accueil />} />
        <Route path="/apropos" element={<Apropos />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>

      {/* Contenu dynamique affiché sur toutes les pages */}
      <h2>Exemples dynamiques :</h2>
      <Notifications />
      <ListeCourses courses={courses} />
      <Galerie />
    </div>
  );
}

export default App;