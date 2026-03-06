import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Button } from "./ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Textarea } from "./ui/textarea";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "./ui/dialog";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from "./ui/alert-dialog";
import { Popover, PopoverContent, PopoverTrigger } from "./ui/popover";
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from "./ui/command";
import { Plus, Pencil, Trash2, ChevronsUpDown, Check } from "lucide-react";
import { graduateAPI, publicationAPI } from "../services/api";
import { Graduate } from "../types/graduate";
import { cn } from "./ui/utils";

interface PublicationFormData {
  id?: number;
  yayinTuru: string;
  makaleBasligi: string;
  yazarlar: string;
  dergiAdi: string;
  yayinYili: string;
  cilt: string;
  sayi: string;
  sayfalar: string;
  doi: string;
  issn: string;
  konferansAdi: string;
  konferansYeri: string;
  konferansTarihi: string;
  ozet: string;
  anahtar_kelimeler: string;
}

const PublicationManagement: React.FC = () => {
  const navigate = useNavigate();
  const [graduates, setGraduates] = useState<Graduate[]>([]);
  const [publications, setPublications] = useState<any[]>([]);
  const [selectedGraduateId, setSelectedGraduateId] = useState<string>("");
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [selectedPublicationId, setSelectedPublicationId] = useState<number | null>(null);
  const [editMode, setEditMode] = useState(false);
  const [open, setOpen] = useState(false);
  const [loadingGraduates, setLoadingGraduates] = useState(true);
  const [loadingPubs, setLoadingPubs] = useState(false);
  const [submitLoading, setSubmitLoading] = useState(false);

  useEffect(() => {
    let cancelled = false;
    graduateAPI.search({}).then((list) => { if (!cancelled) setGraduates(list); }).catch((err: any) => { if (err?.message === "UNAUTHORIZED") navigate("/login", { replace: true }); }).finally(() => { if (!cancelled) setLoadingGraduates(false); });
    return () => { cancelled = true; };
  }, [navigate]);

  useEffect(() => {
    if (!selectedGraduateId) { setPublications([]); return; }
    setLoadingPubs(true);
    publicationAPI.getByGraduate(Number(selectedGraduateId)).then(setPublications).catch((err: any) => { if (err?.message === "UNAUTHORIZED") navigate("/login", { replace: true }); }).finally(() => setLoadingPubs(false));
  }, [selectedGraduateId, navigate]);

  const selectedGraduate = graduates.find((g) => g.id === selectedGraduateId);

  const [formData, setFormData] = useState<PublicationFormData>({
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

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const resetForm = () => {
    setFormData({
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
    setEditMode(false);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedGraduateId) {
      alert("Lütfen önce bir mezun seçiniz!");
      return;
    }
    setSubmitLoading(true);
    try {
      const payload = {
        graduate_id: Number(selectedGraduateId),
        yayinTuru: formData.yayinTuru,
        makaleBasligi: formData.makaleBasligi,
        yazarlar: formData.yazarlar,
        dergiAdi: formData.dergiAdi,
        yayinYili: formData.yayinYili,
        cilt: formData.cilt,
        sayi: formData.sayi,
        sayfalar: formData.sayfalar,
        doi: formData.doi,
        issn: formData.issn,
        konferansAdi: formData.konferansAdi,
        konferansYeri: formData.konferansYeri,
        konferansTarihi: formData.konferansTarihi,
        ozet: formData.ozet,
        anahtar_kelimeler: formData.anahtar_kelimeler,
      };
      if (editMode && formData.id != null) {
        await publicationAPI.update(formData.id, payload);
        alert("Yayın başarıyla güncellendi!");
      } else {
        await publicationAPI.create(payload);
        alert("Yayın başarıyla eklendi!");
      }
      setPublications(await publicationAPI.getByGraduate(Number(selectedGraduateId)));
      resetForm();
      setIsDialogOpen(false);
    } catch (err: any) {
      if (err?.message === "UNAUTHORIZED") navigate("/login", { replace: true });
      else alert("İşlem sırasında hata oluştu.");
    } finally {
      setSubmitLoading(false);
    }
  };

  const handleEdit = (publication: any) => {
    setFormData({
      id: publication.id,
      yayinTuru: publication.yayinTuru || publication.tip || "",
      makaleBasligi: publication.makaleBasligi || publication.baslik || "",
      yazarlar: publication.yazarlar || publication.authors || "",
      dergiAdi: publication.dergiAdi || "",
      yayinYili: publication.yayinYili || publication.year || "",
      cilt: publication.cilt || "",
      sayi: publication.sayi || "",
      sayfalar: publication.sayfalar || "",
      doi: publication.doi || "",
      issn: publication.issn || "",
      konferansAdi: publication.konferansAdi || "",
      konferansYeri: publication.konferansYeri || "",
      konferansTarihi: publication.konferansTarihi || "",
      ozet: publication.ozet || "",
      anahtar_kelimeler: publication.anahtar_kelimeler || "",
    });
    setSelectedPublicationId(publication.id);
    setEditMode(true);
    setIsDialogOpen(true);
  };

  const handleDeleteClick = (publicationId: number) => {
    setSelectedPublicationId(publicationId);
    setDeleteDialogOpen(true);
  };

  const handleDeleteConfirm = async () => {
    if (selectedPublicationId == null) { setDeleteDialogOpen(false); return; }
    try {
      await publicationAPI.delete(selectedPublicationId);
      if (selectedGraduateId) setPublications(await publicationAPI.getByGraduate(Number(selectedGraduateId)));
      alert("Yayın başarıyla silindi!");
    } catch (err: any) {
      if (err?.message === "UNAUTHORIZED") navigate("/login", { replace: true });
      else alert("Silme sırasında hata oluştu.");
    }
    setDeleteDialogOpen(false);
    setSelectedPublicationId(null);
  };

  const handleGraduateSelect = (graduateId: string) => {
    setSelectedGraduateId(graduateId);
  };

  return (
    <div>
      <div className="mb-3">
        <h1 className="text-[#0075C8] mb-1" style={{ fontSize: '16px', fontWeight: '400' }}>Yayın Yönetimi</h1>
        <div className="text-xs text-gray-600">
          Ana Görünüm / Akademisyen İşlem Yönetim Paneli / Yayın Yönetimi
        </div>
      </div>

      {/* Mezun Seçim Dropdown */}
      <div className="bg-white mb-4" style={{ border: '1px solid #ddd' }}>
        <div className="bg-[#0075C8] text-white px-3 py-2">
          <h2 style={{ fontSize: '14px', fontWeight: '400' }}>Mezun Seçimi</h2>
        </div>
        <div className="p-4 bg-gray-50">
          <Label className="text-xs text-gray-700 mb-1 block" style={{ fontWeight: '400' }}>
            Mezun Seçiniz (Arama Yapabilirsiniz) *
          </Label>
          <Popover open={open} onOpenChange={setOpen}>
            <PopoverTrigger asChild>
              <button
                type="button"
                role="combobox"
                aria-expanded={open}
                className="w-full h-8 justify-between text-sm border border-gray-300 rounded-none hover:bg-gray-50 bg-white inline-flex items-center px-3"
              >
                <span className="truncate">
                  {selectedGraduateId
                    ? (() => {
                        const grad = graduates.find((g) => g.id === selectedGraduateId);
                        return grad ? `${grad.ogrenciNo ?? ""} - ${grad.ad} ${grad.soyad}` : "Mezun seçiniz...";
                      })()
                    : "Mezun seçiniz..."}
                </span>
                <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
              </button>
            </PopoverTrigger>
            <PopoverContent className="w-[800px] p-0" align="start">
              <Command>
                <CommandInput 
                  placeholder="Öğrenci no, ad veya soyad ile arayın..." 
                  className="h-9 text-sm"
                />
                <CommandList>
                  <CommandEmpty className="py-6 text-center text-sm text-gray-500">
                    Mezun bulunamadı.
                  </CommandEmpty>
                  <CommandGroup>
                    {graduates.map((graduate) => (
                      <CommandItem
                        key={graduate.id}
                        value={`${graduate.ogrenciNo ?? ""} ${graduate.ad} ${graduate.soyad}`}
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
                          <div className="text-xs text-gray-500">{graduate.ogrenciNo ?? ""} - {graduate.programBilgileri?.[0]?.program ?? "Program bilgisi yok"}</div>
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

      {/* Yayınlar Listesi */}
      <div className="bg-white" style={{ border: '1px solid #ddd' }}>
        <div className="bg-[#0075C8] text-white px-3 py-2 flex justify-between items-center">
          <h2 style={{ fontSize: '14px', fontWeight: '400' }}>
            Yayın Listesi
          </h2>
          <Dialog open={isDialogOpen} onOpenChange={(open) => {
            setIsDialogOpen(open);
            if (!open) { resetForm(); setSelectedPublicationId(null); }
          }}>
            <DialogTrigger asChild>
              <button
                type="button"
                disabled={!selectedGraduateId}
                className="bg-white text-[#0075C8] hover:bg-gray-100 h-7 px-4 text-xs rounded-none flex items-center gap-1.5 border border-gray-300 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                style={{ fontWeight: '400' }}
              >
                <Plus className="h-3.5 w-3.5" />
                Yeni Yayın Ekle
              </button>
            </DialogTrigger>
              <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto rounded-none">
                <DialogHeader>
                  <DialogTitle className="text-[#0075C8]">
                    {editMode ? "Yayın Bilgilerini Güncelle" : "Yeni Yayın Ekle"}
                  </DialogTitle>
                  <DialogDescription>
                    {editMode 
                      ? "Yayın bilgilerini güncellemek için aşağıdaki formu doldurun." 
                      : "Yeni yayın eklemek için aşağıdaki formu doldurun. * ile işaretli alanlar zorunludur."}
                  </DialogDescription>
                </DialogHeader>
                
                <form onSubmit={handleSubmit}>
                  <div className="bg-white">
                    <div className="bg-[#0075C8] text-white px-3 py-2">
                      <h3 className="text-sm" style={{ fontWeight: '400' }}>Yayın Bilgileri</h3>
                    </div>
                    <div className="p-4 bg-gray-50">
                      <div className="grid grid-cols-2 gap-x-6 gap-y-3">
                        <div>
                          <Label htmlFor="yayinTuru" className="text-xs text-gray-700 mb-1 block" style={{ fontWeight: '400' }}>
                            Yayın Türü *
                          </Label>
                          <Select
                            required
                            value={formData.yayinTuru}
                            onValueChange={(value) => handleInputChange("yayinTuru", value)}
                          >
                            <SelectTrigger className="h-8 text-sm border-gray-300 rounded-none">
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
                          <Label htmlFor="yayinYili" className="text-xs text-gray-700 mb-1 block" style={{ fontWeight: '400' }}>
                            Yayın Yılı *
                          </Label>
                          <Input
                            id="yayinYili"
                            required
                            type="number"
                            value={formData.yayinYili}
                            onChange={(e) => handleInputChange("yayinYili", e.target.value)}
                            className="h-8 text-sm border-gray-300 rounded-none"
                          />
                        </div>

                        <div className="col-span-2">
                          <Label htmlFor="makaleBasligi" className="text-xs text-gray-700 mb-1 block" style={{ fontWeight: '400' }}>
                            Makale Başlığı *
                          </Label>
                          <Input
                            id="makaleBasligi"
                            required
                            value={formData.makaleBasligi}
                            onChange={(e) => handleInputChange("makaleBasligi", e.target.value)}
                            className="h-8 text-sm border-gray-300 rounded-none"
                          />
                        </div>

                        <div className="col-span-2">
                          <Label htmlFor="yazarlar" className="text-xs text-gray-700 mb-1 block" style={{ fontWeight: '400' }}>
                            Yazarlar (virgülle ayırınız) *
                          </Label>
                          <Input
                            id="yazarlar"
                            required
                            value={formData.yazarlar}
                            onChange={(e) => handleInputChange("yazarlar", e.target.value)}
                            className="h-8 text-sm border-gray-300 rounded-none"
                            placeholder="Ahmet Yılmaz, Mehmet Demir, Ayşe Kaya"
                          />
                        </div>

                        {(formData.yayinTuru === "Dergi Makalesi" || formData.yayinTuru === "") && (
                          <>
                            <div className="col-span-2">
                              <Label htmlFor="dergiAdi" className="text-xs text-gray-700 mb-1 block" style={{ fontWeight: '400' }}>
                                Dergi Adı {formData.yayinTuru === "Dergi Makalesi" && "*"}
                              </Label>
                              <Input
                                id="dergiAdi"
                                required={formData.yayinTuru === "Dergi Makalesi"}
                                value={formData.dergiAdi}
                                onChange={(e) => handleInputChange("dergiAdi", e.target.value)}
                                className="h-8 text-sm border-gray-300 rounded-none"
                              />
                            </div>

                            <div>
                              <Label htmlFor="cilt" className="text-xs text-gray-700 mb-1 block" style={{ fontWeight: '400' }}>
                                Cilt
                              </Label>
                              <Input
                                id="cilt"
                                value={formData.cilt}
                                onChange={(e) => handleInputChange("cilt", e.target.value)}
                                className="h-8 text-sm border-gray-300 rounded-none"
                              />
                            </div>

                            <div>
                              <Label htmlFor="sayi" className="text-xs text-gray-700 mb-1 block" style={{ fontWeight: '400' }}>
                                Sayı
                              </Label>
                              <Input
                                id="sayi"
                                value={formData.sayi}
                                onChange={(e) => handleInputChange("sayi", e.target.value)}
                                className="h-8 text-sm border-gray-300 rounded-none"
                              />
                            </div>

                            <div>
                              <Label htmlFor="sayfalar" className="text-xs text-gray-700 mb-1 block" style={{ fontWeight: '400' }}>
                                Sayfalar
                              </Label>
                              <Input
                                id="sayfalar"
                                value={formData.sayfalar}
                                onChange={(e) => handleInputChange("sayfalar", e.target.value)}
                                className="h-8 text-sm border-gray-300 rounded-none"
                                placeholder="123-145"
                              />
                            </div>

                            <div>
                              <Label htmlFor="issn" className="text-xs text-gray-700 mb-1 block" style={{ fontWeight: '400' }}>
                                ISSN
                              </Label>
                              <Input
                                id="issn"
                                value={formData.issn}
                                onChange={(e) => handleInputChange("issn", e.target.value)}
                                className="h-8 text-sm border-gray-300 rounded-none"
                              />
                            </div>
                          </>
                        )}

                        {formData.yayinTuru === "Konferans Bildirisi" && (
                          <>
                            <div className="col-span-2">
                              <Label htmlFor="konferansAdi" className="text-xs text-gray-700 mb-1 block" style={{ fontWeight: '400' }}>
                                Konferans Adı *
                              </Label>
                              <Input
                                id="konferansAdi"
                                required
                                value={formData.konferansAdi}
                                onChange={(e) => handleInputChange("konferansAdi", e.target.value)}
                                className="h-8 text-sm border-gray-300 rounded-none"
                              />
                            </div>

                            <div>
                              <Label htmlFor="konferansYeri" className="text-xs text-gray-700 mb-1 block" style={{ fontWeight: '400' }}>
                                Konferans Yeri
                              </Label>
                              <Input
                                id="konferansYeri"
                                value={formData.konferansYeri}
                                onChange={(e) => handleInputChange("konferansYeri", e.target.value)}
                                className="h-8 text-sm border-gray-300 rounded-none"
                              />
                            </div>

                            <div>
                              <Label htmlFor="konferansTarihi" className="text-xs text-gray-700 mb-1 block" style={{ fontWeight: '400' }}>
                                Konferans Tarihi
                              </Label>
                              <Input
                                id="konferansTarihi"
                                type="date"
                                value={formData.konferansTarihi}
                                onChange={(e) => handleInputChange("konferansTarihi", e.target.value)}
                                className="h-8 text-sm border-gray-300 rounded-none"
                              />
                            </div>
                          </>
                        )}

                        <div className="col-span-2">
                          <Label htmlFor="doi" className="text-xs text-gray-700 mb-1 block" style={{ fontWeight: '400' }}>
                            DOI
                          </Label>
                          <Input
                            id="doi"
                            value={formData.doi}
                            onChange={(e) => handleInputChange("doi", e.target.value)}
                            className="h-8 text-sm border-gray-300 rounded-none"
                            placeholder="10.1000/xyz123"
                          />
                        </div>

                        <div className="col-span-2">
                          <Label htmlFor="ozet" className="text-xs text-gray-700 mb-1 block" style={{ fontWeight: '400' }}>
                            Özet
                          </Label>
                          <Textarea
                            id="ozet"
                            rows={4}
                            value={formData.ozet}
                            onChange={(e) => handleInputChange("ozet", e.target.value)}
                            className="text-sm border-gray-300 rounded-none"
                          />
                        </div>

                        <div className="col-span-2">
                          <Label htmlFor="anahtar_kelimeler" className="text-xs text-gray-700 mb-1 block" style={{ fontWeight: '400' }}>
                            Anahtar Kelimeler (virgülle ayırınız)
                          </Label>
                          <Input
                            id="anahtar_kelimeler"
                            value={formData.anahtar_kelimeler}
                            onChange={(e) => handleInputChange("anahtar_kelimeler", e.target.value)}
                            className="h-8 text-sm border-gray-300 rounded-none"
                            placeholder="makine öğrenmesi, veri analizi, yapay zeka"
                          />
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="flex justify-end gap-3 pt-4">
                    <Button 
                      type="button" 
                      variant="outline"
                      onClick={() => {
                        resetForm();
                        setIsDialogOpen(false);
                      }}
                      className="h-8 px-6 text-xs rounded-none"
                      style={{ fontWeight: '400' }}
                    >
                      İptal
                    </Button>
                    <Button 
                      type="submit"
                      disabled={submitLoading}
                      className="bg-[#0075C8] hover:bg-[#0060a0] text-white h-8 px-6 text-xs rounded-none"
                      style={{ fontWeight: '400' }}
                    >
                      {submitLoading ? "..." : editMode ? "Güncelle" : "Kaydet"}
                    </Button>
                  </div>
                </form>
              </DialogContent>
            </Dialog>
        </div>

        <div className="p-4">{!selectedGraduateId ? (
            <div className="bg-gray-50 py-12 px-4 text-center">
              <p className="text-gray-500 text-sm" style={{ fontWeight: '400' }}>
                Yayın listesini görüntülemek için lütfen yukarıdan bir mezun seçiniz.
              </p>
            </div>
          ) : loadingPubs ? (
            <div className="text-center py-8 text-gray-500">Yükleniyor...</div>
          ) : publications.length === 0 ? (
            <div className="text-center py-8 text-gray-500">
              Bu mezuna ait yayın bulunmamaktadır.
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full" style={{ border: '1px solid #ddd' }}>
                <thead>
                  <tr className="bg-[#5a5a5a] text-white" style={{ fontSize: '12px' }}>
                    <th className="px-3 py-2 text-left" style={{ fontWeight: '400' }}>Yayın Türü</th>
                    <th className="px-3 py-2 text-left" style={{ fontWeight: '400' }}>Başlık</th>
                    <th className="px-3 py-2 text-left" style={{ fontWeight: '400' }}>Yazarlar</th>
                    <th className="px-3 py-2 text-left" style={{ fontWeight: '400' }}>Dergi/Konferans</th>
                    <th className="px-3 py-2 text-left" style={{ fontWeight: '400' }}>Yıl</th>
                    <th className="px-3 py-2 text-center" style={{ fontWeight: '400' }}>İşlemler</th>
                  </tr>
                </thead>
                <tbody>
                  {publications.map((publication: any) => (
                    <tr key={publication.id} className="border-b hover:bg-gray-50" style={{ fontSize: '12px' }}>
                      <td className="px-3 py-2">{publication.yayinTuru || publication.tip}</td>
                      <td className="px-3 py-2">{publication.makaleBasligi || publication.baslik}</td>
                      <td className="px-3 py-2">{publication.yazarlar || publication.authors}</td>
                      <td className="px-3 py-2">
                        {publication.dergiAdi || publication.konferansAdi || publication.source || "-"}
                      </td>
                      <td className="px-3 py-2">{publication.yayinYili || publication.year}</td>
                      <td className="px-3 py-2">
                        <div className="flex justify-center gap-2">
                          <button
                            onClick={() => handleEdit(publication)}
                            className="p-1.5 text-blue-600 hover:bg-blue-50 rounded"
                            title="Düzenle"
                          >
                            <Pencil className="h-4 w-4" />
                          </button>
                          <button
                            onClick={() => handleDeleteClick(publication.id)}
                            className="p-1.5 text-red-600 hover:bg-red-50 rounded"
                            title="Sil"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </td>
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
            <AlertDialogTitle>Yayını Sil</AlertDialogTitle>
            <AlertDialogDescription>
              Bu yayını silmek istediğinizden emin misiniz? Bu işlem geri alınamaz.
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

export default PublicationManagement;
