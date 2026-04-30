import { Home, Settings, LayoutDashboard } from "lucide-react";
import { Link } from "react-router-dom";

export function Sidebar() {
  return (
    <aside className="w-64 bg-secondary text-tertiary h-screen p-4 flex flex-col">
      <div className="font-bold text-xl mb-8 text-primary">ali-project</div>
      <nav className="flex flex-col gap-2 flex-grow">
        <Link to="/" className="flex items-center gap-2 hover:text-primary p-2 rounded transition-colors">
          <Home size={20} /> Home
        </Link>
        <Link to="/dashboard" className="flex items-center gap-2 hover:text-primary p-2 rounded transition-colors">
          <LayoutDashboard size={20} /> Dashboard
        </Link>
        <Link to="/settings" className="flex items-center gap-2 hover:text-primary p-2 rounded transition-colors">
          <Settings size={20} /> Settings
        </Link>
      </nav>
    </aside>
  );
}
