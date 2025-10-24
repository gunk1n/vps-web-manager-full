import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Sidebar } from "@/components/Sidebar";
import {
  Terminal,
  Plus,
  Power,
  AlertCircle,
  MoreVertical,
  Search,
  Settings,
  TrendingUp,
} from "lucide-react";

interface Server {
  id: string;
  name: string;
  ip: string;
  status: "online" | "offline" | "warning";
  cpu: number;
  memory: number;
  uptime: string;
}

export default function Dashboard() {
  const [servers] = useState<Server[]>([
    {
      id: "1",
      name: "Production-01",
      ip: "192.168.1.10",
      status: "online",
      cpu: 45,
      memory: 62,
      uptime: "128d 5h",
    },
    {
      id: "2",
      name: "Staging-01",
      ip: "192.168.1.11",
      status: "online",
      cpu: 28,
      memory: 41,
      uptime: "45d 12h",
    },
    {
      id: "3",
      name: "Database-01",
      ip: "192.168.1.20",
      status: "warning",
      cpu: 78,
      memory: 85,
      uptime: "92d 3h",
    },
    {
      id: "4",
      name: "Dev-01",
      ip: "192.168.1.30",
      status: "offline",
      cpu: 0,
      memory: 0,
      uptime: "—",
    },
  ]);

  const getStatusColor = (status: string) => {
    switch (status) {
      case "online":
        return "text-emerald-400";
      case "warning":
        return "text-yellow-400";
      case "offline":
        return "text-red-400";
      default:
        return "text-slate-400";
    }
  };

  const getStatusBg = (status: string) => {
    switch (status) {
      case "online":
        return "bg-emerald-400/10";
      case "warning":
        return "bg-yellow-400/10";
      case "offline":
        return "bg-red-400/10";
      default:
        return "bg-slate-400/10";
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-purple-900 to-slate-950">
      <Sidebar />

      {/* Main Content */}
      <main className="lg:ml-64">
        {/* Navigation */}
        <nav className="border-b border-slate-800 bg-slate-950/50 backdrop-blur sticky top-0 z-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
            <div className="flex items-center gap-2">
              <Terminal className="w-6 h-6 text-purple-500" />
              <span className="text-lg font-bold text-white">TerminalMaster</span>
            </div>
            <Button
              variant="ghost"
              className="text-slate-400 hover:text-white hover:bg-slate-800"
            >
              <Settings className="w-4 h-4" />
            </Button>
          </div>
        </nav>

        {/* Page Content */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Header */}
          <div className="flex justify-between items-center mb-8">
            <div>
              <h1 className="text-3xl font-bold text-white">Server Dashboard</h1>
              <p className="text-slate-400 mt-1">Manage and monitor your infrastructure</p>
            </div>
            <Button className="bg-purple-600 hover:bg-purple-700 text-white gap-2">
              <Plus className="w-4 h-4" />
              Add Server
            </Button>
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
            {[
              { label: "Total Servers", value: "4", color: "text-blue-400", icon: Terminal },
              { label: "Online", value: "2", color: "text-emerald-400", icon: TrendingUp },
              { label: "Warnings", value: "1", color: "text-yellow-400", icon: AlertCircle },
              { label: "Offline", value: "1", color: "text-red-400", icon: Power },
            ].map((stat, idx) => {
              const Icon = stat.icon;
              return (
                <div
                  key={idx}
                  className="bg-slate-900/50 border border-slate-800 rounded-xl p-6 hover:border-slate-700 transition-colors"
                >
                  <div className="flex items-start justify-between mb-2">
                    <p className="text-slate-400 text-sm">{stat.label}</p>
                    <Icon className={`w-4 h-4 ${stat.color}`} />
                  </div>
                  <p className={`text-3xl font-bold ${stat.color}`}>{stat.value}</p>
                </div>
              );
            })}
          </div>

          {/* Search and Filter */}
          <div className="mb-6 flex gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-3 w-4 h-4 text-slate-500" />
              <input
                type="text"
                placeholder="Search servers..."
                className="w-full bg-slate-900 border border-slate-800 rounded-lg pl-10 pr-4 py-2 text-white placeholder-slate-500 focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500"
              />
            </div>
            <Button variant="outline" className="border-slate-700 text-white hover:bg-slate-800">
              Filter
            </Button>
          </div>

          {/* Servers Grid */}
          <div className="space-y-4">
            {servers.map((server) => (
              <div
                key={server.id}
                className="bg-slate-900/50 border border-slate-800 rounded-xl p-6 hover:border-slate-700 transition-colors"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="text-lg font-semibold text-white">
                        {server.name}
                      </h3>
                      <span
                        className={`inline-block w-2 h-2 rounded-full ${
                          server.status === "online"
                            ? "bg-emerald-400"
                            : server.status === "warning"
                              ? "bg-yellow-400"
                              : "bg-red-400"
                        }`}
                      ></span>
                    </div>
                    <p className="text-slate-400 text-sm">IP: {server.ip}</p>
                  </div>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="text-slate-400 hover:text-white hover:bg-slate-800"
                  >
                    <MoreVertical className="w-4 h-4" />
                  </Button>
                </div>

                <div className="grid grid-cols-3 gap-4 mb-4">
                  <div>
                    <p className="text-slate-400 text-xs mb-1">CPU Usage</p>
                    <div className="w-full bg-slate-800 rounded-full h-2">
                      <div
                        className={`h-2 rounded-full transition-all ${
                          server.cpu > 70
                            ? "bg-red-500"
                            : server.cpu > 50
                              ? "bg-yellow-500"
                              : "bg-emerald-500"
                        }`}
                        style={{ width: `${server.cpu}%` }}
                      ></div>
                    </div>
                    <p className="text-white font-semibold mt-1">{server.cpu}%</p>
                  </div>
                  <div>
                    <p className="text-slate-400 text-xs mb-1">Memory Usage</p>
                    <div className="w-full bg-slate-800 rounded-full h-2">
                      <div
                        className={`h-2 rounded-full transition-all ${
                          server.memory > 80
                            ? "bg-red-500"
                            : server.memory > 60
                              ? "bg-yellow-500"
                              : "bg-emerald-500"
                        }`}
                        style={{ width: `${server.memory}%` }}
                      ></div>
                    </div>
                    <p className="text-white font-semibold mt-1">{server.memory}%</p>
                  </div>
                  <div>
                    <p className="text-slate-400 text-xs mb-1">Uptime</p>
                    <p className="text-white font-semibold">{server.uptime}</p>
                  </div>
                </div>

                <div className="flex gap-2">
                  <Button
                    size="sm"
                    className="bg-purple-600 hover:bg-purple-700 text-white text-xs gap-1"
                  >
                    <Terminal className="w-3 h-3" />
                    Connect
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    className="border-slate-700 text-white hover:bg-slate-800 text-xs gap-1"
                  >
                    <Power className="w-3 h-3" />
                    Manage
                  </Button>
                  {server.status === "warning" && (
                    <Button
                      size="sm"
                      variant="ghost"
                      className="text-yellow-400 hover:bg-yellow-400/10 text-xs gap-1"
                    >
                      <AlertCircle className="w-3 h-3" />
                      Alert
                    </Button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}
