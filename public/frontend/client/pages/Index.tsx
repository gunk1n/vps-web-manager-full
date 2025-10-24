import { Button } from "@/components/ui/button";
import { ArrowRight, Terminal, Shield, Zap, Code2 } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function Index() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-purple-900 to-slate-950">
      {/* Navigation */}
      <nav className="border-b border-slate-800 bg-slate-950/50 backdrop-blur">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <Terminal className="w-6 h-6 text-purple-500" />
            <span className="text-lg font-bold text-white">TerminalMaster</span>
          </div>
          <Button
            onClick={() => navigate("/dashboard")}
            className="bg-purple-600 hover:bg-purple-700 text-white"
          >
            Launch Dashboard
            <ArrowRight className="w-4 h-4" />
          </Button>
        </div>
      </nav>

      {/* Hero Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-8">
            <div className="space-y-4">
              <div className="inline-block px-4 py-2 bg-purple-500/10 border border-purple-500/20 rounded-full">
                <p className="text-purple-300 text-sm font-medium">
                  Ubuntu 24 Server Administration
                </p>
              </div>
              <h1 className="text-5xl lg:text-6xl font-bold text-white leading-tight">
                Beautiful CLI Management for Ubuntu Servers
              </h1>
              <p className="text-xl text-slate-400 leading-relaxed">
                Take control of your Ubuntu 24 server with a stunning, intuitive interface.
                Manage configurations, monitor systems, and execute commands with elegance.
              </p>
            </div>

            <div className="flex gap-4">
              <Button
                onClick={() => navigate("/dashboard")}
                className="bg-purple-600 hover:bg-purple-700 text-white px-8 py-6 text-lg h-auto"
              >
                Enter Dashboard
                <ArrowRight className="w-5 h-5" />
              </Button>
              <Button
                variant="outline"
                className="border-slate-700 text-white hover:bg-slate-800 px-8 py-6 text-lg h-auto"
              >
                Documentation
              </Button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4 pt-8">
              <div>
                <p className="text-2xl font-bold text-purple-400">100+</p>
                <p className="text-slate-400 text-sm">Commands</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-blue-400">Real-time</p>
                <p className="text-slate-400 text-sm">Monitoring</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-emerald-400">Secure</p>
                <p className="text-slate-400 text-sm">Operations</p>
              </div>
            </div>
          </div>

          {/* Right Visual */}
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-r from-purple-600/20 to-blue-600/20 rounded-2xl blur-3xl"></div>
            <div className="relative bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4">
              <div className="space-y-3">
                <div className="flex gap-2">
                  <div className="w-3 h-3 rounded-full bg-red-500"></div>
                  <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                  <div className="w-3 h-3 rounded-full bg-green-500"></div>
                </div>
              </div>
              <div className="font-mono text-sm space-y-2">
                <p className="text-slate-500">
                  <span className="text-purple-400">$</span> sudo systemctl status nginx
                </p>
                <p className="text-emerald-400">● nginx.service - A high performance web server</p>
                <p className="text-emerald-400">Loaded: loaded (/lib/systemd/...)</p>
                <p className="text-emerald-400">Active: active (running)</p>
                <p className="text-slate-500 mt-3">
                  <span className="text-purple-400">$</span> docker ps --format json
                </p>
                <p className="text-blue-400">{"[{\"ID\": \"abc123...\", \"Status\": \"Up 2 hours\"}]"}</p>
                <p className="text-slate-500 mt-3">
                  <span className="text-purple-400">$</span>{" "}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <h2 className="text-4xl font-bold text-white text-center mb-16">
          Powerful Features
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            {
              icon: Terminal,
              title: "Command Execution",
              description: "Run bash commands with beautiful output formatting",
            },
            {
              icon: Shield,
              title: "Security First",
              description: "Built-in safety checks and permission management",
            },
            {
              icon: Zap,
              title: "Real-time Monitoring",
              description: "Live system metrics and resource tracking",
            },
            {
              icon: Code2,
              title: "Script Management",
              description: "Create, edit, and run automation scripts",
            },
          ].map((feature, idx) => (
            <div
              key={idx}
              className="bg-slate-900/50 border border-slate-800 rounded-xl p-6 hover:border-purple-500/50 transition-colors"
            >
              <feature.icon className="w-8 h-8 text-purple-400 mb-4" />
              <h3 className="text-white font-semibold mb-2">{feature.title}</h3>
              <p className="text-slate-400 text-sm">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Footer */}
      <footer className="border-t border-slate-800 bg-slate-950/50 backdrop-blur">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex justify-between items-center">
            <p className="text-slate-400 text-sm">
              © 2024 TerminalMaster. All rights reserved.
            </p>
            <div className="flex gap-6">
              <a href="#" className="text-slate-400 hover:text-white transition-colors">
                Privacy
              </a>
              <a href="#" className="text-slate-400 hover:text-white transition-colors">
                Terms
              </a>
              <a href="#" className="text-slate-400 hover:text-white transition-colors">
                Contact
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
