import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Users, FileText, BookOpen, Briefcase, UserPlus } from "lucide-react";
import Layout from "../components/Layout";
import { graduateAPI } from "../services/api";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Button } from "../components/ui/button";

const DashboardPage: React.FC = () => {
  const navigate = useNavigate();
  const [graduateCount, setGraduateCount] = useState<number | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const list = await graduateAPI.search({});
        if (!cancelled) setGraduateCount(Array.isArray(list) ? list.length : 0);
      } catch {
        if (!cancelled) setGraduateCount(null);
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => { cancelled = true; };
  }, []);

  const cards = [
    {
      id: "mezun-listesi",
      title: "Mezun Listesi",
      description: "Mezunları arayın ve detaylarını görüntüleyin",
      icon: Users,
      path: "/mezun-listesi",
      stat: graduateCount != null ? `${graduateCount} mezun` : loading ? "..." : "—",
    },
    {
      id: "mezun-detay",
      title: "Mezun Detay",
      description: "Bir mezun seçerek detay sayfasına gidin",
      icon: Users,
      path: "/mezun-listesi",
      stat: null,
    },
    {
      id: "tezler",
      title: "Tezler",
      description: "Tez kayıtlarını yönetin",
      icon: FileText,
      path: "/tezler",
      stat: null,
    },
    {
      id: "yayinlar",
      title: "Yayınlar",
      description: "Yayın kayıtlarını yönetin",
      icon: BookOpen,
      path: "/yayinlar",
      stat: null,
    },
    {
      id: "is-deneyimi",
      title: "İş Deneyimi",
      description: "İş geçmişi kayıtlarını yönetin",
      icon: Briefcase,
      path: "/is-hayati",
      stat: null,
    },
    {
      id: "mezun-ekle",
      title: "Mezun Ekle",
      description: "Yeni mezun kaydı oluşturun",
      icon: UserPlus,
      path: "/mezun-ekle",
      stat: null,
    },
  ];

  return (
    <Layout selectedMenu="dashboard">
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-semibold text-gray-800">Dashboard</h1>
          <p className="text-gray-600 mt-1">Mezun Yönetim Sistemi ana paneli</p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {cards.map((item) => {
            const Icon = item.icon;
            return (
              <Card
                key={item.id}
                className="cursor-pointer transition-shadow hover:shadow-md"
                onClick={() => navigate(item.path)}
              >
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-base font-medium">{item.title}</CardTitle>
                  <Icon className="h-5 w-5 text-gray-500" />
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-gray-600">{item.description}</p>
                  {item.stat != null && (
                    <p className="text-xs text-gray-500 mt-2">{item.stat}</p>
                  )}
                  <Button variant="ghost" size="sm" className="mt-2 px-0">
                    Git →
                  </Button>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </Layout>
  );
};

export default DashboardPage;
