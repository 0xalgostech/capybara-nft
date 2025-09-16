import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Home } from './components/Home';
import { Navigation } from './components/Navigation';
import { Lore } from './components/Lore';
import { Clans } from './components/Clans';
import { Voidbeasts } from './components/Voidbeasts';
import { Community } from './components/Community';
import { About } from './components/About';
import { FAQ } from './components/FAQ';
import { Footer } from './components/Footer';
import { ProPass } from './components/ProPass';
import SacredWaters from "./components/SacredWaters"


function AppRouter() {
  
  return (

    <Router>
      <div className="min-h-screen bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-indigo-900 via-gray-900 to-black text-white relative">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1451187580459-43490279c0fa?ixlib=rb-4.0.3')] bg-cover bg-center opacity-10 pointer-events-none"></div>
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-gray-900/50 to-gray-900 pointer-events-none"></div>
        <div className="relative">
          <Navigation />
          <main>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/lore" element={<Lore />} />
              <Route path="/clans" element={<Clans />} />
              <Route path="/voidbeasts" element={<Voidbeasts />} />
              <Route path="/community" element={<Community />} />
              <Route path="/about" element={<About />} />
              <Route path="/faq" element={<FAQ />} />
              <Route path="/pro-pass" element={<ProPass />} />
              <Route path="/sacred-waters" element={<SacredWaters />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </div>
    </Router>
  );
}

export default AppRouter;