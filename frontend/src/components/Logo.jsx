import { Gamepad2 } from "lucide-react";
import { Link } from "react-router-dom";

export default function Logo() {
  return (
    <Link to="/" className="flex items-center gap-2.5">
      <span className="grid place-items-center w-9 h-9 rounded-xl bg-brand-gradient shadow-glow">
        <Gamepad2 className="w-5 h-5 text-white" strokeWidth={2.2} />
      </span>
      <span className="text-lg font-display font-bold tracking-tight">
        Cloud<span className="text-brand-violet">Games</span>
      </span>
    </Link>
  );
}
