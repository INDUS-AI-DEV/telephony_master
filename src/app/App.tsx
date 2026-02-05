import { useState } from "react";
import { Sidebar } from "./components/Sidebar";
import { DashboardPage } from "./components/pages/DashboardPage";
import { TelephonyPage } from "./components/pages/TelephonyPage";
import { WhatsAppPage } from "./components/pages/WhatsAppPage";
import { MessagingPage } from "./components/pages/MessagingPage";
import { NumbersPage } from "./components/pages/NumbersPage";
import { PricingPage } from "./components/pages/PricingPage";
import { AgentsPage } from "./components/pages/AgentsPage";
import { LogsPage } from "./components/pages/LogsPage";
import { SettingsPage } from "./components/pages/SettingsPage";

export default function App() {
  const [currentPage, setCurrentPage] = useState("dashboard");

  const renderPage = () => {
    switch (currentPage) {
      case "dashboard":
        return <DashboardPage />;
      case "telephony":
        return <TelephonyPage />;
      case "whatsapp":
        return <WhatsAppPage />;
      case "messaging":
        return <MessagingPage />;
      case "numbers":
        return <NumbersPage />;
      case "pricing":
        return <PricingPage />;
      case "agents":
        return <AgentsPage />;
      case "logs":
        return <LogsPage />;
      case "settings":
        return <SettingsPage />;
      default:
        return <DashboardPage />;
    }
  };

  return (
    <div className="flex h-screen bg-background text-foreground">
      <Sidebar currentPage={currentPage} onNavigate={setCurrentPage} />
      <main className="flex-1 overflow-auto">
        <div className="p-8">
          {renderPage()}
        </div>
      </main>
    </div>
  );
}
