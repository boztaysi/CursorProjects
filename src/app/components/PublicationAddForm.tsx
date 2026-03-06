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

const PublicationAddForm: React.FC = () => {
  const [selectedGraduateId, setSelectedGraduateId] = useState<string>("");
  const [open, setOpen] = useState(false);
  
  const [formData, setFormData] = useState({
    ogrenciNo: "",
    ogrenciAdi: "",
    ogrenciSoyadi: "",
    yayinTuru: "",
    makaleBasligi: "",
    yazarlar: "",
    dergiAdi: "",
    yayinYili: "",
    cilt: "",
    sayi: "",
    sayfalar: "",
    doi: "",
    issn: "",
    konferansAdi: "",
    konferansYeri: "",
    konferansTarihi: "",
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
    console.log("Yeni Yayın:", formData);
    alert("Yayın başarıyla eklendi!");
    setSelectedGraduateId("");
    setFormData({
      ogrenciNo: "",
      ogrenciAdi: "",
      ogrenciSoyadi: "",
      yayinTuru: "",
      makaleBasligi: "",
      yazarlar: "",
      dergiAdi: "",
      yayinYili: "",
      cilt: "",
      sayi: "",
      sayfalar: "",
      doi: "",
      issn: "",
      konferansAdi: "",
      konferansYeri: "",
      konferansTarihi: "",
      ozet: "",
      anahtar_kelimeler: "",
    });
  };

  return (
    <div>
      <div className="mb-4">
        <h1 className="text-2xl text-blue-500 mb-2">Yayın Ekle</h1>
        <div className="text-sm text-gray-600">
          Ana Görünüm / Admin İşlemleri / Yayın Ekle
        </div>
      </div>

      <form onSubmit={handleSubmit}>
        <div className="bg-white rounded-lg shadow">
          <div className="bg-[#3399cc] text-white px-4 py-3 rounded-t-lg">
            <h2 className="text-lg font-medium">Öğrenci Bilgileri</h2>
          </div>
          <div className="p-6">
            <div>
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
          </div>
        </div>

        <div className="bg-white rounded-lg shadow mt-6">
          <div className="bg-[#3399cc] text-white px-4 py-3 rounded-t-lg">
            <h2 className="text-lg font-medium">Yayın Bilgileri</h2>
          </div>
          <div className="p-6">
            <div className="grid grid-cols-2 gap-x-8 gap-y-4">
              <div>
                <Label htmlFor="yayinTuru" className="text-sm font-medium text-gray-700">
                  Yayın Türü *
                </Label>
                <Select
                  required
                  value={formData.yayinTuru}
                  onValueChange={(value) => handleInputChange("yayinTuru", value)}
                >
                  <SelectTrigger className="mt-1">
                    <SelectValue placeholder="Seçiniz" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Dergi Makalesi">Dergi Makalesi</SelectItem>
                    <SelectItem value="Konferans Bildirisi">Konferans Bildirisi</SelectItem>
                    <SelectItem value="Kitap Bölümü">Kitap Bölümü</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label htmlFor="yayinYili" className="text-sm font-medium text-gray-700">
                  Yayın Yılı *
                </Label>
                <Input
                  id="yayinYili"
                  required
                  type="number"
                  value={formData.yayinYili}
                  onChange={(e) => handleInputChange("yayinYili", e.target.value)}
                  className="mt-1"
                />
              </div>

              <div className="col-span-2">
                <Label htmlFor="makaleBasligi" className="text-sm font-medium text-gray-700">
                  Makale Başlığı *
                </Label>
                <Input
                  id="makaleBasligi"
                  required
                  value={formData.makaleBasligi}
                  onChange={(e) => handleInputChange("makaleBasligi", e.target.value)}
                  className="mt-1"
                />
              </div>

              <div className="col-span-2">
                <Label htmlFor="yazarlar" className="text-sm font-medium text-gray-700">
                  Yazarlar (virgülle ayırınız) *
                </Label>
                <Input
                  id="yazarlar"
                  required
                  value={formData.yazarlar}
                  onChange={(e) => handleInputChange("yazarlar", e.target.value)}
                  className="mt-1"
                  placeholder="Ahmet Yılmaz, Mehmet Demir, Ayşe Kaya"
                />
              </div>

              {(formData.yayinTuru === "Dergi Makalesi" || formData.yayinTuru === "") && (
                <>
                  <div className="col-span-2">
                    <Label htmlFor="dergiAdi" className="text-sm font-medium text-gray-700">
                      Dergi Adı {formData.yayinTuru === "Dergi Makalesi" && "*"}
                    </Label>
                    <Input
                      id="dergiAdi"
                      required={formData.yayinTuru === "Dergi Makalesi"}
                      value={formData.dergiAdi}
                      onChange={(e) => handleInputChange("dergiAdi", e.target.value)}
                      className="mt-1"
                    />
                  </div>

                  <div>
                    <Label htmlFor="cilt" className="text-sm font-medium text-gray-700">
                      Cilt
                    </Label>
                    <Input
                      id="cilt"
                      value={formData.cilt}
                      onChange={(e) => handleInputChange("cilt", e.target.value)}
                      className="mt-1"
                    />
                  </div>

                  <div>
                    <Label htmlFor="sayi" className="text-sm font-medium text-gray-700">
                      Sayı
                    </Label>
                    <Input
                      id="sayi"
                      value={formData.sayi}
                      onChange={(e) => handleInputChange("sayi", e.target.value)}
                      className="mt-1"
                    />
                  </div>

                  <div>
                    <Label htmlFor="sayfalar" className="text-sm font-medium text-gray-700">
                      Sayfalar
                    </Label>
                    <Input
                      id="sayfalar"
                      value={formData.sayfalar}
                      onChange={(e) => handleInputChange("sayfalar", e.target.value)}
                      className="mt-1"
                      placeholder="123-145"
                    />
                  </div>

                  <div>
                    <Label htmlFor="issn" className="text-sm font-medium text-gray-700">
                      ISSN
                    </Label>
                    <Input
                      id="issn"
                      value={formData.issn}
                      onChange={(e) => handleInputChange("issn", e.target.value)}
                      className="mt-1"
                    />
                  </div>
                </>
              )}

              {formData.yayinTuru === "Konferans Bildirisi" && (
                <>
                  <div className="col-span-2">
                    <Label htmlFor="konferansAdi" className="text-sm font-medium text-gray-700">
                      Konferans Adı *
                    </Label>
                    <Input
                      id="konferansAdi"
                      required
                      value={formData.konferansAdi}
                      onChange={(e) => handleInputChange("konferansAdi", e.target.value)}
                      className="mt-1"
                    />
                  </div>

                  <div>
                    <Label htmlFor="konferansYeri" className="text-sm font-medium text-gray-700">
                      Konferans Yeri
                    </Label>
                    <Input
                      id="konferansYeri"
                      value={formData.konferansYeri}
                      onChange={(e) => handleInputChange("konferansYeri", e.target.value)}
                      className="mt-1"
                    />
                  </div>

                  <div>
                    <Label htmlFor="konferansTarihi" className="text-sm font-medium text-gray-700">
                      Konferans Tarihi
                    </Label>
                    <Input
                      id="konferansTarihi"
                      type="date"
                      value={formData.konferansTarihi}
                      onChange={(e) => handleInputChange("konferansTarihi", e.target.value)}
                      className="mt-1"
                    />
                  </div>
                </>
              )}

              <div className="col-span-2">
                <Label htmlFor="doi" className="text-sm font-medium text-gray-700">
                  DOI
                </Label>
                <Input
                  id="doi"
                  value={formData.doi}
                  onChange={(e) => handleInputChange("doi", e.target.value)}
                  className="mt-1"
                  placeholder="10.1000/xyz123"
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
                  placeholder="makine öğrenmesi, veri analizi, yapay zeka"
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

export default PublicationAddForm;
