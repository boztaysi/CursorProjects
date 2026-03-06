import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Button } from "./ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Textarea } from "./ui/textarea";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "./ui/dialog";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from "./ui/alert-dialog";
import { Plus, Pencil, Trash2 } from "lucide-react";
import { graduateAPI } from "../services/api";
import { Graduate } from "../types/graduate";

interface GraduateFormData {
  id?: string;
  ogrenciNo: string;
  tckn: string;
  ad: string;
  soyad: string;
  cinsiyet: string;
  dogumTarihi: string;
  uyruk: string;
  telefon: string;
  email: string;
  linkedinAdresi: string;
  orcid: string;
  adres: string;
}

const GraduateManagement: React.FC = () => {
  const navigate = useNavigate();
  const [graduates, setGraduates] = useState<Graduate[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [selectedGraduate, setSelectedGraduate] = useState<string | null>(null);
  const [editMode, setEditMode] = useState(false);
  const [loading, setLoading] = useState(true);
  const [submitLoading, setSubmitLoading] = useState(false);

  const loadGraduates = async () => {
    setLoading(true);
    try {
      const list = await graduateAPI.search({});
      setGraduates(list);
    } catch (err: any) {
      if (err?.message === "UNAUTHORIZED") navigate("/login", { replace: true });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadGraduates();
  }, []);

  const [formData, setFormData] = useState<GraduateFormData>({
    ogrenciNo: "",
    tckn: "",
    ad: "",
    soyad: "",
    cinsiyet: "",
    dogumTarihi: "",
    uyruk: "Türkiye",
    telefon: "",
    email: "",
    linkedinAdresi: "",
    orcid: "",
    adres: "",
  });

  const filteredGraduates = graduates.filter(
    (grad) =>
      grad.ad?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      grad.soyad?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      grad.ogrenciNo?.includes(searchTerm) ||
      grad.tckn?.includes(searchTerm)
  );

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const resetForm = () => {
    setFormData({
      ogrenciNo: "",
      tckn: "",
      ad: "",
      soyad: "",
      cinsiyet: "",
      dogumTarihi: "",
      uyruk: "Türkiye",
      telefon: "",
      email: "",
      linkedinAdresi: "",
      orcid: "",
      adres: "",
    });
    setEditMode(false);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitLoading(true);
    try {
      if (editMode && formData.id) {
        await graduateAPI.update(Number(formData.id), {
          ogrenciNo: formData.ogrenciNo,
          tckn: formData.tckn,
          ad: formData.ad,
          soyad: formData.soyad,
          cinsiyet: formData.cinsiyet,
          dogumTarihi: formData.dogumTarihi,
          uyruk: formData.uyruk || "Türkiye Cumhuriyeti",
          telefon: formData.telefon,
          email: formData.email,
          linkedinAdresi: formData.linkedinAdresi,
          orcid: formData.orcid,
          adres: formData.adres,
        });
        alert("Mezun başarıyla güncellendi!");
      } else {
        await graduateAPI.create({
          ogrenciNo: formData.ogrenciNo,
          tckn: formData.tckn,
          ad: formData.ad,
          soyad: formData.soyad,
          cinsiyet: formData.cinsiyet,
          dogumTarihi: formData.dogumTarihi,
          uyruk: formData.uyruk || "Türkiye Cumhuriyeti",
          telefon: formData.telefon,
          email: formData.email,
          linkedinAdresi: formData.linkedinAdresi,
          orcid: formData.orcid,
          adres: formData.adres,
        });
        alert("Mezun başarıyla eklendi!");
      }
      await loadGraduates();
      resetForm();
      setIsDialogOpen(false);
    } catch (err: any) {
      if (err?.message === "UNAUTHORIZED") navigate("/login", { replace: true });
      else alert("İşlem sırasında hata oluştu.");
    } finally {
      setSubmitLoading(false);
    }
  };

  const handleEdit = (graduate: any) => {
    setFormData({
      id: graduate.id,
      ogrenciNo: graduate.ogrenciNo,
      tckn: graduate.tckn,
      ad: graduate.ad,
      soyad: graduate.soyad,
      cinsiyet: graduate.cinsiyet,
      dogumTarihi: graduate.dogumTarihi,
      uyruk: graduate.uyruk,
      telefon: graduate.telefon,
      email: graduate.email,
      linkedinAdresi: graduate.linkedinAdresi,
      orcid: graduate.orcid,
      adres: graduate.adres || "",
    });
    setEditMode(true);
    setIsDialogOpen(true);
  };

  const handleDeleteClick = (id: string) => {
    setSelectedGraduate(id);
    setDeleteDialogOpen(true);
  };

  const handleDeleteConfirm = async () => {
    if (!selectedGraduate) {
      setDeleteDialogOpen(false);
      return;
    }
    try {
      await graduateAPI.delete(Number(selectedGraduate));
      await loadGraduates();
      alert("Mezun başarıyla silindi!");
    } catch (err: any) {
      if (err?.message === "UNAUTHORIZED") navigate("/login", { replace: true });
      else alert("Silme sırasında hata oluştu.");
    }
    setDeleteDialogOpen(false);
    setSelectedGraduate(null);
  };

  const handleDialogOpenChange = (open: boolean) => {
    setIsDialogOpen(open);
    if (!open) {
      resetForm();
    }
  };

  return (
    <div>
      <div className="mb-3">
        <h1 className="text-[#0075C8] mb-1" style={{ fontSize: '16px', fontWeight: '400' }}>Mezun Yönetimi</h1>
        <div className="text-xs text-gray-600">
          Ana Görünüm / Akademisyen İşlem Yönetim Paneli / Mezun Yönetimi
        </div>
      </div>

      {/* Arama Formu */}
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
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="h-8 text-sm border-gray-300 rounded-none"
              />
            </div>
            <div>
              <Label htmlFor="ad" className="text-xs text-gray-700 mb-1 block" style={{ fontWeight: '400' }}>
                Adı
              </Label>
              <Input
                id="ad"
                className="h-8 text-sm border-gray-300 rounded-none"
              />
            </div>
            <div>
              <Label htmlFor="tcKimlikNo" className="text-xs text-gray-700 mb-1 block" style={{ fontWeight: '400' }}>
                TC Kimlik No
              </Label>
              <Input
                id="tcKimlikNo"
                className="h-8 text-sm border-gray-300 rounded-none"
              />
            </div>
            <div>
              <Label htmlFor="soyad" className="text-xs text-gray-700 mb-1 block" style={{ fontWeight: '400' }}>
                Soyadı
              </Label>
              <Input
                id="soyad"
                className="h-8 text-sm border-gray-300 rounded-none"
              />
            </div>
          </div>
          <div className="mt-4 text-center">
            <Button
              onClick={() => loadGraduates()}
              disabled={loading}
              className="bg-[#0075C8] hover:bg-[#0060a0] text-white h-8 px-6 text-xs rounded-none"
              style={{ fontWeight: "400" }}
            >
              {loading ? "Yükleniyor..." : "Listeyi Yenile"}
            </Button>
          </div>
        </div>
      </div>

      {/* Mezun Listesi */}
      <div className="bg-white" style={{ border: '1px solid #ddd' }}>
        <div className="bg-[#0075C8] text-white px-3 py-2 flex justify-between items-center">
          <h2 style={{ fontSize: '14px', fontWeight: '400' }}>Mezun Listesi</h2>
          <Dialog open={isDialogOpen} onOpenChange={handleDialogOpenChange}>
            <DialogTrigger asChild>
              <button 
                type="button"
                className="bg-white text-[#0075C8] hover:bg-gray-100 h-7 px-4 text-xs rounded-none flex items-center gap-1.5 border border-gray-300 cursor-pointer" 
                style={{ fontWeight: '400' }}
              >
                <Plus className="h-3.5 w-3.5" />
                Yeni Mezun Ekle
              </button>
            </DialogTrigger>
            <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto rounded-none">
              <DialogHeader>
                <DialogTitle className="text-[#0075C8]">
                  {editMode ? "Mezun Bilgilerini Güncelle" : "Yeni Mezun Ekle"}
                </DialogTitle>
                <DialogDescription>
                  {editMode 
                    ? "Mezun bilgilerini güncellemek için aşağıdaki formu doldurun." 
                    : "Yeni mezun eklemek için aşağıdaki formu doldurun. * ile işaretli alanlar zorunludur."}
                </DialogDescription>
              </DialogHeader>
              
              <form onSubmit={handleSubmit}>
                <div className="bg-white">
                  <div className="bg-[#0075C8] text-white px-3 py-2">
                    <h3 className="text-sm" style={{ fontWeight: '400' }}>Kişisel Bilgiler</h3>
                  </div>
                  <div className="p-4 bg-gray-50">
                    <div className="grid grid-cols-2 gap-x-6 gap-y-3">
                      <div>
                        <Label htmlFor="ogrenciNoForm" className="text-xs text-gray-700 mb-1 block" style={{ fontWeight: '400' }}>
                          Öğrenci No *
                        </Label>
                        <Input
                          id="ogrenciNoForm"
                          required
                          value={formData.ogrenciNo}
                          onChange={(e) => handleInputChange("ogrenciNo", e.target.value)}
                          className="h-8 text-sm border-gray-300 rounded-none"
                        />
                      </div>

                      <div>
                        <Label htmlFor="tckn" className="text-xs text-gray-700 mb-1 block" style={{ fontWeight: '400' }}>
                          TC Kimlik No *
                        </Label>
                        <Input
                          id="tckn"
                          required
                          maxLength={11}
                          value={formData.tckn}
                          onChange={(e) => handleInputChange("tckn", e.target.value)}
                          className="h-8 text-sm border-gray-300 rounded-none"
                        />
                      </div>

                      <div>
                        <Label htmlFor="adForm" className="text-xs text-gray-700 mb-1 block" style={{ fontWeight: '400' }}>
                          Adı *
                        </Label>
                        <Input
                          id="adForm"
                          required
                          value={formData.ad}
                          onChange={(e) => handleInputChange("ad", e.target.value)}
                          className="h-8 text-sm border-gray-300 rounded-none"
                        />
                      </div>

                      <div>
                        <Label htmlFor="soyadForm" className="text-xs text-gray-700 mb-1 block" style={{ fontWeight: '400' }}>
                          Soyadı *
                        </Label>
                        <Input
                          id="soyadForm"
                          required
                          value={formData.soyad}
                          onChange={(e) => handleInputChange("soyad", e.target.value)}
                          className="h-8 text-sm border-gray-300 rounded-none"
                        />
                      </div>

                      <div>
                        <Label htmlFor="cinsiyet" className="text-xs text-gray-700 mb-1 block" style={{ fontWeight: '400' }}>
                          Cinsiyet *
                        </Label>
                        <Select
                          required
                          value={formData.cinsiyet}
                          onValueChange={(value) => handleInputChange("cinsiyet", value)}
                        >
                          <SelectTrigger className="h-8 text-sm border-gray-300 rounded-none">
                            <SelectValue placeholder="Seçiniz" />
                          </SelectTrigger>
                          <SelectContent className="rounded-none">
                            <SelectItem value="Erkek">Erkek</SelectItem>
                            <SelectItem value="Kadın">Kadın</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      <div>
                        <Label htmlFor="dogumTarihi" className="text-xs text-gray-700 mb-1 block" style={{ fontWeight: '400' }}>
                          Doğum Tarihi *
                        </Label>
                        <Input
                          id="dogumTarihi"
                          type="date"
                          required
                          value={formData.dogumTarihi}
                          onChange={(e) => handleInputChange("dogumTarihi", e.target.value)}
                          className="h-8 text-sm border-gray-300 rounded-none"
                        />
                      </div>

                      <div>
                        <Label htmlFor="telefon" className="text-xs text-gray-700 mb-1 block" style={{ fontWeight: '400' }}>
                          Telefon
                        </Label>
                        <Input
                          id="telefon"
                          type="tel"
                          value={formData.telefon}
                          onChange={(e) => handleInputChange("telefon", e.target.value)}
                          className="h-8 text-sm border-gray-300 rounded-none"
                        />
                      </div>

                      <div>
                        <Label htmlFor="emailForm" className="text-xs text-gray-700 mb-1 block" style={{ fontWeight: '400' }}>
                          E-posta
                        </Label>
                        <Input
                          id="emailForm"
                          type="email"
                          value={formData.email}
                          onChange={(e) => handleInputChange("email", e.target.value)}
                          className="h-8 text-sm border-gray-300 rounded-none"
                        />
                      </div>

                      <div>
                        <Label htmlFor="linkedinAdresi" className="text-xs text-gray-700 mb-1 block" style={{ fontWeight: '400' }}>
                          LinkedIn Adresi
                        </Label>
                        <Input
                          id="linkedinAdresi"
                          value={formData.linkedinAdresi}
                          onChange={(e) => handleInputChange("linkedinAdresi", e.target.value)}
                          className="h-8 text-sm border-gray-300 rounded-none"
                        />
                      </div>

                      <div>
                        <Label htmlFor="orcid" className="text-xs text-gray-700 mb-1 block" style={{ fontWeight: '400' }}>
                          ORCID
                        </Label>
                        <Input
                          id="orcid"
                          value={formData.orcid}
                          onChange={(e) => handleInputChange("orcid", e.target.value)}
                          className="h-8 text-sm border-gray-300 rounded-none"
                        />
                      </div>

                      <div className="col-span-2">
                        <Label htmlFor="adres" className="text-xs text-gray-700 mb-1 block" style={{ fontWeight: '400' }}>
                          Adres
                        </Label>
                        <Textarea
                          id="adres"
                          rows={3}
                          value={formData.adres}
                          onChange={(e) => handleInputChange("adres", e.target.value)}
                          className="text-sm border-gray-300 rounded-none"
                          placeholder="Tam adres bilgisi..."
                        />
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-4 flex justify-center gap-3">
                  <Button type="submit" disabled={submitLoading} className="bg-[#0075C8] hover:bg-[#0060a0] text-white h-8 px-6 text-xs rounded-none" style={{ fontWeight: '400' }}>
                    {submitLoading ? "..." : editMode ? "Güncelle" : "Kaydet"}
                  </Button>
                  <Button 
                    type="button" 
                    onClick={() => handleDialogOpenChange(false)}
                    className="bg-white text-gray-700 border border-gray-300 hover:bg-gray-50 h-8 px-6 text-xs rounded-none"
                    style={{ fontWeight: '400' }}
                  >
                    İptal
                  </Button>
                </div>
              </form>
            </DialogContent>
          </Dialog>
        </div>
        
        <div className="p-4 bg-gray-50">
          {loading ? (
            <div className="text-gray-500 text-center py-8 text-sm">Yükleniyor...</div>
          ) : filteredGraduates.length === 0 ? (
            <div className="text-gray-500 text-center py-8 text-sm">
              {searchTerm ? "Arama kriterlerine uygun mezun bulunamadı." : "Henüz mezun kaydı bulunmamaktadır."}
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full" style={{ borderCollapse: 'collapse' }}>
                <thead>
                  <tr style={{ backgroundColor: '#f5f5f5' }}>
                    <th className="border border-gray-300 px-2 py-1.5 text-left text-xs text-[#5a5a5a]" style={{ fontWeight: '600' }}>
                      İşlem
                    </th>
                    <th className="border border-gray-300 px-2 py-1.5 text-left text-xs text-[#5a5a5a]" style={{ fontWeight: '600' }}>
                      Öğrenci No
                    </th>
                    <th className="border border-gray-300 px-2 py-1.5 text-left text-xs text-[#5a5a5a]" style={{ fontWeight: '600' }}>
                      TC Kimlik No
                    </th>
                    <th className="border border-gray-300 px-2 py-1.5 text-left text-xs text-[#5a5a5a]" style={{ fontWeight: '600' }}>
                      Adı
                    </th>
                    <th className="border border-gray-300 px-2 py-1.5 text-left text-xs text-[#5a5a5a]" style={{ fontWeight: '600' }}>
                      Soyadı
                    </th>
                    <th className="border border-gray-300 px-2 py-1.5 text-left text-xs text-[#5a5a5a]" style={{ fontWeight: '600' }}>
                      Telefon
                    </th>
                    <th className="border border-gray-300 px-2 py-1.5 text-left text-xs text-[#5a5a5a]" style={{ fontWeight: '600' }}>
                      E-posta
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {filteredGraduates.map((graduate) => (
                    <tr key={graduate.id} className="hover:bg-white">
                      <td className="border border-gray-300 px-2 py-1.5">
                        <div className="flex gap-1">
                          <Button
                            onClick={() => handleEdit(graduate)}
                            className="bg-[#0075C8] hover:bg-[#0060a0] text-white h-6 px-2 text-[11px] rounded-none flex items-center gap-1"
                            style={{ fontWeight: '400' }}
                          >
                            <Pencil className="h-3 w-3" />
                            Düzenle
                          </Button>
                          <Button
                            onClick={() => handleDeleteClick(graduate.id)}
                            className="bg-red-600 hover:bg-red-700 text-white h-6 px-2 text-[11px] rounded-none flex items-center gap-1"
                            style={{ fontWeight: '400' }}
                          >
                            <Trash2 className="h-3 w-3" />
                            Sil
                          </Button>
                        </div>
                      </td>
                      <td className="border border-gray-300 px-2 py-1.5 text-xs">{graduate.ogrenciNo}</td>
                      <td className="border border-gray-300 px-2 py-1.5 text-xs">{graduate.tckn}</td>
                      <td className="border border-gray-300 px-2 py-1.5 text-xs">{graduate.ad}</td>
                      <td className="border border-gray-300 px-2 py-1.5 text-xs">{graduate.soyad}</td>
                      <td className="border border-gray-300 px-2 py-1.5 text-xs">{graduate.telefon}</td>
                      <td className="border border-gray-300 px-2 py-1.5 text-xs">{graduate.email}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>

      {/* Silme Onay Dialog */}
      <AlertDialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
        <AlertDialogContent className="rounded-none">
          <AlertDialogHeader>
            <AlertDialogTitle>Mezunu Silmek İstediğinize Emin Misiniz?</AlertDialogTitle>
            <AlertDialogDescription>
              Bu işlem geri alınamaz. Mezun kaydı kalıcı olarak silinecektir.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel className="rounded-none">İptal</AlertDialogCancel>
            <AlertDialogAction 
              onClick={handleDeleteConfirm}
              className="bg-red-600 hover:bg-red-700 rounded-none"
            >
              Sil
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
};

export default GraduateManagement;
