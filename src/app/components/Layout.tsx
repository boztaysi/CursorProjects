import React from "react";
import { useNavigate } from "react-router-dom";
import { User, Home, UserPlus, BookMarked, FileSpreadsheet, Briefcase, LogOut } from "lucide-react";

interface LayoutProps {
  children: React.ReactNode;
  selectedMenu: string;
}

const Layout: React.FC<LayoutProps> = ({ children, selectedMenu }) => {
  const navigate = useNavigate();
  const username = localStorage.getItem("username") || "Kullanıcı Adı";

  const handleLogout = () => {
    localStorage.removeItem("isAuthenticated");
    localStorage.removeItem("username");
    navigate("/login");
  };

  const handleMenuClick = (menuId: string) => {
    switch (menuId) {
      case "dashboard":
        navigate("/dashboard");
        break;
      case "mezun-listesi":
        navigate("/mezun-listesi");
        break;
      case "mezun-ekle":
        navigate("/mezun-ekle");
        break;
      case "tezler":
        navigate("/tezler");
        break;
      case "yayinlar":
        navigate("/yayinlar");
        break;
      case "is-deneyimi":
        navigate("/is-hayati");
        break;
      default:
        break;
    }
  };

  const menuItems = [
    { id: "dashboard", label: "Dashboard", icon: Home },
    { id: "mezun-listesi", label: "Mezun Listesi", icon: User },
    { id: "mezun-ekle", label: "Mezun Ekle", icon: UserPlus },
    { id: "tezler", label: "Tezler", icon: BookMarked },
    { id: "yayinlar", label: "Yayınlar", icon: FileSpreadsheet },
    { id: "is-deneyimi", label: "İş Deneyimi", icon: Briefcase },
  ];

  return (
    <div className="flex h-screen bg-gray-200">
      {/* Sol Menü */}
      <div className="w-[200px] bg-[#1e3a5f] text-white flex flex-col">
        {/* Kullanıcı Adı - Üst Kısım */}
        <div className="p-4 flex items-center gap-3 border-b border-[#2c4a6f]">
          <div className="w-10 h-10 rounded-full bg-gray-400 flex items-center justify-center">
            <User size={24} className="text-gray-600" />
          </div>
          <span className="text-sm font-medium">{username}</span>
        </div>

        {/* React Admin Panel - Menü */}
        <nav className="flex-1 py-4 overflow-y-auto">
          <div className="px-4 py-2 text-xs text-gray-400 uppercase tracking-wider">
            Admin Panel
          </div>
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isSelected = selectedMenu === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleMenuClick(item.id)}
                className={`w-full px-4 py-3 flex items-center gap-3 text-left text-sm transition-colors ${
                  isSelected
                    ? "bg-gray-400 text-gray-800"
                    : "text-white hover:bg-[#2c4a6f]"
                }`}
              >
                <Icon size={18} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>
      </div>

      {/* Ana İçerik Alanı */}
      <div className="flex-1 flex flex-col">
        {/* Üst Header */}
        <div className="h-[60px] bg-white shadow-sm flex items-center justify-end px-6 gap-4">
          <div className="flex items-center gap-2 text-sm text-gray-600">
            <span>Türkçe</span>
          </div>
          <div className="flex items-center gap-2">
            <User size={20} className="text-gray-600" />
            <span className="text-sm text-gray-700">{username}</span>
          </div>
          <button
            onClick={handleLogout}
            className="flex items-center gap-2 px-3 py-2 text-sm text-gray-700 hover:bg-gray-100 transition-colors rounded"
            title="Çıkış Yap"
          >
            <LogOut size={18} />
            <span>Çıkış</span>
          </button>
        </div>

        {/* İçerik */}
        <div className="flex-1 overflow-auto p-6">
          {children}
        </div>
      </div>
    </div>
  );
};

export default Layout;
