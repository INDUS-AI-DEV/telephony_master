import { 
  LayoutDashboard, 
  Phone, 
  MessageSquare, 
  MessageCircle, 
  Hash, 
  DollarSign, 
  Users, 
  BarChart3, 
  Settings 
} from "lucide-react";
import { cn } from "./ui/utils";

const navigation = [
  { name: "Dashboard", icon: LayoutDashboard, id: "dashboard" },
  { name: "Telephony", icon: Phone, id: "telephony" },
  { name: "WhatsApp", icon: MessageCircle, id: "whatsapp" },
  { name: "Messaging (SMS)", icon: MessageSquare, id: "messaging" },
  { name: "Numbers & DIDs", icon: Hash, id: "numbers" },
  { name: "Pricing", icon: DollarSign, id: "pricing" },
  { name: "Agents & Users", icon: Users, id: "agents" },
  { name: "Logs & Analytics", icon: BarChart3, id: "logs" },
  { name: "Settings", icon: Settings, id: "settings" },
];

interface SidebarProps {
  currentPage: string;
  onNavigate: (page: string) => void;
}

export function Sidebar({ currentPage, onNavigate }: SidebarProps) {
  return (
    <div className="flex h-screen w-64 flex-col border-r border-border bg-sidebar text-sidebar-foreground">
      <div className="flex h-16 items-center border-b border-border px-6">
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-sidebar-primary text-sidebar-primary-foreground">
            <Phone className="h-5 w-5" />
          </div>
          <span className="text-lg font-semibold">CommOps</span>
        </div>
      </div>
      
      <nav className="flex-1 space-y-1 overflow-y-auto p-4">
        {navigation.map((item) => {
          const Icon = item.icon;
          const isActive = currentPage === item.id;
          
          return (
            <button
              key={item.id}
              onClick={() => onNavigate(item.id)}
              className={cn(
                "flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm transition-colors",
                isActive
                  ? "bg-sidebar-accent text-sidebar-accent-foreground font-medium"
                  : "text-sidebar-foreground/80 hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
              )}
            >
              <Icon className="h-5 w-5" />
              <span>{item.name}</span>
            </button>
          );
        })}
      </nav>
      
      <div className="border-t border-border p-4">
        <div className="flex items-center gap-3 rounded-lg bg-sidebar-accent p-3">
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-sidebar-primary text-sm text-sidebar-primary-foreground">
            JD
          </div>
          <div className="flex-1 text-sm">
            <div className="font-medium">John Doe</div>
            <div className="text-xs text-sidebar-foreground/70">Admin</div>
          </div>
        </div>
      </div>
    </div>
  );
}
