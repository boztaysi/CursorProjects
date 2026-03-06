import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import Layout from "../components/Layout";
import GraduateDetail from "../components/GraduateDetail";
import { graduateAPI } from "../services/api";
import { Graduate } from "../types/graduate";

const MezunDetayPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [graduate, setGraduate] = useState<Graduate | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!id) return;
    let cancelled = false;
    setLoading(true);
    setError(null);
    graduateAPI
      .getById(Number(id))
      .then((data) => {
        if (!cancelled) setGraduate(data);
      })
      .catch((err: any) => {
        if (!cancelled) {
          if (err?.message === "UNAUTHORIZED") navigate("/login", { replace: true });
          else setError("Mezun yüklenemedi.");
        }
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [id, navigate]);

  const handleBack = () => {
    navigate("/mezun-listesi");
  };

  if (loading) {
    return (
      <Layout selectedMenu="mezun-listesi">
        <div className="text-center py-12 text-gray-600">Yükleniyor...</div>
      </Layout>
    );
  }

  if (error || !graduate) {
    return (
      <Layout selectedMenu="mezun-listesi">
        <div className="text-center py-12">
          <p className="text-gray-600 mb-4">{error || "Mezun bulunamadı."}</p>
          <button onClick={handleBack} className="text-[#0075C8] hover:underline">
            Mezun Listesine Dön
          </button>
        </div>
      </Layout>
    );
  }

  return (
    <Layout selectedMenu="mezun-listesi">
      <GraduateDetail graduate={graduate} onBack={handleBack} />
    </Layout>
  );
};

export default MezunDetayPage;
