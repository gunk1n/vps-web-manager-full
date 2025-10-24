import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Sidebar } from "@/components/Sidebar";
import {
  Terminal,
  Settings,
  Search,
  Download,
  Filter,
  AlertCircle,
  CheckCircle,
  Info,
  Clock,
} from "lucide-react";

interface LogEntry {
  id: string;
  type: "success" | "error" | "warning" | "info";
  timestamp: string;
  action: string;
  user: string;
  server: string;
  details: string;
}

const logsData: LogEntry[] = [
  {
    id: "1",
    type: "success",
    timestamp: "2024-01-15 14:32:15",
    action: "Service Restarted",
    user: "admin",
    server: "production-01",
    details: "nginx service successfully restarted",
  },
  {
    id: "2",
    type: "warning",
    timestamp: "2024-01-15 14:18:42",
    action: "Disk Space Warning",
    user: "system",
    server: "database-01",
    details: "Disk usage exceeded 85% threshold on /dev/sda1",
  },
  {
    id: "3",
    type: "success",
    timestamp: "2024-01-15 13:45:20",
    action: "Backup Completed",
    user: "backup-job",
    server: "production-01",
    details: "Full database backup completed in 2 hours 15 minutes",
  },
  {
    id: "4",
    type: "error",
    timestamp: "2024-01-15 13:21:08",
    action: "Connection Failed",
    user: "monitoring",
    server: "dev-01",
    details: "Failed to connect to monitoring agent - Connection timeout",
  },
  {
    id: "5",
    type: "info",
    timestamp: "2024-01-15 12:55:33",
    action: "Configuration Updated",
    user: "admin",
    server: "staging-01",
    details: "Updated nginx configuration - SSL certificates renewed",
  },
  {
    id: "6",
    type: "success",
    timestamp: "2024-01-15 12:10:45",
    action: "User Account Created",
    user: "admin",
    server: "production-01",
    details: "Created new user account: deploy_bot",
  },
  {
    id: "7",
    type: "warning",
    timestamp: "2024-01-15 11:30:22",
    action: "Memory Alert",
    user: "system",
    server: "production-01",
    details: "Memory usage above 80% - Current: 82.5%",
  },
  {
    id: "8",
    type: "success",
    timestamp: "2024-01-15 10:45:10",
    action: "Package Updated",
    user: "system",
    server: "staging-01",
    details: "Updated packages: docker-ce (24.0.6), nginx (1.25.1)",
  },
];

export default function Logs() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedType, setSelectedType] = useState<string | null>(null);
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const filteredLogs = logsData.filter((log) => {
    const matchesSearch =
      searchQuery === "" ||
      log.action.toLowerCase().includes(searchQuery.toLowerCase()) ||
      log.details.toLowerCase().includes(searchQuery.toLowerCase()) ||
      log.server.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesType = selectedType === null || log.type === selectedType;

    return matchesSearch && matchesType;
  });

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "success":
        return <CheckCircle className="w-4 h-4 text-emerald-400" />;
      case "error":
        return <AlertCircle className="w-4 h-4 text-red-400" />;
      case "warning":
        return <AlertCircle className="w-4 h-4 text-yellow-400" />;
      case "info":
        return <Info className="w-4 h-4 text-blue-400" />;
      default:
        return <Clock className="w-4 h-4 text-slate-400" />;
    }
  };

  const getTypeBg = (type: string) => {
    switch (type) {
      case "success":
        return "bg-emerald-400/10 border-emerald-400/20";
      case "error":
        return "bg-red-400/10 border-red-400/20";
      case "warning":
        return "bg-yellow-400/10 border-yellow-400/20";
      case "info":
        return "bg-blue-400/10 border-blue-400/20";
      default:
        return "bg-slate-400/10 border-slate-400/20";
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
          <div className="flex justify-between items-start mb-8">
            <div>
              <h1 className="text-3xl font-bold text-white mb-2">Activity Logs</h1>
              <p className="text-slate-400">
                Monitor all actions and events across your infrastructure
              </p>
            </div>
            <Button className="bg-purple-600 hover:bg-purple-700 text-white gap-2">
              <Download className="w-4 h-4" />
              Export
            </Button>
          </div>

          {/* Search and Filters */}
          <div className="bg-slate-900/50 border border-slate-800 rounded-xl p-6 mb-6">
            <div className="space-y-4">
              {/* Search */}
              <div className="relative">
                <Search className="absolute left-3 top-3 w-4 h-4 text-slate-500" />
                <input
                  type="text"
                  placeholder="Search logs by action, details, or server..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-slate-800 border border-slate-700 rounded-lg pl-10 pr-4 py-2 text-white placeholder-slate-500 focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500"
                />
              </div>

              {/* Type Filters */}
              <div className="flex gap-2 flex-wrap">
                <button
                  onClick={() => setSelectedType(null)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                    selectedType === null
                      ? "bg-purple-600 text-white"
                      : "bg-slate-800 text-slate-400 hover:text-white hover:bg-slate-700"
                  }`}
                >
                  <Filter className="w-4 h-4 inline mr-2" />
                  All Events
                </button>
                {["success", "warning", "error", "info"].map((type) => (
                  <button
                    key={type}
                    onClick={() => setSelectedType(type)}
                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors capitalize ${
                      selectedType === type
                        ? "bg-purple-600 text-white"
                        : "bg-slate-800 text-slate-400 hover:text-white hover:bg-slate-700"
                    }`}
                  >
                    {type}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Logs List */}
          <div className="space-y-3">
            {filteredLogs.length > 0 ? (
              filteredLogs.map((log) => (
                <div
                  key={log.id}
                  className={`bg-slate-900/50 border border-slate-800 rounded-xl overflow-hidden hover:border-slate-700 transition-colors ${getTypeBg(log.type)}`}
                >
                  <button
                    onClick={() =>
                      setExpandedId(expandedId === log.id ? null : log.id)
                    }
                    className="w-full text-left p-6 flex items-start justify-between gap-4 hover:bg-slate-800/20 transition-colors"
                  >
                    <div className="flex-1 flex items-start gap-4">
                      {getTypeIcon(log.type)}
                      <div className="flex-1 min-w-0">
                        <div className="flex flex-wrap items-center gap-3 mb-2">
                          <h3 className="text-white font-semibold">{log.action}</h3>
                          <span className="text-xs text-slate-400 bg-slate-800/50 px-2 py-1 rounded">
                            {log.server}
                          </span>
                          <span className="text-xs text-slate-500">
                            by {log.user}
                          </span>
                        </div>
                        <p className="text-slate-400 text-sm">{log.details}</p>
                        <p className="text-xs text-slate-500 mt-2">
                          {log.timestamp}
                        </p>
                      </div>
                    </div>
                    <div className="text-slate-500 hover:text-slate-300 transition-colors">
                      <svg
                        className={`w-5 h-5 transition-transform ${
                          expandedId === log.id ? "rotate-180" : ""
                        }`}
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M19 14l-7 7m0 0l-7-7m7 7V3"
                        />
                      </svg>
                    </div>
                  </button>

                  {/* Expanded Details */}
                  {expandedId === log.id && (
                    <div className="border-t border-slate-800 px-6 py-4 bg-slate-800/20">
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                        <div>
                          <p className="text-slate-400 mb-1">Type</p>
                          <p className="text-white font-mono capitalize">
                            {log.type}
                          </p>
                        </div>
                        <div>
                          <p className="text-slate-400 mb-1">User</p>
                          <p className="text-white font-mono">{log.user}</p>
                        </div>
                        <div>
                          <p className="text-slate-400 mb-1">Server</p>
                          <p className="text-white font-mono">{log.server}</p>
                        </div>
                        <div>
                          <p className="text-slate-400 mb-1">Timestamp</p>
                          <p className="text-white font-mono">{log.timestamp}</p>
                        </div>
                      </div>
                      <div className="mt-4 pt-4 border-t border-slate-800">
                        <p className="text-slate-400 text-xs mb-2">Full Details</p>
                        <pre className="bg-slate-900 rounded-lg p-3 text-slate-300 text-xs overflow-x-auto font-mono">
                          {JSON.stringify(
                            {
                              id: log.id,
                              type: log.type,
                              action: log.action,
                              details: log.details,
                              user: log.user,
                              server: log.server,
                              timestamp: log.timestamp,
                            },
                            null,
                            2,
                          )}
                        </pre>
                      </div>
                    </div>
                  )}
                </div>
              ))
            ) : (
              <div className="text-center py-12">
                <p className="text-slate-400">No logs found matching your filters</p>
              </div>
            )}
          </div>

          {/* Pagination */}
          <div className="mt-8 flex justify-between items-center">
            <p className="text-slate-400 text-sm">
              Showing {filteredLogs.length} of {logsData.length} entries
            </p>
            <div className="flex gap-2">
              <Button variant="outline" className="border-slate-700 text-white hover:bg-slate-800">
                Previous
              </Button>
              <Button variant="outline" className="border-slate-700 text-white hover:bg-slate-800">
                Next
              </Button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
