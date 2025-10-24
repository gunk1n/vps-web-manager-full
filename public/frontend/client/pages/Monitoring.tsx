import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Sidebar } from "@/components/Sidebar";
import { Terminal, Settings, Download, RefreshCw, Zap } from "lucide-react";
import {
  LineChart,
  Line,
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts";

const cpuData = [
  { time: "00:00", cpu: 45 },
  { time: "02:00", cpu: 52 },
  { time: "04:00", cpu: 38 },
  { time: "06:00", cpu: 61 },
  { time: "08:00", cpu: 55 },
  { time: "10:00", cpu: 48 },
  { time: "12:00", cpu: 72 },
  { time: "14:00", cpu: 65 },
  { time: "16:00", cpu: 58 },
  { time: "18:00", cpu: 68 },
  { time: "20:00", cpu: 62 },
  { time: "22:00", cpu: 55 },
];

const memoryData = [
  { time: "00:00", memory: 55, swap: 12 },
  { time: "02:00", memory: 62, swap: 15 },
  { time: "04:00", memory: 48, swap: 10 },
  { time: "06:00", memory: 71, swap: 22 },
  { time: "08:00", memory: 65, swap: 18 },
  { time: "10:00", memory: 58, swap: 14 },
  { time: "12:00", memory: 82, swap: 28 },
  { time: "14:00", memory: 75, swap: 25 },
  { time: "16:00", memory: 68, swap: 20 },
  { time: "18:00", memory: 78, swap: 26 },
  { time: "20:00", cpu: 72, swap: 23 },
  { time: "22:00", memory: 65, swap: 19 },
];

const diskData = [
  { name: "Root", value: 45 },
  { name: "Home", value: 28 },
  { name: "Var", value: 15 },
  { name: "Tmp", value: 12 },
];

const COLORS = ["#8b5cf6", "#06b6d4", "#10b981", "#f59e0b"];

export default function Monitoring() {
  const [selectedServer] = useState("production-01");
  const [timeRange, setTimeRange] = useState("24h");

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
              <h1 className="text-3xl font-bold text-white mb-2">Monitoring</h1>
              <p className="text-slate-400">
                Real-time system metrics for {selectedServer}
              </p>
            </div>
            <div className="flex gap-2">
              <Button
                size="sm"
                className="bg-slate-800 hover:bg-slate-700 text-white gap-2"
              >
                <RefreshCw className="w-4 h-4" />
                Refresh
              </Button>
              <Button
                size="sm"
                className="bg-purple-600 hover:bg-purple-700 text-white gap-2"
              >
                <Download className="w-4 h-4" />
                Export
              </Button>
            </div>
          </div>

          {/* Time Range Selector */}
          <div className="mb-8 flex gap-2">
            {["1h", "6h", "24h", "7d", "30d"].map((range) => (
              <button
                key={range}
                onClick={() => setTimeRange(range)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  timeRange === range
                    ? "bg-purple-600 text-white"
                    : "bg-slate-800 text-slate-400 hover:text-white hover:bg-slate-700"
                }`}
              >
                {range}
              </button>
            ))}
          </div>

          {/* Key Metrics */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            {[
              { label: "Avg CPU", value: "58%", change: "+5%" },
              { label: "Avg Memory", value: "67%", change: "+8%" },
              { label: "Avg Disk I/O", value: "245 MB/s", change: "-12%" },
              { label: "Network In/Out", value: "1.2 / 0.8 Gb/s", change: "+15%" },
            ].map((metric, idx) => (
              <div
                key={idx}
                className="bg-slate-900/50 border border-slate-800 rounded-xl p-4"
              >
                <p className="text-slate-400 text-xs mb-1">{metric.label}</p>
                <p className="text-2xl font-bold text-white">{metric.value}</p>
                <p className="text-xs text-emerald-400 mt-1">{metric.change}</p>
              </div>
            ))}
          </div>

          {/* Charts Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
            {/* CPU Usage */}
            <div className="bg-slate-900/50 border border-slate-800 rounded-xl p-6">
              <h3 className="text-white font-semibold mb-4">CPU Usage</h3>
              <ResponsiveContainer width="100%" height={250}>
                <AreaChart data={cpuData}>
                  <defs>
                    <linearGradient id="colorCpu" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.8} />
                      <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0.1} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                  <XAxis dataKey="time" stroke="#64748b" />
                  <YAxis stroke="#64748b" domain={[0, 100]} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "#1e293b",
                      border: "1px solid #475569",
                      borderRadius: "8px",
                    }}
                    labelStyle={{ color: "#e2e8f0" }}
                  />
                  <Area
                    type="monotone"
                    dataKey="cpu"
                    stroke="#8b5cf6"
                    fillOpacity={1}
                    fill="url(#colorCpu)"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>

            {/* Memory Usage */}
            <div className="bg-slate-900/50 border border-slate-800 rounded-xl p-6">
              <h3 className="text-white font-semibold mb-4">Memory Usage</h3>
              <ResponsiveContainer width="100%" height={250}>
                <AreaChart data={memoryData}>
                  <defs>
                    <linearGradient id="colorMemory" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#06b6d4" stopOpacity={0.8} />
                      <stop offset="95%" stopColor="#06b6d4" stopOpacity={0.1} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                  <XAxis dataKey="time" stroke="#64748b" />
                  <YAxis stroke="#64748b" domain={[0, 100]} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "#1e293b",
                      border: "1px solid #475569",
                      borderRadius: "8px",
                    }}
                    labelStyle={{ color: "#e2e8f0" }}
                  />
                  <Legend wrapperStyle={{ color: "#cbd5e1" }} />
                  <Area
                    type="monotone"
                    dataKey="memory"
                    stroke="#06b6d4"
                    fill="url(#colorMemory)"
                    name="RAM"
                  />
                  <Area
                    type="monotone"
                    dataKey="swap"
                    stroke="#f59e0b"
                    fill="#f59e0b"
                    fillOpacity={0.3}
                    name="Swap"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>

            {/* Disk Space */}
            <div className="bg-slate-900/50 border border-slate-800 rounded-xl p-6">
              <h3 className="text-white font-semibold mb-4">Disk Space Usage</h3>
              <ResponsiveContainer width="100%" height={250}>
                <PieChart>
                  <Pie
                    data={diskData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, value }) => `${name} ${value}%`}
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {diskData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index]} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "#1e293b",
                      border: "1px solid #475569",
                      borderRadius: "8px",
                      color: "#e2e8f0",
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>

            {/* Network Traffic */}
            <div className="bg-slate-900/50 border border-slate-800 rounded-xl p-6">
              <h3 className="text-white font-semibold mb-4">Network Traffic</h3>
              <ResponsiveContainer width="100%" height={250}>
                <BarChart data={cpuData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                  <XAxis dataKey="time" stroke="#64748b" />
                  <YAxis stroke="#64748b" />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "#1e293b",
                      border: "1px solid #475569",
                      borderRadius: "8px",
                    }}
                    labelStyle={{ color: "#e2e8f0" }}
                  />
                  <Legend wrapperStyle={{ color: "#cbd5e1" }} />
                  <Bar dataKey="cpu" fill="#8b5cf6" name="In (Mb/s)" />
                  <Bar dataKey="cpu" fill="#06b6d4" name="Out (Mb/s)" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Process List */}
          <div className="bg-slate-900/50 border border-slate-800 rounded-xl p-6">
            <h3 className="text-white font-semibold mb-4 flex items-center gap-2">
              <Zap className="w-4 h-4 text-purple-400" />
              Top Processes
            </h3>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-slate-800">
                    <th className="text-left text-slate-400 py-2 px-4">PID</th>
                    <th className="text-left text-slate-400 py-2 px-4">Process</th>
                    <th className="text-left text-slate-400 py-2 px-4">CPU %</th>
                    <th className="text-left text-slate-400 py-2 px-4">Memory %</th>
                    <th className="text-left text-slate-400 py-2 px-4">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    { pid: 1245, name: "nginx", cpu: 18, mem: 8 },
                    { pid: 2543, name: "postgres", cpu: 24, mem: 35 },
                    { pid: 3210, name: "redis", cpu: 12, mem: 16 },
                    { pid: 4567, name: "docker", cpu: 8, mem: 22 },
                    { pid: 5890, name: "node", cpu: 6, mem: 12 },
                  ].map((proc) => (
                    <tr key={proc.pid} className="border-b border-slate-800/50 hover:bg-slate-800/20">
                      <td className="text-slate-300 py-3 px-4">{proc.pid}</td>
                      <td className="text-white py-3 px-4 font-mono">{proc.name}</td>
                      <td className="py-3 px-4">
                        <div className="flex items-center gap-2">
                          <div className="w-16 h-1.5 bg-slate-800 rounded-full">
                            <div
                              className="h-1.5 bg-purple-500 rounded-full"
                              style={{ width: `${proc.cpu * 5}%` }}
                            ></div>
                          </div>
                          <span className="text-slate-300">{proc.cpu}%</span>
                        </div>
                      </td>
                      <td className="py-3 px-4">
                        <div className="flex items-center gap-2">
                          <div className="w-16 h-1.5 bg-slate-800 rounded-full">
                            <div
                              className="h-1.5 bg-cyan-500 rounded-full"
                              style={{ width: `${proc.mem * 3.3}%` }}
                            ></div>
                          </div>
                          <span className="text-slate-300">{proc.mem}%</span>
                        </div>
                      </td>
                      <td className="text-emerald-400 py-3 px-4 text-xs font-medium">
                        Running
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
