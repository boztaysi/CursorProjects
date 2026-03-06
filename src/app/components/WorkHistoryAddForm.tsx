import React, { useState } from "react";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Button } from "./ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Textarea } from "./ui/textarea";
import { Checkbox } from "./ui/checkbox";

const WorkHistoryAddForm: React.FC = () => {
  const [formData, setFormData] = useState({
    ogrenciNo: "",
    ogrenciAdi: "",
    ogrenciSoyadi: "",
    pozisyon: "",
    kurum: "",
    calismaTipi: "",
    sektor: "",
    baslangicTarihi: "",
    bitisTarihi: "",
    halaCalisiyor: false,
    sehir: "",
    ulke: "Türkiye",
    aciklama: "",
  });

  const handleInputChange = (field: string, value: string | boolean) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Yeni İş Geçmişi:", formData);
    alert("İş geçmişi başarıyla eklendi!");
    setFormData({
      ogrenciNo: "",
      ogrenciAdi: "",
      ogrenciSoyadi: "",
      pozisyon: "",
      kurum: "",
      calismaTipi: "",
      sektor: "",
      baslangicTarihi: "",
      bitisTarihi: "",
      halaCalisiyor: false,
      sehir: "",
      ulke: "Türkiye",
      aciklama: "",
    });
  };

  return (
    <div>
      <div className="mb-4">
        <h1 className="text-2xl text-blue-500 mb-2">İş Geçmişi Ekle</h1>
        <div className="text-sm text-gray-600">
          Ana Görünüm / Admin İşlemleri / İş Geçmişi Ekle
        </div>
      </div>

      <form onSubmit={handleSubmit}>
        <div className="bg-white rounded-lg shadow">
          <div className="bg-[#3399cc] text-white px-4 py-3 rounded-t-lg">
            <h2 className="text-lg font-medium">Öğrenci Bilgileri</h2>
          </div>
          <div className="p-6">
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
                />
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow mt-6">
          <div className="bg-[#3399cc] text-white px-4 py-3 rounded-t-lg">
            <h2 className="text-lg font-medium">İş Bilgileri</h2>
          </div>
          <div className="p-6">
            <div className="grid grid-cols-2 gap-x-8 gap-y-4">
              <div>
                <Label htmlFor="pozisyon" className="text-sm font-medium text-gray-700">
                  Pozisyon *
                </Label>
                <Input
                  id="pozisyon"
                  required
                  value={formData.pozisyon}
                  onChange={(e) => handleInputChange("pozisyon", e.target.value)}
                  className="mt-1"
                  placeholder="Yazılım Geliştirici"
                />
              </div>

              <div>
                <Label htmlFor="kurum" className="text-sm font-medium text-gray-700">
                  Kurum *
                </Label>
                <Input
                  id="kurum"
                  required
                  value={formData.kurum}
                  onChange={(e) => handleInputChange("kurum", e.target.value)}
                  className="mt-1"
                />
              </div>

              <div>
                <Label htmlFor="calismaTipi" className="text-sm font-medium text-gray-700">
                  Çalışma Tipi *
                </Label>
                <Select
                  required
                  value={formData.calismaTipi}
                  onValueChange={(value) => handleInputChange("calismaTipi", value)}
                >
                  <SelectTrigger className="mt-1">
                    <SelectValue placeholder="Seçiniz" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Tam Zamanlı">Tam Zamanlı</SelectItem>
                    <SelectItem value="Yarı Zamanlı">Yarı Zamanlı</SelectItem>
                    <SelectItem value="Sözleşmeli">Sözleşmeli</SelectItem>
                    <SelectItem value="Stajyer">Stajyer</SelectItem>
                    <SelectItem value="Freelance">Freelance</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label htmlFor="sektor" className="text-sm font-medium text-gray-700">
                  Sektör *
                </Label>
                <Select
                  required
                  value={formData.sektor}
                  onValueChange={(value) => handleInputChange("sektor", value)}
                >
                  <SelectTrigger className="mt-1">
                    <SelectValue placeholder="Seçiniz" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Teknoloji">Teknoloji</SelectItem>
                    <SelectItem value="Finans">Finans</SelectItem>
                    <SelectItem value="Eğitim">Eğitim</SelectItem>
                    <SelectItem value="Sağlık">Sağlık</SelectItem>
                    <SelectItem value="İmalat">İmalat</SelectItem>
                    <SelectItem value="Danışmanlık">Danışmanlık</SelectItem>
                    <SelectItem value="Kamu">Kamu</SelectItem>
                    <SelectItem value="Diğer">Diğer</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label htmlFor="baslangicTarihi" className="text-sm font-medium text-gray-700">
                  Başlangıç Tarihi *
                </Label>
                <Input
                  id="baslangicTarihi"
                  type="date"
                  required
                  value={formData.baslangicTarihi}
                  onChange={(e) => handleInputChange("baslangicTarihi", e.target.value)}
                  className="mt-1"
                />
              </div>

              <div>
                <Label htmlFor="bitisTarihi" className="text-sm font-medium text-gray-700">
                  Bitiş Tarihi {!formData.halaCalisiyor && "*"}
                </Label>
                <Input
                  id="bitisTarihi"
                  type="date"
                  required={!formData.halaCalisiyor}
                  disabled={formData.halaCalisiyor}
                  value={formData.bitisTarihi}
                  onChange={(e) => handleInputChange("bitisTarihi", e.target.value)}
                  className="mt-1"
                />
              </div>

              <div className="col-span-2">
                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="halaCalisiyor"
                    checked={formData.halaCalisiyor}
                    onCheckedChange={(checked) => {
                      handleInputChange("halaCalisiyor", checked as boolean);
                      if (checked) {
                        handleInputChange("bitisTarihi", "");
                      }
                    }}
                  />
                  <Label
                    htmlFor="halaCalisiyor"
                    className="text-sm font-medium text-gray-700 cursor-pointer"
                  >
                    Halen bu pozisyonda çalışıyorum
                  </Label>
                </div>
              </div>

              <div>
                <Label htmlFor="sehir" className="text-sm font-medium text-gray-700">
                  Şehir
                </Label>
                <Input
                  id="sehir"
                  value={formData.sehir}
                  onChange={(e) => handleInputChange("sehir", e.target.value)}
                  className="mt-1"
                />
              </div>

              <div>
                <Label htmlFor="ulke" className="text-sm font-medium text-gray-700">
                  Ülke *
                </Label>
                <Input
                  id="ulke"
                  required
                  value={formData.ulke}
                  onChange={(e) => handleInputChange("ulke", e.target.value)}
                  className="mt-1"
                />
              </div>

              <div className="col-span-2">
                <Label htmlFor="aciklama" className="text-sm font-medium text-gray-700">
                  İş Açıklaması
                </Label>
                <Textarea
                  id="aciklama"
                  rows={4}
                  value={formData.aciklama}
                  onChange={(e) => handleInputChange("aciklama", e.target.value)}
                  className="mt-1"
                  placeholder="Görev ve sorumlulukları kısaca açıklayınız..."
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

export default WorkHistoryAddForm;
