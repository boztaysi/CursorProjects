import React, { useState } from "react";
import { Graduate } from "../types/graduate";
import { Button } from "./ui/button";

interface GraduateDetailProps {
  graduate: Graduate;
  onBack: () => void;
}

type TabType = "genel" | "tezler" | "yayinlar" | "isHayati";

const GraduateDetail: React.FC<GraduateDetailProps> = ({ graduate, onBack }) => {
  const [activeTab, setActiveTab] = useState<TabType>("genel");
  
  return (
    <div className="bg-white rounded-lg shadow">
      <div className="bg-[#0075C8] text-white px-6 py-4">
        <h1 className="text-xl font-medium">
          Mezun Detay - {graduate.ad} {graduate.soyad}
        </h1>
        <div className="text-sm mt-2 opacity-90">
          Ana Görünüm / Akademisyen Yönetim Paneli / Mezun Yönetimi / Mezun Detay - {graduate.ad} {graduate.soyad}
        </div>
      </div>

      <div className="p-6">
        <Button
          onClick={onBack}
          className="mb-6 bg-gray-600 hover:bg-gray-700 text-white"
        >
          Geri Dön
        </Button>

        {/* Kişisel Bilgiler Panel */}
        <div className="bg-white rounded border border-gray-300 mb-6">
          <div className="bg-[#0075C8] text-white px-4 py-3 rounded-t">
            <h3 className="text-base font-medium">Kişisel Bilgiler</h3>
          </div>
          <div className="p-6">
            <div className="grid grid-cols-12 gap-6">
              {/* Fotoğraf - 2 kolon */}
              <div className="col-span-2">
                <img
                  src={graduate.foto || "https://via.placeholder.com/150"}
                  alt={`${graduate.ad} ${graduate.soyad}`}
                  className="w-full max-w-[150px] object-cover"
                />
              </div>
              
              {/* Sol Kolon - 5 kolon */}
              <div className="col-span-5 space-y-3">
                <div>
                  <label className="block text-sm text-gray-600 mb-1">Öğrenci No</label>
                  <div className="text-sm bg-gray-50 border border-gray-300 rounded px-3 py-2">
                    {graduate.ogrenciNo}
                  </div>
                </div>
                <div>
                  <label className="block text-sm text-gray-600 mb-1">Adı</label>
                  <div className="text-sm bg-gray-50 border border-gray-300 rounded px-3 py-2">
                    {graduate.ad}
                  </div>
                </div>
                <div>
                  <label className="block text-sm text-gray-600 mb-1">Cinsiyet</label>
                  <div className="text-sm bg-gray-50 border border-gray-300 rounded px-3 py-2">
                    {graduate.cinsiyet}
                  </div>
                </div>
                <div>
                  <label className="block text-sm text-gray-600 mb-1">Uyruk</label>
                  <div className="text-sm bg-gray-50 border border-gray-300 rounded px-3 py-2">
                    {graduate.uyruk}
                  </div>
                </div>
              </div>
              
              {/* Sağ Kolon - 5 kolon */}
              <div className="col-span-5 space-y-3">
                <div>
                  <label className="block text-sm text-gray-600 mb-1">TC Kimlik No</label>
                  <div className="text-sm bg-gray-50 border border-gray-300 rounded px-3 py-2">
                    {graduate.tckn}
                  </div>
                </div>
                <div>
                  <label className="block text-sm text-gray-600 mb-1">Soyadı</label>
                  <div className="text-sm bg-gray-50 border border-gray-300 rounded px-3 py-2">
                    {graduate.soyad}
                  </div>
                </div>
                <div>
                  <label className="block text-sm text-gray-600 mb-1">Doğum Tarihi</label>
                  <div className="text-sm bg-gray-50 border border-gray-300 rounded px-3 py-2">
                    {graduate.dogumTarihi}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="border-b border-gray-300">
          <div className="flex">
            <button
              onClick={() => setActiveTab("genel")}
              className={`px-6 py-3 text-sm font-medium border-b-3 transition-colors ${
                activeTab === "genel"
                  ? "bg-[#0075C8] text-white border-[#0075C8]"
                  : "bg-[#e8f4ff] text-gray-700 border-transparent hover:bg-[#d0e8ff]"
              }`}
            >
              Genel Bilgiler
            </button>
            <button
              onClick={() => setActiveTab("tezler")}
              className={`px-6 py-3 text-sm font-medium border-b-3 transition-colors ${
                activeTab === "tezler"
                  ? "bg-[#0075C8] text-white border-[#0075C8]"
                  : "bg-[#e8f4ff] text-gray-700 border-transparent hover:bg-[#d0e8ff]"
              }`}
            >
              Tezler
            </button>
            <button
              onClick={() => setActiveTab("yayinlar")}
              className={`px-6 py-3 text-sm font-medium border-b-3 transition-colors ${
                activeTab === "yayinlar"
                  ? "bg-[#0075C8] text-white border-[#0075C8]"
                  : "bg-[#e8f4ff] text-gray-700 border-transparent hover:bg-[#d0e8ff]"
              }`}
            >
              Yayınlar
            </button>
            <button
              onClick={() => setActiveTab("isHayati")}
              className={`px-6 py-3 text-sm font-medium border-b-3 transition-colors ${
                activeTab === "isHayati"
                  ? "bg-[#0075C8] text-white border-[#0075C8]"
                  : "bg-[#e8f4ff] text-gray-700 border-transparent hover:bg-[#d0e8ff]"
              }`}
            >
              İş Hayatı
            </button>
          </div>
        </div>

        {/* Tab Content */}
        <div className="mt-6">
          {activeTab === "genel" && (
            <>
              {/* Program Bilgileri */}
              <div className="bg-white rounded border border-gray-300 mb-6">
                <div className="bg-[#0075C8] text-white px-4 py-3 rounded-t">
                  <h3 className="text-base font-medium">Program Bilgileri</h3>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="bg-[#666666] text-white">
                        <th className="px-4 py-2 text-left text-sm font-medium">Birim</th>
                        <th className="px-4 py-2 text-left text-sm font-medium">Bölüm</th>
                        <th className="px-4 py-2 text-left text-sm font-medium">Program</th>
                        <th className="px-4 py-2 text-left text-sm font-medium">Seviyesi</th>
                        <th className="px-4 py-2 text-left text-sm font-medium">Kayıt Tarihi</th>
                        <th className="px-4 py-2 text-left text-sm font-medium">Mezuniyet Tarihi</th>
                        <th className="px-4 py-2 text-left text-sm font-medium">Tez Danışmanı</th>
                      </tr>
                    </thead>
                    <tbody>
                      {graduate.programBilgileri.map((program, index) => (
                        <tr key={index} className={index % 2 === 0 ? "bg-white" : "bg-gray-50"}>
                          <td className="px-4 py-3 text-sm border-b border-gray-200">{program.birim}</td>
                          <td className="px-4 py-3 text-sm border-b border-gray-200">{program.bolum}</td>
                          <td className="px-4 py-3 text-sm border-b border-gray-200">{program.program}</td>
                          <td className="px-4 py-3 text-sm border-b border-gray-200">{program.seviyesi}</td>
                          <td className="px-4 py-3 text-sm border-b border-gray-200">{program.kayitTarihi}</td>
                          <td className="px-4 py-3 text-sm border-b border-gray-200">{program.mezuniyetTarihi}</td>
                          <td className="px-4 py-3 text-sm border-b border-gray-200">{program.tezDanisman}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Çalışma Durumu */}
              <div className="bg-white rounded border border-gray-300">
                <div className="bg-[#0075C8] text-white px-4 py-3 rounded-t">
                  <h3 className="text-base font-medium">Çalışma Durumu</h3>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="bg-[#666666] text-white">
                        <th className="px-4 py-2 text-left text-sm font-medium">Pozisyon</th>
                        <th className="px-4 py-2 text-left text-sm font-medium">Kurum</th>
                        <th className="px-4 py-2 text-left text-sm font-medium">Çalışma Tipi</th>
                        <th className="px-4 py-2 text-left text-sm font-medium">Başlangıç</th>
                        <th className="px-4 py-2 text-left text-sm font-medium">Bitiş</th>
                      </tr>
                    </thead>
                    <tbody>
                      {graduate.calismaDurumu.map((calisma, index) => (
                        <tr key={index} className={index % 2 === 0 ? "bg-white" : "bg-gray-50"}>
                          <td className="px-4 py-3 text-sm border-b border-gray-200">{calisma.pozisyon}</td>
                          <td className="px-4 py-3 text-sm border-b border-gray-200">{calisma.kurum}</td>
                          <td className="px-4 py-3 text-sm border-b border-gray-200">{calisma.calismaTipi}</td>
                          <td className="px-4 py-3 text-sm border-b border-gray-200">{calisma.baslangic}</td>
                          <td className="px-4 py-3 text-sm border-b border-gray-200">{calisma.bitis}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </>
          )}

          {activeTab === "tezler" && (
            <div className="bg-white rounded border border-gray-300">
              <div className="bg-[#0075C8] text-white px-4 py-3 rounded-t">
                <h3 className="text-base font-medium">Tezler</h3>
              </div>
              {graduate.tezler.length === 0 ? (
                <div className="p-6 text-center text-gray-500">
                  Bu mezuna ait tez kaydı bulunmamaktadır.
                </div>
              ) : (
                <div className="p-6">
                  {graduate.tezler.map((tez, index) => (
                    <div
                      key={index}
                      className={`border border-gray-200 rounded p-5 ${
                        index > 0 ? "mt-4" : ""
                      }`}
                    >
                      <div className="grid grid-cols-2 gap-x-8 gap-y-4">
                        <div>
                          <label className="block text-sm text-gray-600 mb-1">Üniversite</label>
                          <div className="text-sm">{tez.universite}</div>
                        </div>
                        <div>
                          <label className="block text-sm text-gray-600 mb-1">Enstitü</label>
                          <div className="text-sm">{tez.enstitu}</div>
                        </div>
                        <div>
                          <label className="block text-sm text-gray-600 mb-1">Anabilim Dalı</label>
                          <div className="text-sm">{tez.anabilimDali}</div>
                        </div>
                        <div>
                          <label className="block text-sm text-gray-600 mb-1">Program</label>
                          <div className="text-sm">{tez.program}</div>
                        </div>
                        <div>
                          <label className="block text-sm text-gray-600 mb-1">Tez No</label>
                          <div className="text-sm">{tez.tezNo}</div>
                        </div>
                        <div>
                          <label className="block text-sm text-gray-600 mb-1">Yıl</label>
                          <div className="text-sm">{tez.yil}</div>
                        </div>
                        <div>
                          <label className="block text-sm text-gray-600 mb-1">Tez Türü</label>
                          <div className="text-sm">{tez.tezTuru}</div>
                        </div>
                        <div>
                          <label className="block text-sm text-gray-600 mb-1">Dili</label>
                          <div className="text-sm">{tez.dili}</div>
                        </div>
                        <div>
                          <label className="block text-sm text-gray-600 mb-1">Danışmanı</label>
                          <div className="text-sm">{tez.danisman}</div>
                        </div>
                        <div>
                          <label className="block text-sm text-gray-600 mb-1">Eş Danışmanı</label>
                          <div className="text-sm">{tez.esDanisman || "--"}</div>
                        </div>
                        <div>
                          <label className="block text-sm text-gray-600 mb-1">Tez Türkçe Adı</label>
                          <div className="text-sm">{tez.tezTurkceAdi}</div>
                        </div>
                        <div>
                          <label className="block text-sm text-gray-600 mb-1">Tez İngilizce Adı</label>
                          <div className="text-sm">{tez.tezIngilizceAdi}</div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {activeTab === "yayinlar" && (
            <div className="bg-white rounded border border-gray-300">
              <div className="bg-[#0075C8] text-white px-4 py-3 rounded-t flex items-center justify-between">
                <h3 className="text-base font-medium">Yayınlar</h3>
                {graduate.yayinlar.length > 0 && (
                  <span className="text-sm">
                    {graduate.yayinlar.length} yayın bulundu
                  </span>
                )}
              </div>
              {graduate.yayinlar.length === 0 ? (
                <div className="p-6 text-center text-gray-500">
                  Bu mezuna ait yayın kaydı bulunmamaktadır.
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="bg-gray-50 border-b border-gray-200">
                        <th className="px-4 py-3 text-left text-xs font-medium text-gray-600 uppercase tracking-wider w-[5%]">
                          #
                        </th>
                        <th className="px-4 py-3 text-left text-xs font-medium text-gray-600 uppercase tracking-wider w-[40%]">
                          Yayın Başlığı
                        </th>
                        <th className="px-4 py-3 text-left text-xs font-medium text-gray-600 uppercase tracking-wider w-[20%]">
                          Yazarlar
                        </th>
                        <th className="px-4 py-3 text-left text-xs font-medium text-gray-600 uppercase tracking-wider w-[25%]">
                          Kaynak
                        </th>
                        <th className="px-4 py-3 text-left text-xs font-medium text-gray-600 uppercase tracking-wider w-[5%]">
                          Yıl
                        </th>
                        <th className="px-4 py-3 text-left text-xs font-medium text-gray-600 uppercase tracking-wider w-[5%]">
                          Atıf
                        </th>
                      </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                      {graduate.yayinlar.map((yayin, index) => (
                        <tr key={index} className="hover:bg-gray-50">
                          <td className="px-4 py-4 text-sm text-gray-500">
                            {index + 1}
                          </td>
                          <td className="px-4 py-4">
                            <div className="text-xs text-gray-500 mb-1">
                              {yayin.tip}
                            </div>
                            <div className="text-sm font-medium text-gray-900">
                              {yayin.baslik}
                            </div>
                          </td>
                          <td className="px-4 py-4 text-sm text-gray-700">
                            {yayin.authors}
                          </td>
                          <td className="px-4 py-4 text-sm text-gray-600">
                            {yayin.source}
                          </td>
                          <td className="px-4 py-4 text-sm text-gray-900">
                            {yayin.year}
                          </td>
                          <td className="px-4 py-4 text-sm text-center">
                            <span className="text-gray-900 font-medium">
                              {yayin.citation}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          )}

          {activeTab === "isHayati" && (
            <div className="bg-white rounded border border-gray-300">
              <div className="bg-[#0075C8] text-white px-4 py-3 rounded-t">
                <h3 className="text-base font-medium">İş Hayatı</h3>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="bg-[#666666] text-white">
                      <th className="px-4 py-2 text-left text-sm font-medium">Pozisyon</th>
                      <th className="px-4 py-2 text-left text-sm font-medium">Kurum</th>
                      <th className="px-4 py-2 text-left text-sm font-medium">Çalışma Tipi</th>
                      <th className="px-4 py-2 text-left text-sm font-medium">Başlangıç</th>
                      <th className="px-4 py-2 text-left text-sm font-medium">Bitiş</th>
                    </tr>
                  </thead>
                  <tbody>
                    {graduate.calismaDurumu.map((calisma, index) => (
                      <tr key={index} className={index % 2 === 0 ? "bg-white" : "bg-gray-50"}>
                        <td className="px-4 py-3 text-sm border-b border-gray-200">{calisma.pozisyon}</td>
                        <td className="px-4 py-3 text-sm border-b border-gray-200">{calisma.kurum}</td>
                        <td className="px-4 py-3 text-sm border-b border-gray-200">{calisma.calismaTipi}</td>
                        <td className="px-4 py-3 text-sm border-b border-gray-200">{calisma.baslangic}</td>
                        <td className="px-4 py-3 text-sm border-b border-gray-200">{calisma.bitis}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default GraduateDetail;
