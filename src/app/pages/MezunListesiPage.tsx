import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Layout from "../components/Layout";
import GraduateSearchForm from "../components/GraduateSearchForm";
import GraduateList from "../components/GraduateList";
import { Graduate, SearchCriteria } from "../types/graduate";
import { graduateAPI } from "../services/api";

const MezunListesiPage: React.FC = () => {
  const navigate = useNavigate();
  const [searchResults, setSearchResults] = useState<Graduate[]>([]);
  const [hasSearched, setHasSearched] = useState<boolean>(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSearch = async (criteria: SearchCriteria) => {
    setLoading(true);
    setError(null);
    try {
      const results = await graduateAPI.search(criteria);
      setSearchResults(results);
      setHasSearched(true);
    } catch (err: any) {
      if (err?.message === "UNAUTHORIZED") {
        navigate("/login", { replace: true });
      } else {
        setError("Arama sırasında hata oluştu.");
      }
    } finally {
      setLoading(false);
    }
  };

  const handleViewDetail = (graduate: Graduate) => {
    navigate(`/mezun-detay/${graduate.id}`);
  };

  return (
    <Layout selectedMenu="mezun-listesi">
      <div className="mb-3">
        <h1 className="text-[#0075C8] mb-1" style={{ fontSize: '16px', fontWeight: '400' }}>
          Mezun Bilgi Sistemi
        </h1>
        <div className="text-xs text-gray-600">
          Ana Görünüm / Akademisyen İşlem Yönetim Paneli / Mezun Bilgi Sistemi
        </div>
      </div>
      <GraduateSearchForm onSearch={handleSearch} />
      {error && (
        <div className="mb-4 bg-red-50 border border-red-200 text-red-600 px-4 py-2 text-sm">
          {error}
        </div>
      )}
      <GraduateList
        graduates={searchResults}
        onViewDetail={handleViewDetail}
        hasSearched={hasSearched}
        loading={loading}
      />
    </Layout>
  );
};

export default MezunListesiPage;
