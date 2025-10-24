import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import {
  Terminal,
  LayoutDashboard,
  Zap,
  Activity,
  BarChart3,
  Settings,
  Menu,
  X,
  ChevronDown,
} from "lucide-react";
import { Button } from "./ui/button";
import { cn } from "@/lib/utils";

const navigationItems = [
  { path: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { path: "/execute", label: "Command Execution", icon: Zap },
  { path: "/monitoring", label: "Monitoring", icon: BarChart3 },
  { path: "/logs", label: "Activity Logs", icon: Activity },
  { path: "/settings", label: "Settings", icon: Settings },
];

interface SidebarProps {
  className?: string;
}

export function Sidebar({ className }: SidebarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const isActive = (path: string) => location.pathname === path;

  return (
    <>
      {/* Mobile Toggle Button */}
      <Button
        variant="ghost"
        size="icon"
        className="lg:hidden fixed top-20 left-4 z-40 text-slate-400 hover:text-white hover:bg-slate-800"
        onClick={() => setIsOpen(!isOpen)}
      >
        {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
      </Button>

      {/* Sidebar */}
      <aside
        className={cn(
          "fixed left-0 top-0 h-screen bg-slate-900/95 border-r border-slate-800 w-64 pt-20 transition-transform duration-300 z-30 lg:z-0 lg:translate-x-0",
          isOpen ? "translate-x-0" : "-translate-x-full",
          className,
        )}
      >
        <div className="p-6 space-y-8">
          {/* Sidebar Header */}
          <div className="flex items-center gap-2">
            <Terminal className="w-5 h-5 text-purple-500" />
            <span className="text-sm font-semibold text-white hidden lg:inline">
              TerminalMaster
            </span>
          </div>

          {/* Navigation Items */}
          <nav className="space-y-2">
            {navigationItems.map((item) => {
              const Icon = item.icon;
              const active = isActive(item.path);

              return (
                <button
                  key={item.path}
                  onClick={() => {
                    navigate(item.path);
                    setIsOpen(false);
                  }}
                  className={cn(
                    "w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-all",
                    active
                      ? "bg-purple-600/20 text-purple-400 border border-purple-500/30"
                      : "text-slate-400 hover:text-white hover:bg-slate-800/50",
                  )}
                >
                  <Icon className="w-4 h-4" />
                  <span>{item.label}</span>
                  {active && (
                    <div className="ml-auto w-2 h-2 bg-purple-400 rounded-full"></div>
                  )}
                </button>
              );
            })}
          </nav>

          {/* Server Quick Select */}
          <div className="pt-6 border-t border-slate-800">
            <h3 className="text-xs font-semibold text-slate-400 mb-3">
              QUICK SERVERS
            </h3>
            <div className="space-y-2">
              {[
                { name: "Production-01", status: "online" },
                { name: "Staging-01", status: "online" },
                { name: "Database-01", status: "warning" },
              ].map((server) => (
                <button
                  key={server.name}
                  className="w-full text-left px-3 py-2 rounded-lg text-xs text-slate-400 hover:text-white hover:bg-slate-800/50 transition-colors flex items-center gap-2"
                >
                  <div
                    className={`w-1.5 h-1.5 rounded-full ${
                      server.status === "online"
                        ? "bg-emerald-400"
                        : "bg-yellow-400"
                    }`}
                  ></div>
                  {server.name}
                </button>
              ))}
            </div>
          </div>

          {/* Shortcuts Section */}
          <div className="pt-6 border-t border-slate-800">
            <h3 className="text-xs font-semibold text-slate-400 mb-3">
              SHORTCUTS
            </h3>
            <div className="space-y-2">
              <button className="w-full text-left px-3 py-2 rounded-lg text-xs text-slate-400 hover:text-white hover:bg-slate-800/50 transition-colors">
                System Status
              </button>
              <button className="w-full text-left px-3 py-2 rounded-lg text-xs text-slate-400 hover:text-white hover:bg-slate-800/50 transition-colors">
                Backup Manager
              </button>
              <button className="w-full text-left px-3 py-2 rounded-lg text-xs text-slate-400 hover:text-white hover:bg-slate-800/50 transition-colors">
                User Accounts
              </button>
            </div>
          </div>
        </div>

        {/* Footer Info */}
        <div className="absolute bottom-0 left-0 right-0 p-6 border-t border-slate-800 bg-slate-900/50">
          <div className="text-xs space-y-1">
            <p className="text-slate-400">Connected Servers</p>
            <p className="text-white font-semibold">4 Active</p>
          </div>
        </div>
      </aside>

      {/* Mobile Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 lg:hidden z-20"
          onClick={() => setIsOpen(false)}
        />
      )}
    </>
  );
}
