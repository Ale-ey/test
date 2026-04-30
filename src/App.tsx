import { BrowserRouter, Routes, Route } from "react-router-dom";
import { DashboardShell } from "./components/DashboardShell";

function PlaceholderPage({ title }: { title: string }) {
  return (
    <div className="bg-tertiary p-8 rounded-xl shadow-sm border border-gray-100">
      <h1 className="text-2xl font-bold text-secondary mb-4">{title}</h1>
      <p className="text-gray-500">This is the {title.toLowerCase()} page. Ready to build.</p>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<DashboardShell><PlaceholderPage title="Home" /></DashboardShell>} />
        <Route path="/dashboard" element={<DashboardShell><PlaceholderPage title="Dashboard" /></DashboardShell>} />
        <Route path="/settings" element={<DashboardShell><PlaceholderPage title="Settings" /></DashboardShell>} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
