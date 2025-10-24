import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Sidebar } from "@/components/Sidebar";
import {
  Terminal,
  Settings,
  Send,
  Copy,
  Trash2,
  Clock,
  CheckCircle,
  AlertCircle,
} from "lucide-react";

interface CommandHistory {
  id: string;
  command: string;
  status: "success" | "error" | "running";
  timestamp: string;
  output?: string;
}

export default function CommandExecution() {
  const [commandInput, setCommandInput] = useState("");
  const [selectedServer, setSelectedServer] = useState("production-01");
  const [history, setHistory] = useState<CommandHistory[]>([
    {
      id: "1",
      command: "systemctl status nginx",
      status: "success",
      timestamp: "2 min ago",
      output: "● nginx.service - A high performance web server\n   Loaded: loaded (/lib/systemd/system/nginx.service)\n   Active: active (running)",
    },
    {
      id: "2",
      command: "df -h",
      status: "success",
      timestamp: "5 min ago",
      output: "Filesystem      Size  Used Avail Use% Mounted on\n/dev/sda1        50G   12G   35G  26% /\ntmpfs           3.9G     0  3.9G   0% /dev/shm",
    },
    {
      id: "3",
      command: "docker ps",
      status: "success",
      timestamp: "8 min ago",
      output: "CONTAINER ID   IMAGE           COMMAND      STATUS      PORTS\na1b2c3d4e5f6   nginx:latest   nginx -g    Up 2 hours  0.0.0.0:80->80/tcp\nb2c3d4e5f6a1   postgres:15    postgres    Up 5 hours  5432/tcp",
    },
  ]);

  const executeCommand = () => {
    if (!commandInput.trim()) return;

    const newCommand: CommandHistory = {
      id: Date.now().toString(),
      command: commandInput,
      status: "running",
      timestamp: "just now",
    };

    setHistory([newCommand, ...history]);
    setCommandInput("");

    // Simulate command execution
    setTimeout(() => {
      setHistory((prev) =>
        prev.map((cmd) =>
          cmd.id === newCommand.id
            ? {
                ...cmd,
                status: "success",
                output: `Output of: ${commandInput}\n\n$ Success! Command executed on ${selectedServer}`,
              }
            : cmd,
        ),
      );
    }, 1500);
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "success":
        return <CheckCircle className="w-4 h-4 text-emerald-400" />;
      case "error":
        return <AlertCircle className="w-4 h-4 text-red-400" />;
      case "running":
        return (
          <div className="w-4 h-4 border-2 border-purple-400 border-t-transparent rounded-full animate-spin" />
        );
      default:
        return <Clock className="w-4 h-4 text-slate-400" />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-purple-900 to-slate-950">
      <Sidebar />

      {/* Main Content */}
      <main className="lg:ml-64">
        {/* Navigation */}
        <nav className="border-b border-slate-800 bg-slate-950/50 backdrop-blur sticky top-0 z-20">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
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
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-white mb-2">
              Command Execution
            </h1>
            <p className="text-slate-400">
              Execute bash commands on your servers with real-time output
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Left Column - Command Executor */}
            <div className="lg:col-span-2 space-y-6">
              {/* Server Selector */}
              <div className="bg-slate-900/50 border border-slate-800 rounded-xl p-6">
                <label className="block text-sm font-medium text-white mb-3">
                  Select Server
                </label>
                <select
                  value={selectedServer}
                  onChange={(e) => setSelectedServer(e.target.value)}
                  className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500"
                >
                  <option value="production-01">Production-01 (192.168.1.10)</option>
                  <option value="staging-01">Staging-01 (192.168.1.11)</option>
                  <option value="database-01">Database-01 (192.168.1.20)</option>
                  <option value="dev-01">Dev-01 (192.168.1.30)</option>
                </select>
              </div>

              {/* Command Input */}
              <div className="bg-slate-900/50 border border-slate-800 rounded-xl p-6 space-y-4">
                <div>
                  <label className="block text-sm font-medium text-white mb-3">
                    Enter Command
                  </label>
                  <div className="flex gap-2">
                    <div className="flex-1 relative">
                      <span className="absolute left-3 top-3 text-purple-400 font-mono">$</span>
                      <input
                        type="text"
                        value={commandInput}
                        onChange={(e) => setCommandInput(e.target.value)}
                        onKeyPress={(e) => {
                          if (e.key === "Enter") executeCommand();
                        }}
                        placeholder="systemctl status nginx"
                        className="w-full bg-slate-800 border border-slate-700 rounded-lg pl-8 pr-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 font-mono"
                      />
                    </div>
                    <Button
                      onClick={executeCommand}
                      className="bg-purple-600 hover:bg-purple-700 text-white gap-2"
                    >
                      <Send className="w-4 h-4" />
                      Execute
                    </Button>
                  </div>
                </div>

                {/* Command Suggestions */}
                <div>
                  <p className="text-xs font-medium text-slate-400 mb-2">
                    QUICK COMMANDS
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {[
                      "systemctl status nginx",
                      "df -h",
                      "free -h",
                      "ps aux | head",
                      "netstat -tuln",
                    ].map((cmd) => (
                      <button
                        key={cmd}
                        onClick={() => setCommandInput(cmd)}
                        className="px-3 py-1 bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white text-xs rounded-lg transition-colors"
                      >
                        {cmd}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Command Output */}
              {history.length > 0 && history[0].output && (
                <div className="bg-slate-900/50 border border-slate-800 rounded-xl p-6">
                  <div className="flex justify-between items-center mb-4">
                    <h3 className="text-sm font-medium text-white">
                      Latest Output
                    </h3>
                    <Button
                      size="sm"
                      variant="ghost"
                      className="text-slate-400 hover:text-white hover:bg-slate-800"
                    >
                      <Copy className="w-4 h-4" />
                    </Button>
                  </div>
                  <pre className="bg-slate-800 rounded-lg p-4 text-sm text-emerald-400 overflow-x-auto font-mono max-h-48">
                    {history[0].output}
                  </pre>
                </div>
              )}
            </div>

            {/* Right Column - History */}
            <div className="bg-slate-900/50 border border-slate-800 rounded-xl p-6 h-fit">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-white font-semibold">History</h3>
                <Button
                  size="sm"
                  variant="ghost"
                  className="text-slate-400 hover:text-white hover:bg-slate-800"
                >
                  <Trash2 className="w-4 h-4" />
                </Button>
              </div>

              <div className="space-y-2 max-h-96 overflow-y-auto">
                {history.map((cmd) => (
                  <button
                    key={cmd.id}
                    onClick={() => setCommandInput(cmd.command)}
                    className="w-full text-left px-3 py-2 bg-slate-800/50 hover:bg-slate-800 rounded-lg transition-colors group"
                  >
                    <div className="flex items-start gap-2 mb-1">
                      {getStatusIcon(cmd.status)}
                      <span className="text-xs text-slate-400 flex-1 truncate font-mono">
                        {cmd.command}
                      </span>
                    </div>
                    <p className="text-xs text-slate-500 ml-6">{cmd.timestamp}</p>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
