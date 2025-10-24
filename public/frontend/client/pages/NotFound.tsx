import { useLocation } from "react-router-dom";
import { useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Terminal, Home } from "lucide-react";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error(
      "404 Error: User attempted to access non-existent route:",
      location.pathname,
    );
  }, [location.pathname]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-purple-900 to-slate-950">
      {/* Navigation */}
      <nav className="border-b border-slate-800 bg-slate-950/50 backdrop-blur">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center">
          <div className="flex items-center gap-2">
            <Terminal className="w-6 h-6 text-purple-500" />
            <span className="text-lg font-bold text-white">TerminalMaster</span>
          </div>
        </div>
      </nav>

      <div className="min-h-[calc(100vh-64px)] flex items-center justify-center">
        <div className="text-center space-y-6">
          <div className="space-y-2">
            <p className="text-purple-400 text-lg font-semibold">Error 404</p>
            <h1 className="text-5xl font-bold text-white">Page Not Found</h1>
          </div>
          <p className="text-slate-400 text-lg max-w-md mx-auto">
            The page you're looking for doesn't exist. Let me help you get back on track.
          </p>
          <div className="flex gap-4 justify-center">
            <Button
              onClick={() => (window.location.href = "/")}
              className="bg-purple-600 hover:bg-purple-700 text-white gap-2"
            >
              <Home className="w-4 h-4" />
              Return to Home
            </Button>
            <Button
              onClick={() => (window.location.href = "/dashboard")}
              variant="outline"
              className="border-slate-700 text-white hover:bg-slate-800 gap-2"
            >
              <Terminal className="w-4 h-4" />
              Go to Dashboard
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NotFound;
