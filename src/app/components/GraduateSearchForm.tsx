import React, { useState } from "react";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Button } from "./ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { SearchCriteria } from "../types/graduate";

interface GraduateSearchFormProps {
  onSearch: (criteria: SearchCriteria) => void;
}

const GraduateSearchForm: React.FC<GraduateSearchFormProps> = ({ onSearch }) => {
  const [searchCriteria, setSearchCriteria] = useState<SearchCriteria>({
    ogrenciNo: "",
    program: "",
    anabilimDali: "",
    ad: "",
    soyad: "",
    tcKimlikNo: "",
  });

  const handleInputChange = (field: keyof SearchCriteria, value: string) => {
    setSearchCriteria((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleSearch = () => {
    onSearch(searchCriteria);
  };

  return (
    <div className="bg-white mb-4" style={{ border: '1px solid #ddd' }}>
      <div className="bg-[#0075C8] text-white px-3 py-2">
        <h2 style={{ fontSize: '14px', fontWeight: '400' }}>Mezun Arama</h2>
      </div>
      <div className="p-4 bg-gray-50">
        <div className="grid grid-cols-2 gap-x-8 gap-y-3">
          <div>
            <Label htmlFor="ogrenciNo" className="text-xs text-gray-700 mb-1 block" style={{ fontWeight: '400' }}>
              Öğrenci No
            </Label>
            <Input
              id="ogrenciNo"
              value={searchCriteria.ogrenciNo}
              onChange={(e) => handleInputChange("ogrenciNo", e.target.value)}
              className="h-8 text-sm border-gray-300 rounded-none"
            />
          </div>

          <div>
            <Label htmlFor="ad" className="text-xs text-gray-700 mb-1 block" style={{ fontWeight: '400' }}>
              Adı
            </Label>
            <Input
              id="ad"
              value={searchCriteria.ad}
              onChange={(e) => handleInputChange("ad", e.target.value)}
              className="h-8 text-sm border-gray-300 rounded-none"
            />
          </div>

          <div>
            <Label htmlFor="program" className="text-xs text-gray-700 mb-1 block" style={{ fontWeight: '400' }}>
              Program
            </Label>
            <Select
              value={searchCriteria.program || undefined}
              onValueChange={(value) => handleInputChange("program", value === "all" ? "" : value)}
            >
              <SelectTrigger className="h-8 text-sm border-gray-300 rounded-none">
                <SelectValue placeholder="Seçiniz" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Tümü</SelectItem>
                <SelectItem value="Endüstri Mühendisliği">Endüstri Mühendisliği</SelectItem>
                <SelectItem value="Bilgisayar Mühendisliği">Bilgisayar Mühendisliği</SelectItem>
                <SelectItem value="İşletme">İşletme</SelectItem>
                <SelectItem value="Mimarlık">Mimarlık</SelectItem>
                <SelectItem value="Elektrik-Elektronik Mühendisliği">Elektrik-Elektronik Mühendisliği</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div>
            <Label htmlFor="soyad" className="text-xs text-gray-700 mb-1 block" style={{ fontWeight: '400' }}>
              Soyadı
            </Label>
            <Input
              id="soyad"
              value={searchCriteria.soyad}
              onChange={(e) => handleInputChange("soyad", e.target.value)}
              className="h-8 text-sm border-gray-300 rounded-none"
            />
          </div>

          <div>
            <Label htmlFor="anabilimDali" className="text-xs text-gray-700 mb-1 block" style={{ fontWeight: '400' }}>
              Anabilim Dalı
            </Label>
            <Select
              value={searchCriteria.anabilimDali || undefined}
              onValueChange={(value) => handleInputChange("anabilimDali", value === "all" ? "" : value)}
            >
              <SelectTrigger className="h-8 text-sm border-gray-300 rounded-none">
                <SelectValue placeholder="Seçiniz" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Tümü</SelectItem>
                <SelectItem value="Endüstri Mühendisliği">Endüstri Mühendisliği</SelectItem>
                <SelectItem value="Bilgisayar Mühendisliği">Bilgisayar Mühendisliği</SelectItem>
                <SelectItem value="İşletme">İşletme</SelectItem>
                <SelectItem value="Mimarlık">Mimarlık</SelectItem>
                <SelectItem value="Hukuk">Hukuk</SelectItem>
                <SelectItem value="Elektrik-Elektronik Mühendisliği">Elektrik-Elektronik Mühendisliği</SelectItem>
                <SelectItem value="Ekonomi">Ekonomi</SelectItem>
                <SelectItem value="Tıp">Tıp</SelectItem>
                <SelectItem value="Gazetecilik">Gazetecilik</SelectItem>
                <SelectItem value="Matematik">Matematik</SelectItem>
                <SelectItem value="Makine Mühendisliği">Makine Mühendisliği</SelectItem>
                <SelectItem value="İnşaat Mühendisliği">İnşaat Mühendisliği</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div>
            <Label htmlFor="tcKimlikNo" className="text-xs text-gray-700 mb-1 block" style={{ fontWeight: '400' }}>
              TC Kimlik No
            </Label>
            <Input
              id="tcKimlikNo"
              value={searchCriteria.tcKimlikNo}
              onChange={(e) => handleInputChange("tcKimlikNo", e.target.value)}
              className="h-8 text-sm border-gray-300 rounded-none"
            />
          </div>
        </div>

        <div className="mt-4 text-center">
          <Button 
            onClick={handleSearch} 
            className="bg-[#0075C8] hover:bg-[#0060a0] text-white h-8 px-6 text-xs rounded-none"
            style={{ fontWeight: '400' }}
          >
            Arama Yap
          </Button>
        </div>
      </div>
    </div>
  );
};

export default GraduateSearchForm;
