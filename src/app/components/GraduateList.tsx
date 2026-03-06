import React from "react";
import { Graduate } from "../types/graduate";
import { Button } from "./ui/button";

interface GraduateListProps {
  graduates: Graduate[];
  onViewDetail: (graduate: Graduate) => void;
  hasSearched: boolean;
  loading?: boolean;
}

const GraduateList: React.FC<GraduateListProps> = ({ graduates, onViewDetail, hasSearched, loading }) => {
  return (
    <div className="bg-white" style={{ border: '1px solid #ddd' }}>
      <div className="bg-[#0075C8] text-white px-3 py-2">
        <h2 style={{ fontSize: '14px', fontWeight: '400' }}>Mezun Listesi</h2>
      </div>
      <div className="p-4">
        {loading ? (
          <div className="bg-gray-50 py-12 px-4 text-center">
            <p className="text-gray-500 text-sm">Yükleniyor...</p>
          </div>
        ) : !hasSearched ? (
          <div className="bg-gray-50 py-12 px-4 text-center">
            <p className="text-gray-500 text-sm" style={{ fontWeight: '400' }}>
              Mezun Arama bölümünde arama gerçekleştiriniz.
            </p>
          </div>
        ) : graduates.length === 0 ? (
          <>
            <div className="overflow-x-auto">
              <table className="w-full" style={{ border: '1px solid #ddd' }}>
                <thead>
                  <tr className="bg-gray-100" style={{ fontSize: '12px' }}>
                    <th className="px-3 py-2 text-left text-gray-700" style={{ fontWeight: '400', border: '1px solid #ddd' }}>
                      İşlem
                    </th>
                    <th className="px-3 py-2 text-left text-gray-700" style={{ fontWeight: '400', border: '1px solid #ddd' }}>
                      TCKN
                    </th>
                    <th className="px-3 py-2 text-left text-gray-700" style={{ fontWeight: '400', border: '1px solid #ddd' }}>
                      Adı
                    </th>
                    <th className="px-3 py-2 text-left text-gray-700" style={{ fontWeight: '400', border: '1px solid #ddd' }}>
                      Soyadı
                    </th>
                    <th className="px-3 py-2 text-left text-gray-700" style={{ fontWeight: '400', border: '1px solid #ddd' }}>
                      Telefon
                    </th>
                    <th className="px-3 py-2 text-left text-gray-700" style={{ fontWeight: '400', border: '1px solid #ddd' }}>
                      Linkedin Adresi
                    </th>
                    <th className="px-3 py-2 text-left text-gray-700" style={{ fontWeight: '400', border: '1px solid #ddd' }}>
                      ORCID
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td colSpan={7} className="text-center py-8 text-gray-500 text-sm" style={{ border: '1px solid #ddd' }}>
                      Sonuç bulunamadı.
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full" style={{ border: '1px solid #ddd' }}>
              <thead>
                <tr className="bg-gray-100" style={{ fontSize: '12px' }}>
                  <th className="px-3 py-2 text-left text-gray-700" style={{ fontWeight: '400', border: '1px solid #ddd' }}>
                    İşlem
                  </th>
                  <th className="px-3 py-2 text-left text-gray-700" style={{ fontWeight: '400', border: '1px solid #ddd' }}>
                    TCKN
                  </th>
                  <th className="px-3 py-2 text-left text-gray-700" style={{ fontWeight: '400', border: '1px solid #ddd' }}>
                    Adı
                  </th>
                  <th className="px-3 py-2 text-left text-gray-700" style={{ fontWeight: '400', border: '1px solid #ddd' }}>
                    Soyadı
                  </th>
                  <th className="px-3 py-2 text-left text-gray-700" style={{ fontWeight: '400', border: '1px solid #ddd' }}>
                    Telefon
                  </th>
                  <th className="px-3 py-2 text-left text-gray-700" style={{ fontWeight: '400', border: '1px solid #ddd' }}>
                    Linkedin Adresi
                  </th>
                  <th className="px-3 py-2 text-left text-gray-700" style={{ fontWeight: '400', border: '1px solid #ddd' }}>
                    ORCID
                  </th>
                </tr>
              </thead>
              <tbody>
                {graduates.map((graduate) => (
                  <tr key={graduate.id} className="hover:bg-gray-50">
                    <td className="px-3 py-2" style={{ border: '1px solid #ddd' }}>
                      <Button
                        onClick={() => onViewDetail(graduate)}
                        className="bg-[#0075C8] hover:bg-[#0060a0] text-white h-7 px-4 text-xs rounded-none"
                        style={{ fontWeight: '400' }}
                      >
                        Detay
                      </Button>
                    </td>
                    <td className="px-3 py-2 text-sm" style={{ border: '1px solid #ddd', fontSize: '12px' }}>{graduate.tckn}</td>
                    <td className="px-3 py-2 text-sm" style={{ border: '1px solid #ddd', fontSize: '12px' }}>{graduate.ad}</td>
                    <td className="px-3 py-2 text-sm" style={{ border: '1px solid #ddd', fontSize: '12px' }}>{graduate.soyad}</td>
                    <td className="px-3 py-2 text-sm" style={{ border: '1px solid #ddd', fontSize: '12px' }}>{graduate.telefon}</td>
                    <td className="px-3 py-2 text-sm" style={{ border: '1px solid #ddd', fontSize: '12px' }}>{graduate.linkedinAdresi}</td>
                    <td className="px-3 py-2 text-sm" style={{ border: '1px solid #ddd', fontSize: '12px' }}>{graduate.orcid}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default GraduateList;
