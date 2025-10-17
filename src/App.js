
import { Route, Routes } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css';
import Navlist from './composant/NavList';
import Home from './composant/Home';
import Listtask from './composant/Listtask';

function App() {
  return (
    <div className="app-container">
      <Navlist />
      <main className="main-content">
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/Listtask' element={<Listtask />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;
