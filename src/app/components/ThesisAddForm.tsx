import React, { useState } from "react";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Button } from "./ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Textarea } from "./ui/textarea";
import { Popover, PopoverContent, PopoverTrigger } from "./ui/popover";
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from "./ui/command";
import { ChevronsUpDown, Check } from "lucide-react";
import { mockGraduates } from "../data/mockData";
import { cn } from "./ui/utils";

const ThesisAddForm: React.FC = () => {
  const [selectedGraduateId, setSelectedGraduateId] = useState<string>("");
  const [open, setOpen] = useState(false);
  
  const [formData, setFormData] = useState({
    ogrenciNo: "",
    ogrenciAdi: "",
    ogrenciSoyadi: "",
    tezTuru: "",
    turkceTezAdi: "",
    ingilizceTezAdi: "",
    tezYili: "",
    tezDili: "",
    danismanAdi: "",
    danismanUnvan: "",
    universite: "İstanbul Teknik Üniversitesi",
    enstitü: "",
    anabilimDali: "",
    ozet: "",
    anahtar_kelimeler: "",
  });

  const handleGraduateSelect = (graduateId: string) => {
    setSelectedGraduateId(graduateId);
    const graduate = mockGraduates.find(g => g.id === graduateId);
    if (graduate) {
      setFormData(prev => ({
        ...prev,
        ogrenciNo: graduate.ogrenciNo,
        ogrenciAdi: graduate.ad,
        ogrenciSoyadi: graduate.soyad,
      }));
    }
  };

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Yeni Tez:", formData);
    alert("Tez başarıyla eklendi!");
    setSelectedGraduateId("");
    setFormData({
      ogrenciNo: "",
      ogrenciAdi: "",
      ogrenciSoyadi: "",
      tezTuru: "",
      turkceTezAdi: "",
      ingilizceTezAdi: "",
      tezYili: "",
      tezDili: "",
      danismanAdi: "",
      danismanUnvan: "",
      universite: "İstanbul Teknik Üniversitesi",
      enstitü: "",
      anabilimDali: "",
      ozet: "",
      anahtar_kelimeler: "",
    });
  };

  return (
    <div>
      <div className="mb-4">
        <h1 className="text-2xl text-blue-500 mb-2">Tez Ekle</h1>
        <div className="text-sm text-gray-600">
          Ana Görünüm / Admin İşlemleri / Tez Ekle
        </div>
      </div>

      <form onSubmit={handleSubmit}>
        <div className="bg-white rounded-lg shadow">
          <div className="bg-[#3399cc] text-white px-4 py-3 rounded-t-lg">
            <h2 className="text-lg font-medium">Öğrenci Bilgileri</h2>
          </div>
          <div className="p-6">
            <div className="mb-6">
              <Label className="text-sm font-medium text-gray-700 mb-2 block">
                Mezun Seçiniz (Arama Yapabilirsiniz) *
              </Label>
              <Popover open={open} onOpenChange={setOpen}>
                <PopoverTrigger asChild>
                  <button
                    type="button"
                    role="combobox"
                    aria-expanded={open}
                    className="w-full h-10 justify-between text-sm border border-gray-300 rounded-md hover:bg-gray-50 bg-white inline-flex items-center px-3"
                  >
                    <span className="truncate">
                      {selectedGraduateId
                        ? (() => {
                            const grad = mockGraduates.find((g) => g.id === selectedGraduateId);
                            return grad ? `${grad.ogrenciNo} - ${grad.ad} ${grad.soyad}` : "Mezun seçiniz...";
                          })()
                        : "Mezun seçiniz..."}
                    </span>
                    <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
                  </button>
                </PopoverTrigger>
                <PopoverContent className="w-[500px] p-0 rounded-md" align="start">
                  <Command className="rounded-md">
                    <CommandInput 
                      placeholder="Öğrenci no, ad veya soyad ile arayın..." 
                      className="h-9 text-sm"
                    />
                    <CommandList>
                      <CommandEmpty className="py-6 text-center text-sm text-gray-500">
                        Mezun bulunamadı.
                      </CommandEmpty>
                      <CommandGroup>
                        {mockGraduates.map((graduate) => (
                          <CommandItem
                            key={graduate.id}
                            value={`${graduate.ogrenciNo} ${graduate.ad} ${graduate.soyad}`}
                            onSelect={() => {
                              handleGraduateSelect(graduate.id);
                              setOpen(false);
                            }}
                            className="text-sm"
                          >
                            <Check
                              className={cn(
                                "mr-2 h-4 w-4",
                                selectedGraduateId === graduate.id ? "opacity-100" : "opacity-0"
                              )}
                            />
                            <div>
                              <div className="font-medium">{graduate.ad} {graduate.soyad}</div>
                              <div className="text-xs text-gray-500">{graduate.ogrenciNo} - {graduate.programBilgileri[0]?.program || "Program bilgisi yok"}</div>
                            </div>
                          </CommandItem>
                        ))}
                      </CommandGroup>
                    </CommandList>
                  </Command>
                </PopoverContent>
              </Popover>
            </div>

            <div className="grid grid-cols-3 gap-x-6 gap-y-4">
              <div>
                <Label htmlFor="ogrenciNo" className="text-sm font-medium text-gray-700">
                  Öğrenci No *
                </Label>
                <Input
                  id="ogrenciNo"
                  required
                  value={formData.ogrenciNo}
                  onChange={(e) => handleInputChange("ogrenciNo", e.target.value)}
                  className="mt-1"
                  disabled
                />
              </div>

              <div>
                <Label htmlFor="ogrenciAdi" className="text-sm font-medium text-gray-700">
                  Öğrenci Adı *
                </Label>
                <Input
                  id="ogrenciAdi"
                  required
                  value={formData.ogrenciAdi}
                  onChange={(e) => handleInputChange("ogrenciAdi", e.target.value)}
                  className="mt-1"
                  disabled
                />
              </div>

              <div>
                <Label htmlFor="ogrenciSoyadi" className="text-sm font-medium text-gray-700">
                  Öğrenci Soyadı *
                </Label>
                <Input
                  id="ogrenciSoyadi"
                  required
                  value={formData.ogrenciSoyadi}
                  onChange={(e) => handleInputChange("ogrenciSoyadi", e.target.value)}
                  className="mt-1"
                  disabled
                />
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow mt-6">
          <div className="bg-[#3399cc] text-white px-4 py-3 rounded-t-lg">
            <h2 className="text-lg font-medium">Tez Bilgileri</h2>
          </div>
          <div className="p-6">
            <div className="grid grid-cols-2 gap-x-8 gap-y-4">
              <div>
                <Label htmlFor="tezTuru" className="text-sm font-medium text-gray-700">
                  Tez Türü *
                </Label>
                <Select
                  required
                  value={formData.tezTuru}
                  onValueChange={(value) => handleInputChange("tezTuru", value)}
                >
                  <SelectTrigger className="mt-1">
                    <SelectValue placeholder="Seçiniz" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Yüksek Lisans">Yüksek Lisans</SelectItem>
                    <SelectItem value="Doktora">Doktora</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label htmlFor="tezYili" className="text-sm font-medium text-gray-700">
                  Tez Yılı *
                </Label>
                <Input
                  id="tezYili"
                  required
                  type="number"
                  value={formData.tezYili}
                  onChange={(e) => handleInputChange("tezYili", e.target.value)}
                  className="mt-1"
                />
              </div>

              <div className="col-span-2">
                <Label htmlFor="turkceTezAdi" className="text-sm font-medium text-gray-700">
                  Türkçe Tez Adı *
                </Label>
                <Input
                  id="turkceTezAdi"
                  required
                  value={formData.turkceTezAdi}
                  onChange={(e) => handleInputChange("turkceTezAdi", e.target.value)}
                  className="mt-1"
                />
              </div>

              <div className="col-span-2">
                <Label htmlFor="ingilizceTezAdi" className="text-sm font-medium text-gray-700">
                  İngilizce Tez Adı *
                </Label>
                <Input
                  id="ingilizceTezAdi"
                  required
                  value={formData.ingilizceTezAdi}
                  onChange={(e) => handleInputChange("ingilizceTezAdi", e.target.value)}
                  className="mt-1"
                />
              </div>

              <div>
                <Label htmlFor="tezDili" className="text-sm font-medium text-gray-700">
                  Tez Dili *
                </Label>
                <Select
                  required
                  value={formData.tezDili}
                  onValueChange={(value) => handleInputChange("tezDili", value)}
                >
                  <SelectTrigger className="mt-1">
                    <SelectValue placeholder="Seçiniz" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Türkçe">Türkçe</SelectItem>
                    <SelectItem value="İngilizce">İngilizce</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label htmlFor="enstitü" className="text-sm font-medium text-gray-700">
                  Enstitü *
                </Label>
                <Select
                  required
                  value={formData.enstitü}
                  onValueChange={(value) => handleInputChange("enstitü", value)}
                >
                  <SelectTrigger className="mt-1">
                    <SelectValue placeholder="Seçiniz" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Fen Bilimleri Enstitüsü">Fen Bilimleri Enstitüsü</SelectItem>
                    <SelectItem value="Sosyal Bilimler Enstitüsü">Sosyal Bilimler Enstitüsü</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="col-span-2">
                <Label htmlFor="anabilimDali" className="text-sm font-medium text-gray-700">
                  Anabilim Dalı *
                </Label>
                <Input
                  id="anabilimDali"
                  required
                  value={formData.anabilimDali}
                  onChange={(e) => handleInputChange("anabilimDali", e.target.value)}
                  className="mt-1"
                />
              </div>

              <div>
                <Label htmlFor="danismanUnvan" className="text-sm font-medium text-gray-700">
                  Danışman Ünvanı *
                </Label>
                <Select
                  required
                  value={formData.danismanUnvan}
                  onValueChange={(value) => handleInputChange("danismanUnvan", value)}
                >
                  <SelectTrigger className="mt-1">
                    <SelectValue placeholder="Seçiniz" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Prof. Dr.">Prof. Dr.</SelectItem>
                    <SelectItem value="Doç. Dr.">Doç. Dr.</SelectItem>
                    <SelectItem value="Dr. Öğr. Üyesi">Dr. Öğr. Üyesi</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label htmlFor="danismanAdi" className="text-sm font-medium text-gray-700">
                  Danışman Adı Soyadı *
                </Label>
                <Input
                  id="danismanAdi"
                  required
                  value={formData.danismanAdi}
                  onChange={(e) => handleInputChange("danismanAdi", e.target.value)}
                  className="mt-1"
                />
              </div>

              <div className="col-span-2">
                <Label htmlFor="ozet" className="text-sm font-medium text-gray-700">
                  Özet
                </Label>
                <Textarea
                  id="ozet"
                  rows={4}
                  value={formData.ozet}
                  onChange={(e) => handleInputChange("ozet", e.target.value)}
                  className="mt-1"
                />
              </div>

              <div className="col-span-2">
                <Label htmlFor="anahtar_kelimeler" className="text-sm font-medium text-gray-700">
                  Anahtar Kelimeler (virgülle ayırınız)
                </Label>
                <Input
                  id="anahtar_kelimeler"
                  value={formData.anahtar_kelimeler}
                  onChange={(e) => handleInputChange("anahtar_kelimeler", e.target.value)}
                  className="mt-1"
                  placeholder="makine öğrenmesi, veri madenciliği, yapay zeka"
                />
              </div>
            </div>
          </div>
        </div>

        <div className="mt-6 flex justify-center gap-4">
          <Button type="submit" className="bg-[#3399cc] hover:bg-[#2585c7] text-white px-8">
            Kaydet
          </Button>
          <Button type="button" className="bg-white text-gray-700 border border-gray-300 hover:bg-gray-50 px-8">
            İptal
          </Button>
        </div>
      </form>
    </div>
  );
};

export default ThesisAddForm;
