import { useState } from "react";
import {
  Settings as SettingsIcon,
  User,
  Bell,
  Shield,
  Palette,
  Save,
  Mail,
  Lock,
  Globe,
  Moon,
  Sun,
} from "lucide-react";
import PageHeader from "../components/PageHeader";
import Field, { inputClass } from "../components/Field";
import { useAuth } from "../context/AuthContext";
import { useTheme } from "../context/ThemeContext";
import { useLanguage } from "../context/LanguageContext";

export default function Settings() {
  const { user } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const { language, changeLanguage } = useLanguage();
  
  const [activeTab, setActiveTab] = useState("profile");
  const [profile, setProfile] = useState({
    name: user?.name || "",
    email: user?.email || "",
    phone: "",
    timezone: "Africa/Douala",
  });
  const [notifications, setNotifications] = useState({
    email: true,
    push: true,
    flightUpdates: true,
    systemAlerts: false,
  });
  const [security, setSecurity] = useState({
    twoFactor: false,
    sessionTimeout: "30",
  });

  const handleChange = (setter) => (e) => {
    const { name, value, type, checked } = e.target;
    setter((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSave = () => {
    alert("Settings saved successfully!");
  };

  const tabs = [
    { id: "profile", label: "Profile", icon: User },
    { id: "notifications", label: "Notifications", icon: Bell },
    { id: "security", label: "Security", icon: Shield },
    { id: "appearance", label: "Appearance", icon: Palette },
  ];

  return (
    <div>
      <PageHeader
        icon={SettingsIcon}
        title="Settings"
        subtitle="Manage your account settings and preferences."
      />

      <div className="grid gap-6 lg:grid-cols-4">
        {/* Sidebar Tabs */}
        <div className="lg:col-span-1">
          <div className="rounded-2xl border border-slate-100 bg-white p-2 shadow-sm">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition ${
                    activeTab === tab.id
                      ? "bg-blue-50 text-blue-600"
                      : "text-slate-600 hover:bg-slate-50"
                  }`}
                >
                  <Icon size={20} />
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Content Area */}
        <div className="lg:col-span-3">
          <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
            {/* Appearance Tab */}
            {activeTab === "appearance" && (
              <div>
                <h2 className="mb-6 text-xl font-bold text-slate-900">
                  Appearance Settings
                </h2>
                <div className="space-y-6">
                  <Field label="Theme">
                    <div className="grid grid-cols-2 gap-3">
                      <button
                        onClick={() => theme === "dark" && toggleTheme()}
                        className={`flex items-center gap-3 rounded-lg border-2 p-4 transition ${
                          theme === "light"
                            ? "border-blue-600 bg-blue-50"
                            : "border-slate-200 hover:border-slate-300"
                        }`}
                      >
                        <Sun size={24} className="text-amber-500" />
                        <div className="text-left">
                          <p className="font-semibold">Light Mode</p>
                          <p className="text-xs text-slate-500">
                            Bright and clean
                          </p>
                        </div>
                      </button>
                      <button
                        onClick={() => theme === "light" && toggleTheme()}
                        className={`flex items-center gap-3 rounded-lg border-2 p-4 transition ${
                          theme === "dark"
                            ? "border-blue-600 bg-blue-50"
                            : "border-slate-200 hover:border-slate-300"
                        }`}
                      >
                        <Moon size={24} className="text-slate-700" />
                        <div className="text-left">
                          <p className="font-semibold">Dark Mode</p>
                          <p className="text-xs text-slate-500">
                            Easy on the eyes
                          </p>
                        </div>
                      </button>
                    </div>
                  </Field>
                  <Field label="Language">
                    <div className="grid grid-cols-2 gap-3">
                      <button
                        onClick={() => changeLanguage("en")}
                        className={`flex items-center gap-3 rounded-lg border-2 p-4 transition ${
                          language === "en"
                            ? "border-blue-600 bg-blue-50"
                            : "border-slate-200 hover:border-slate-300"
                        }`}
                      >
                        <Globe size={24} className="text-blue-600" />
                        <div className="text-left">
                          <p className="font-semibold">English</p>
                          <p className="text-xs text-slate-500">
                            United States
                          </p>
                        </div>
                      </button>
                      <button
                        onClick={() => changeLanguage("fr")}
                        className={`flex items-center gap-3 rounded-lg border-2 p-4 transition ${
                          language === "fr"
                            ? "border-blue-600 bg-blue-50"
                            : "border-slate-200 hover:border-slate-300"
                        }`}
                      >
                        <Globe size={24} className="text-blue-600" />
                        <div className="text-left">
                          <p className="font-semibold">Français</p>
                          <p className="text-xs text-slate-500">France</p>
                        </div>
                      </button>
                    </div>
                  </Field>
                </div>
              </div>
            )}

            {/* Other tabs remain the same... */}
            {activeTab === "profile" && (
              <div>
                <h2 className="mb-6 text-xl font-bold text-slate-900">
                  Profile Settings
                </h2>
                <div className="space-y-5">
                  <Field label="Full Name" required>
                    <input
                      name="name"
                      value={profile.name}
                      onChange={handleChange(setProfile)}
                      placeholder="Your full name"
                      className={inputClass}
                    />
                  </Field>
                  <Field label="Email Address" required>
                    <div className="relative">
                      <Mail
                        size={18}
                        className="absolute left-3 top-3 text-slate-400"
                      />
                      <input
                        name="email"
                        type="email"
                        value={profile.email}
                        onChange={handleChange(setProfile)}
                        placeholder="your@email.com"
                        className={`${inputClass} pl-10`}
                      />
                    </div>
                  </Field>
                  <Field label="Phone Number">
                    <input
                      name="phone"
                      type="tel"
                      value={profile.phone}
                      onChange={handleChange(setProfile)}
                      placeholder="+237 6XX XXX XXX"
                      className={inputClass}
                    />
                  </Field>
                  <Field label="Timezone">
                    <select
                      name="timezone"
                      value={profile.timezone}
                      onChange={handleChange(setProfile)}
                      className={inputClass}
                    >
                      <option value="Africa/Douala">Africa/Douala (GMT+1)</option>
                      <option value="Europe/Paris">Europe/Paris (GMT+1)</option>
                      <option value="America/New_York">
                        America/New York (GMT-5)
                      </option>
                      <option value="Asia/Dubai">Asia/Dubai (GMT+4)</option>
                    </select>
                  </Field>
                </div>
              </div>
            )}

            {activeTab === "notifications" && (
              <div>
                <h2 className="mb-6 text-xl font-bold text-slate-900">
                  Notification Preferences
                </h2>
                <div className="space-y-4">
                  {[
                    { name: "email", label: "Email Notifications", desc: "Receive notifications via email" },
                    { name: "push", label: "Push Notifications", desc: "Receive push notifications in browser" },
                    { name: "flightUpdates", label: "Flight Updates", desc: "Get notified about flight status changes" },
                    { name: "systemAlerts", label: "System Alerts", desc: "Receive system maintenance and update alerts" },
                  ].map((item) => (
                    <label
                      key={item.name}
                      className="flex items-center justify-between rounded-lg border border-slate-200 p-4"
                    >
                      <div>
                        <p className="font-semibold text-slate-900">
                          {item.label}
                        </p>
                        <p className="text-sm text-slate-500">{item.desc}</p>
                      </div>
                      <input
                        type="checkbox"
                        name={item.name}
                        checked={notifications[item.name]}
                        onChange={handleChange(setNotifications)}
                        className="h-5 w-5 rounded border-slate-300 text-blue-600"
                      />
                    </label>
                  ))}
                </div>
              </div>
            )}

            {activeTab === "security" && (
              <div>
                <h2 className="mb-6 text-xl font-bold text-slate-900">
                  Security Settings
                </h2>
                <div className="space-y-5">
                  <label className="flex items-center justify-between rounded-lg border border-slate-200 p-4">
                    <div>
                      <p className="font-semibold text-slate-900">
                        Two-Factor Authentication
                      </p>
                      <p className="text-sm text-slate-500">
                        Add an extra layer of security to your account
                      </p>
                    </div>
                    <input
                      type="checkbox"
                      name="twoFactor"
                      checked={security.twoFactor}
                      onChange={handleChange(setSecurity)}
                      className="h-5 w-5 rounded border-slate-300 text-blue-600"
                    />
                  </label>
                  <Field label="Session Timeout (minutes)">
                    <select
                      name="sessionTimeout"
                      value={security.sessionTimeout}
                      onChange={handleChange(setSecurity)}
                      className={inputClass}
                    >
                      <option value="15">15 minutes</option>
                      <option value="30">30 minutes</option>
                      <option value="60">1 hour</option>
                      <option value="120">2 hours</option>
                    </select>
                  </Field>
                  <div className="rounded-lg border border-slate-200 p-4">
                    <p className="mb-3 font-semibold text-slate-900">
                      Change Password
                    </p>
                    <div className="space-y-3">
                      <input
                        type="password"
                        placeholder="Current password"
                        className={inputClass}
                      />
                      <input
                        type="password"
                        placeholder="New password"
                        className={inputClass}
                      />
                      <input
                        type="password"
                        placeholder="Confirm new password"
                        className={inputClass}
                      />
                      <button className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700">
                        Update Password
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Save Button */}
            <div className="mt-6 flex justify-end border-t border-slate-100 pt-5">
              <button
                onClick={handleSave}
                className="flex items-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-700"
              >
                <Save size={16} /> Save Changes
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}