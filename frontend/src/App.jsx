import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar.jsx";
import Landing from "./pages/Landing.jsx";
import Games from "./pages/Games.jsx";
import ConnectFour from "./pages/ConnectFour.jsx";
import Chess from "./pages/Chess.jsx";
import About from "./pages/About.jsx";

export default function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 max-w-5xl w-full mx-auto px-4 py-8">
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/games" element={<Games />} />
          <Route path="/games/connect-four" element={<ConnectFour />} />
          <Route path="/games/chess" element={<Chess />} />
          <Route path="/about" element={<About />} />
        </Routes>
      </main>
      <footer className="text-center text-xs text-slate-500 py-6">
        CloudGames · React + FastAPI + DynamoDB on AWS
      </footer>
    </div>
  );
}
