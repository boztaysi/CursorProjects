import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Input } from "../components/ui/input";
import { Button } from "../components/ui/button";
import { Label } from "../components/ui/label";
import { Lock, User } from "lucide-react";
import { authAPI } from "../services/api";

const LoginPage: React.FC = () => {
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (!username.trim() || !password) {
      setError("Lütfen kullanıcı adı ve şifre giriniz.");
      return;
    }
    setLoading(true);
    try {
      const res = await authAPI.login(username.trim(), password);
      localStorage.setItem("authToken", res.token);
      localStorage.setItem("isAuthenticated", "true");
      localStorage.setItem("username", res.user?.username ?? username);
      navigate("/dashboard");
    } catch (err: any) {
      if (err?.message === "UNAUTHORIZED") {
        setError("Kullanıcı adı veya şifre hatalı.");
      } else {
        setError("Bağlantı hatası. Lütfen backend'in çalıştığından emin olun.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-200 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Logo/Header */}
        <div className="text-center mb-6">
          <div className="bg-[#1e3a5f] text-white py-6 px-4" style={{ border: '1px solid #ddd' }}>
            <h1 className="text-2xl mb-2" style={{ fontWeight: '400' }}>
              Mezun Bilgi Sistemi
            </h1>
            <p className="text-sm text-gray-300">Üniversite Mezun Yönetim Platformu</p>
          </div>
        </div>

        {/* Login Form */}
        <div className="bg-white" style={{ border: '1px solid #ddd' }}>
          <div className="bg-[#0075C8] text-white px-4 py-3">
            <h2 style={{ fontSize: '16px', fontWeight: '400' }}>
              Giriş Yap
            </h2>
          </div>

          <form onSubmit={handleLogin} className="p-6 space-y-4">
            {error && (
              <div className="bg-red-50 border border-red-200 text-red-600 px-4 py-2 text-sm rounded-none">
                {error}
              </div>
            )}

            <div>
              <Label htmlFor="username" className="text-sm text-gray-700 mb-2 block" style={{ fontWeight: '400' }}>
                Kullanıcı Adı
              </Label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
                <Input
                  id="username"
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="h-10 pl-10 text-sm border-gray-300 rounded-none"
                  placeholder="Kullanıcı adınızı giriniz"
                  required
                />
              </div>
            </div>

            <div>
              <Label htmlFor="password" className="text-sm text-gray-700 mb-2 block" style={{ fontWeight: '400' }}>
                Şifre
              </Label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
                <Input
                  id="password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="h-10 pl-10 text-sm border-gray-300 rounded-none"
                  placeholder="Şifrenizi giriniz"
                  required
                />
              </div>
            </div>

            <div className="pt-2">
              <Button
                type="submit"
                disabled={loading}
                className="w-full bg-[#0075C8] hover:bg-[#0060a0] text-white h-10 text-sm rounded-none"
                style={{ fontWeight: '400' }}
              >
                {loading ? "Giriş yapılıyor..." : "Giriş Yap"}
              </Button>
            </div>

            <div className="text-center pt-2">
              <a href="#" className="text-xs text-[#0075C8] hover:underline">
                Şifremi Unuttum
              </a>
            </div>
          </form>
        </div>

        <div className="text-center mt-4 text-xs text-gray-600">
          © 2026 Üniversite Mezun Yönetim Sistemi
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
