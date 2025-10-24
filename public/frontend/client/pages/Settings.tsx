import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Sidebar } from "@/components/Sidebar";
import {
  Terminal,
  ChevronRight,
  Bell,
  Shield,
  Palette,
  User,
  Database,
  Clock,
  Save,
} from "lucide-react";

export default function Settings() {
  const [activeTab, setActiveTab] = useState("general");
  const [settings, setSettings] = useState({
    serverName: "TerminalMaster",
    timezone: "UTC",
    autoRefresh: true,
    refreshInterval: 30,
    darkMode: true,
    notificationsEnabled: true,
    emailNotifications: false,
  });

  const handleSave = () => {
    alert("Settings saved successfully!");
  };

  const settingsTabs = [
    { id: "general", label: "General", icon: Terminal },
    { id: "notifications", label: "Notifications", icon: Bell },
    { id: "security", label: "Security", icon: Shield },
    { id: "appearance", label: "Appearance", icon: Palette },
    { id: "users", label: "Users", icon: User },
  ];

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
          </div>
        </nav>

        {/* Page Content */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-white mb-2">Settings</h1>
            <p className="text-slate-400">
              Configure your TerminalMaster preferences and system settings
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
            {/* Sidebar Tabs */}
            <div className="lg:col-span-1">
              <div className="bg-slate-900/50 border border-slate-800 rounded-xl overflow-hidden sticky top-24">
                {settingsTabs.map((tab) => {
                  const Icon = tab.icon;
                  const isActive = activeTab === tab.id;

                  return (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id)}
                      className={`w-full text-left px-6 py-4 flex items-center justify-between border-b border-slate-800/50 transition-colors ${
                        isActive
                          ? "bg-purple-600/20 text-purple-400 border-l-2 border-l-purple-600"
                          : "text-slate-400 hover:text-white hover:bg-slate-800/50"
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <Icon className="w-4 h-4" />
                        <span className="text-sm font-medium">{tab.label}</span>
                      </div>
                      {isActive && <ChevronRight className="w-4 h-4" />}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Settings Content */}
            <div className="lg:col-span-3">
              <div className="bg-slate-900/50 border border-slate-800 rounded-xl p-6 space-y-6">
                {/* General Settings */}
                {activeTab === "general" && (
                  <div className="space-y-6">
                    <h2 className="text-xl font-semibold text-white">
                      General Settings
                    </h2>

                    <div>
                      <label className="block text-sm font-medium text-white mb-2">
                        Application Name
                      </label>
                      <input
                        type="text"
                        value={settings.serverName}
                        onChange={(e) =>
                          setSettings({
                            ...settings,
                            serverName: e.target.value,
                          })
                        }
                        className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-2 text-white placeholder-slate-500 focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500"
                      />
                      <p className="text-xs text-slate-500 mt-1">
                        Display name for your management system
                      </p>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-white mb-2">
                        Timezone
                      </label>
                      <select
                        value={settings.timezone}
                        onChange={(e) =>
                          setSettings({
                            ...settings,
                            timezone: e.target.value,
                          })
                        }
                        className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500"
                      >
                        <option>UTC</option>
                        <option>EST (UTC-5)</option>
                        <option>CST (UTC-6)</option>
                        <option>PST (UTC-8)</option>
                        <option>CET (UTC+1)</option>
                        <option>IST (UTC+5:30)</option>
                      </select>
                    </div>

                    <div className="border-t border-slate-800 pt-6">
                      <h3 className="text-sm font-semibold text-white mb-4">
                        Auto-Refresh Settings
                      </h3>
                      <div className="space-y-4">
                        <label className="flex items-center gap-3 cursor-pointer">
                          <input
                            type="checkbox"
                            checked={settings.autoRefresh}
                            onChange={(e) =>
                              setSettings({
                                ...settings,
                                autoRefresh: e.target.checked,
                              })
                            }
                            className="rounded border-slate-700 text-purple-600 focus:ring-purple-500"
                          />
                          <span className="text-white">Enable auto-refresh</span>
                        </label>

                        {settings.autoRefresh && (
                          <div>
                            <label className="block text-sm font-medium text-white mb-2">
                              Refresh Interval (seconds)
                            </label>
                            <input
                              type="number"
                              min="5"
                              max="300"
                              value={settings.refreshInterval}
                              onChange={(e) =>
                                setSettings({
                                  ...settings,
                                  refreshInterval: parseInt(e.target.value),
                                })
                              }
                              className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500"
                            />
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                )}

                {/* Notification Settings */}
                {activeTab === "notifications" && (
                  <div className="space-y-6">
                    <h2 className="text-xl font-semibold text-white">
                      Notification Settings
                    </h2>

                    <div className="space-y-4">
                      <label className="flex items-center gap-3 cursor-pointer p-4 bg-slate-800/50 rounded-lg hover:bg-slate-800">
                        <input
                          type="checkbox"
                          checked={settings.notificationsEnabled}
                          onChange={(e) =>
                            setSettings({
                              ...settings,
                              notificationsEnabled: e.target.checked,
                            })
                          }
                          className="rounded border-slate-700 text-purple-600"
                        />
                        <div>
                          <p className="text-white font-medium">
                            Enable In-App Notifications
                          </p>
                          <p className="text-xs text-slate-400">
                            Receive alerts within the application
                          </p>
                        </div>
                      </label>

                      <label className="flex items-center gap-3 cursor-pointer p-4 bg-slate-800/50 rounded-lg hover:bg-slate-800">
                        <input
                          type="checkbox"
                          checked={settings.emailNotifications}
                          onChange={(e) =>
                            setSettings({
                              ...settings,
                              emailNotifications: e.target.checked,
                            })
                          }
                          className="rounded border-slate-700 text-purple-600"
                        />
                        <div>
                          <p className="text-white font-medium">
                            Email Notifications
                          </p>
                          <p className="text-xs text-slate-400">
                            Receive important alerts via email
                          </p>
                        </div>
                      </label>
                    </div>

                    <div className="border-t border-slate-800 pt-6">
                      <h3 className="text-sm font-semibold text-white mb-4">
                        Alert Types
                      </h3>
                      <div className="space-y-3">
                        {[
                          {
                            name: "Critical Errors",
                            desc: "System failures and critical alerts",
                          },
                          {
                            name: "Resource Warnings",
                            desc: "High CPU, memory, or disk usage",
                          },
                          {
                            name: "Service Changes",
                            desc: "Service restarts and status changes",
                          },
                          {
                            name: "Backup Events",
                            desc: "Backup completion and failures",
                          },
                        ].map((alert) => (
                          <label
                            key={alert.name}
                            className="flex items-center gap-3 cursor-pointer"
                          >
                            <input
                              type="checkbox"
                              defaultChecked
                              className="rounded border-slate-700 text-purple-600"
                            />
                            <div>
                              <p className="text-white text-sm">{alert.name}</p>
                              <p className="text-xs text-slate-400">
                                {alert.desc}
                              </p>
                            </div>
                          </label>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {/* Security Settings */}
                {activeTab === "security" && (
                  <div className="space-y-6">
                    <h2 className="text-xl font-semibold text-white">
                      Security Settings
                    </h2>

                    <div className="bg-slate-800/50 rounded-lg p-4 border border-slate-700">
                      <p className="text-white font-medium mb-2">
                        Two-Factor Authentication
                      </p>
                      <p className="text-sm text-slate-400 mb-4">
                        Add an extra layer of security to your account
                      </p>
                      <Button className="bg-purple-600 hover:bg-purple-700 text-white">
                        Enable 2FA
                      </Button>
                    </div>

                    <div className="bg-slate-800/50 rounded-lg p-4 border border-slate-700">
                      <p className="text-white font-medium mb-2">API Keys</p>
                      <p className="text-sm text-slate-400 mb-4">
                        Manage API keys for programmatic access
                      </p>
                      <Button className="bg-purple-600 hover:bg-purple-700 text-white">
                        Manage API Keys
                      </Button>
                    </div>

                    <div className="bg-slate-800/50 rounded-lg p-4 border border-slate-700">
                      <p className="text-white font-medium mb-2">
                        SSH Key Management
                      </p>
                      <p className="text-sm text-slate-400 mb-4">
                        Add and manage SSH keys for authentication
                      </p>
                      <Button className="bg-purple-600 hover:bg-purple-700 text-white">
                        Manage SSH Keys
                      </Button>
                    </div>
                  </div>
                )}

                {/* Appearance Settings */}
                {activeTab === "appearance" && (
                  <div className="space-y-6">
                    <h2 className="text-xl font-semibold text-white">
                      Appearance Settings
                    </h2>

                    <div>
                      <p className="text-sm font-medium text-white mb-4">
                        Theme
                      </p>
                      <div className="grid grid-cols-2 gap-4">
                        <label className="cursor-pointer">
                          <input
                            type="radio"
                            name="theme"
                            defaultChecked
                            className="sr-only"
                          />
                          <div className="p-4 border-2 border-purple-600 rounded-lg bg-slate-800/50">
                            <p className="text-white font-medium">Dark</p>
                            <p className="text-xs text-slate-400">
                              Dark background with light text
                            </p>
                          </div>
                        </label>
                        <label className="cursor-pointer">
                          <input
                            type="radio"
                            name="theme"
                            className="sr-only"
                          />
                          <div className="p-4 border-2 border-slate-700 rounded-lg bg-slate-800/50 hover:border-slate-600">
                            <p className="text-white font-medium">Light</p>
                            <p className="text-xs text-slate-400">
                              Light background with dark text
                            </p>
                          </div>
                        </label>
                      </div>
                    </div>

                    <div>
                      <p className="text-sm font-medium text-white mb-4">
                        Accent Color
                      </p>
                      <div className="flex gap-3">
                        {[
                          { name: "Purple", color: "bg-purple-600" },
                          { name: "Blue", color: "bg-blue-600" },
                          { name: "Cyan", color: "bg-cyan-600" },
                          { name: "Green", color: "bg-green-600" },
                        ].map((accent) => (
                          <button
                            key={accent.name}
                            className={`w-10 h-10 rounded-lg ${accent.color} hover:opacity-80 transition-opacity`}
                            title={accent.name}
                          />
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {/* Users Settings */}
                {activeTab === "users" && (
                  <div className="space-y-6">
                    <div className="flex justify-between items-center">
                      <h2 className="text-xl font-semibold text-white">
                        User Management
                      </h2>
                      <Button className="bg-purple-600 hover:bg-purple-700 text-white">
                        Add User
                      </Button>
                    </div>

                    <div className="space-y-3">
                      {[
                        {
                          name: "admin",
                          email: "admin@example.com",
                          role: "Administrator",
                        },
                        {
                          name: "operator",
                          email: "operator@example.com",
                          role: "Operator",
                        },
                        {
                          name: "viewer",
                          email: "viewer@example.com",
                          role: "Viewer",
                        },
                      ].map((user) => (
                        <div
                          key={user.name}
                          className="bg-slate-800/50 rounded-lg p-4 flex justify-between items-center"
                        >
                          <div>
                            <p className="text-white font-medium">{user.name}</p>
                            <p className="text-xs text-slate-400">
                              {user.email}
                            </p>
                          </div>
                          <div className="flex items-center gap-3">
                            <span className="text-xs text-slate-400 bg-slate-900 px-2 py-1 rounded">
                              {user.role}
                            </span>
                            <Button
                              size="sm"
                              variant="ghost"
                              className="text-slate-400 hover:text-white"
                            >
                              Edit
                            </Button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Save Button */}
                <div className="border-t border-slate-800 pt-6 flex justify-between items-center">
                  <p className="text-sm text-slate-400">
                    Changes will be applied immediately
                  </p>
                  <Button
                    onClick={handleSave}
                    className="bg-purple-600 hover:bg-purple-700 text-white gap-2"
                  >
                    <Save className="w-4 h-4" />
                    Save Settings
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
