import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar.jsx";
import Landing from "./pages/Landing.jsx";
import Games from "./pages/Games.jsx";
import ConnectFour from "./pages/ConnectFour.jsx";
import Chess from "./pages/Chess.jsx";
import HowItWorks from "./pages/HowItWorks.jsx";
import About from "./pages/About.jsx";

export default function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 max-w-6xl w-full mx-auto px-5 pb-20">
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/games" element={<Games />} />
          <Route path="/games/connect-four" element={<ConnectFour />} />
          <Route path="/games/chess" element={<Chess />} />
          <Route path="/how-it-works" element={<HowItWorks />} />
          <Route path="/about" element={<About />} />
        </Routes>
      </main>
      <footer className="border-t border-line">
        <div className="max-w-6xl mx-auto px-5 py-6 text-center text-xs text-slate-500">
          CloudGames · React + FastAPI + DynamoDB on AWS
        </div>
      </footer>
    </div>
  );
}
