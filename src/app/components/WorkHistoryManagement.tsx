import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Button } from "./ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "./ui/dialog";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from "./ui/alert-dialog";
import { Popover, PopoverContent, PopoverTrigger } from "./ui/popover";
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from "./ui/command";
import { Plus, Pencil, Trash2, ChevronsUpDown, Check } from "lucide-react";
import { graduateAPI, workHistoryAPI } from "../services/api";
import { Graduate } from "../types/graduate";
import { cn } from "./ui/utils";

interface WorkHistoryFormData {
  id?: number;
  pozisyon: string;
  kurum: string;
  calismaTipi: string;
  baslangic: string;
  bitis: string;
}

const WorkHistoryManagement: React.FC = () => {
  const navigate = useNavigate();
  const [graduates, setGraduates] = useState<Graduate[]>([]);
  const [workHistory, setWorkHistory] = useState<any[]>([]);
  const [selectedGraduateId, setSelectedGraduateId] = useState<string>("");
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [selectedWorkId, setSelectedWorkId] = useState<number | null>(null);
  const [editMode, setEditMode] = useState(false);
  const [open, setOpen] = useState(false);
  const [loadingGraduates, setLoadingGraduates] = useState(true);
  const [loadingWork, setLoadingWork] = useState(false);
  const [submitLoading, setSubmitLoading] = useState(false);

  useEffect(() => {
    let cancelled = false;
    graduateAPI.search({}).then((list) => { if (!cancelled) setGraduates(list); }).catch((err: any) => { if (err?.message === "UNAUTHORIZED") navigate("/login", { replace: true }); }).finally(() => { if (!cancelled) setLoadingGraduates(false); });
    return () => { cancelled = true; };
  }, [navigate]);

  useEffect(() => {
    if (!selectedGraduateId) { setWorkHistory([]); return; }
    setLoadingWork(true);
    workHistoryAPI.getByGraduate(Number(selectedGraduateId)).then(setWorkHistory).catch((err: any) => { if (err?.message === "UNAUTHORIZED") navigate("/login", { replace: true }); }).finally(() => setLoadingWork(false));
  }, [selectedGraduateId, navigate]);

  const selectedGraduate = graduates.find((g) => g.id === selectedGraduateId);

  const [formData, setFormData] = useState<WorkHistoryFormData>({
    pozisyon: "",
    kurum: "",
    calismaTipi: "Tam Zamanlı",
    baslangic: "",
    bitis: "",
  });

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const resetForm = () => {
    setFormData({
      pozisyon: "",
      kurum: "",
      calismaTipi: "Tam Zamanlı",
      baslangic: "",
      bitis: "",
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
        pozisyon: formData.pozisyon,
        kurum: formData.kurum,
        calismaTipi: formData.calismaTipi,
        baslangic: formData.baslangic,
        bitis: formData.bitis,
      };
      if (editMode && formData.id != null) {
        await workHistoryAPI.update(formData.id, payload);
        alert("İş geçmişi başarıyla güncellendi!");
      } else {
        await workHistoryAPI.create(payload);
        alert("İş geçmişi başarıyla eklendi!");
      }
      setWorkHistory(await workHistoryAPI.getByGraduate(Number(selectedGraduateId)));
      resetForm();
      setIsDialogOpen(false);
    } catch (err: any) {
      if (err?.message === "UNAUTHORIZED") navigate("/login", { replace: true });
      else alert("İşlem sırasında hata oluştu.");
    } finally {
      setSubmitLoading(false);
    }
  };

  const handleEdit = (work: any) => {
    setFormData({
      id: work.id,
      pozisyon: work.pozisyon || "",
      kurum: work.kurum || "",
      calismaTipi: work.calismaTipi || "Tam Zamanlı",
      baslangic: work.baslangic || "",
      bitis: work.bitis || "",
    });
    setSelectedWorkId(work.id);
    setEditMode(true);
    setIsDialogOpen(true);
  };

  const handleDeleteClick = (workId: number) => {
    setSelectedWorkId(workId);
    setDeleteDialogOpen(true);
  };

  const handleDeleteConfirm = async () => {
    if (selectedWorkId == null) { setDeleteDialogOpen(false); return; }
    try {
      await workHistoryAPI.delete(selectedWorkId);
      if (selectedGraduateId) setWorkHistory(await workHistoryAPI.getByGraduate(Number(selectedGraduateId)));
      alert("İş geçmişi başarıyla silindi!");
    } catch (err: any) {
      if (err?.message === "UNAUTHORIZED") navigate("/login", { replace: true });
      else alert("Silme sırasında hata oluştu.");
    }
    setDeleteDialogOpen(false);
    setSelectedWorkId(null);
  };

  const handleDialogOpenChange = (open: boolean) => {
    setIsDialogOpen(open);
    if (!open) {
      resetForm();
      setSelectedWorkId(null);
    }
  };

  const handleGraduateChange = (graduateId: string) => {
    setSelectedGraduateId(graduateId);
  };

  return (
    <div>
      <div className="mb-3">
        <h1 className="text-[#0075C8] mb-1" style={{ fontSize: '16px', fontWeight: '400' }}>İş Geçmişi Yönetimi</h1>
        <div className="text-xs text-gray-600">
          Ana Görünüm / Akademisyen İşlem Yönetim Paneli / İş Geçmişi Yönetimi
        </div>
      </div>

      {/* Mezun Seçimi */}
      <div className="bg-white mb-4" style={{ border: '1px solid #ddd' }}>
        <div className="bg-[#0075C8] text-white px-3 py-2">
          <h2 style={{ fontSize: '14px', fontWeight: '400' }}>Mezun Seçimi</h2>
        </div>
        <div className="p-4 bg-gray-50">
          <div className="max-w-md">
            <Label htmlFor="graduateSelect" className="text-xs text-gray-700 mb-1 block" style={{ fontWeight: '400' }}>
              Mezun Seçiniz (Arama Yapabilirsiniz)
            </Label>
            <Popover open={open} onOpenChange={setOpen}>
              <PopoverTrigger asChild>
                <button
                  type="button"
                  role="combobox"
                  aria-expanded={open}
                  className="w-full h-8 justify-between text-sm border border-gray-300 rounded-none hover:bg-white bg-white inline-flex items-center px-3"
                  style={{ fontWeight: '400' }}
                >
                  <span className="truncate">
                    {selectedGraduateId
                      ? (() => {
                          const grad = graduates.find((g) => g.id === selectedGraduateId);
                          return grad ? `${grad.ogrenciNo} - ${grad.ad} ${grad.soyad}` : "Mezun seçiniz...";
                        })()
                      : "Mezun seçiniz..."}
                  </span>
                  <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
                </button>
              </PopoverTrigger>
              <PopoverContent className="w-[400px] p-0 rounded-none" align="start">
                <Command className="rounded-none">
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
                          value={`${graduate.ogrenciNo} ${graduate.ad} ${graduate.soyad}`}
                          onSelect={() => {
                            handleGraduateChange(graduate.id);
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

      {/* İş Geçmişi Listesi */}
      <div className="bg-white" style={{ border: '1px solid #ddd' }}>
        <div className="bg-[#0075C8] text-white px-3 py-2 flex justify-between items-center">
          <h2 style={{ fontSize: '14px', fontWeight: '400' }}>
            {selectedGraduate 
              ? `${selectedGraduate.ad} ${selectedGraduate.soyad} - İş Geçmişi Listesi` 
              : "İş Geçmişi Listesi"}
          </h2>
          <Dialog open={isDialogOpen} onOpenChange={handleDialogOpenChange}>
            <DialogTrigger asChild>
              <button 
                type="button"
                disabled={!selectedGraduateId}
                className="bg-white text-[#0075C8] hover:bg-gray-100 h-7 px-4 text-xs rounded-none flex items-center gap-1.5 border border-gray-300 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed" 
                style={{ fontWeight: '400' }}
              >
                <Plus className="h-3.5 w-3.5" />
                Yeni İş Geçmişi Ekle
              </button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto rounded-none">
              <DialogHeader>
                <DialogTitle className="text-[#0075C8]">
                  {editMode ? "İş Geçmişi Bilgilerini Güncelle" : "Yeni İş Geçmişi Ekle"}
                </DialogTitle>
                <DialogDescription>
                  {editMode 
                    ? "İş geçmişi bilgilerini güncellemek için aşağıdaki formu doldurun." 
                    : "Yeni iş geçmişi eklemek için aşağıdaki formu doldurun. * ile işaretli alanlar zorunludur."}
                </DialogDescription>
              </DialogHeader>
              
              <form onSubmit={handleSubmit}>
                <div className="bg-white">
                  <div className="bg-[#0075C8] text-white px-3 py-2">
                    <h3 className="text-sm" style={{ fontWeight: '400' }}>İş Geçmişi Bilgileri</h3>
                  </div>
                  <div className="p-4 bg-gray-50">
                    <div className="grid grid-cols-2 gap-x-6 gap-y-3">
                      <div>
                        <Label htmlFor="pozisyon" className="text-xs text-gray-700 mb-1 block" style={{ fontWeight: '400' }}>
                          Pozisyon *
                        </Label>
                        <Input
                          id="pozisyon"
                          required
                          value={formData.pozisyon}
                          onChange={(e) => handleInputChange("pozisyon", e.target.value)}
                          className="h-8 text-sm border-gray-300 rounded-none"
                          placeholder="Örn: Yazılım Geliştirici"
                        />
                      </div>

                      <div>
                        <Label htmlFor="kurum" className="text-xs text-gray-700 mb-1 block" style={{ fontWeight: '400' }}>
                          Kurum *
                        </Label>
                        <Input
                          id="kurum"
                          required
                          value={formData.kurum}
                          onChange={(e) => handleInputChange("kurum", e.target.value)}
                          className="h-8 text-sm border-gray-300 rounded-none"
                          placeholder="Örn: Microsoft"
                        />
                      </div>

                      <div>
                        <Label htmlFor="calismaTipi" className="text-xs text-gray-700 mb-1 block" style={{ fontWeight: '400' }}>
                          Çalışma Tipi *
                        </Label>
                        <Select
                          required
                          value={formData.calismaTipi}
                          onValueChange={(value) => handleInputChange("calismaTipi", value)}
                        >
                          <SelectTrigger className="h-8 text-sm border-gray-300 rounded-none">
                            <SelectValue placeholder="Seçiniz" />
                          </SelectTrigger>
                          <SelectContent className="rounded-none">
                            <SelectItem value="Tam Zamanlı">Tam Zamanlı</SelectItem>
                            <SelectItem value="Yarı Zamanlı">Yarı Zamanlı</SelectItem>
                            <SelectItem value="Staj">Staj</SelectItem>
                            <SelectItem value="Serbest Çalışan">Serbest Çalışan</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      <div>
                        <Label htmlFor="baslangic" className="text-xs text-gray-700 mb-1 block" style={{ fontWeight: '400' }}>
                          Başlangıç Tarihi *
                        </Label>
                        <Input
                          id="baslangic"
                          required
                          value={formData.baslangic}
                          onChange={(e) => handleInputChange("baslangic", e.target.value)}
                          className="h-8 text-sm border-gray-300 rounded-none"
                          placeholder="Örn: 03.2024"
                        />
                      </div>

                      <div>
                        <Label htmlFor="bitis" className="text-xs text-gray-700 mb-1 block" style={{ fontWeight: '400' }}>
                          Bitiş Tarihi *
                        </Label>
                        <Input
                          id="bitis"
                          required
                          value={formData.bitis}
                          onChange={(e) => handleInputChange("bitis", e.target.value)}
                          className="h-8 text-sm border-gray-300 rounded-none"
                          placeholder="Devam ediyor ise: --"
                        />
                      </div>
                    </div>

                    <div className="mt-3 p-2 bg-blue-50 border border-blue-200 rounded-sm">
                      <p className="text-xs text-blue-700" style={{ fontWeight: '400' }}>
                        <strong>Not:</strong> Tarih formatı: AA.YYYY (Örn: 03.2024). Halen devam eden pozisyonlar için bitiş tarihine "--" yazınız.
                      </p>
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
          {!selectedGraduateId ? (
            <div className="text-gray-500 text-center py-8 text-sm">
              İş geçmişi listesini görüntülemek için lütfen yukarıdan bir mezun seçiniz.
            </div>
          ) : loadingWork ? (
            <div className="text-gray-500 text-center py-8 text-sm">Yükleniyor...</div>
          ) : workHistory.length === 0 ? (
            <div className="text-gray-500 text-center py-8 text-sm">
              Seçilen mezuna ait iş geçmişi kaydı bulunmamaktadır.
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
                      Pozisyon
                    </th>
                    <th className="border border-gray-300 px-2 py-1.5 text-left text-xs text-[#5a5a5a]" style={{ fontWeight: '600' }}>
                      Kurum
                    </th>
                    <th className="border border-gray-300 px-2 py-1.5 text-left text-xs text-[#5a5a5a]" style={{ fontWeight: '600' }}>
                      Çalışma Tipi
                    </th>
                    <th className="border border-gray-300 px-2 py-1.5 text-left text-xs text-[#5a5a5a]" style={{ fontWeight: '600' }}>
                      Başlangıç
                    </th>
                    <th className="border border-gray-300 px-2 py-1.5 text-left text-xs text-[#5a5a5a]" style={{ fontWeight: '600' }}>
                      Bitiş
                    </th>
                    <th className="border border-gray-300 px-2 py-1.5 text-left text-xs text-[#5a5a5a]" style={{ fontWeight: '600' }}>
                      Durum
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {workHistory.map((work) => (
                    <tr key={work.id} className="hover:bg-white">
                      <td className="border border-gray-300 px-2 py-1.5">
                        <div className="flex gap-1">
                          <Button
                            onClick={() => handleEdit(work)}
                            className="bg-[#0075C8] hover:bg-[#0060a0] text-white h-6 px-2 text-[11px] rounded-none flex items-center gap-1"
                            style={{ fontWeight: '400' }}
                          >
                            <Pencil className="h-3 w-3" />
                            Düzenle
                          </Button>
                          <Button
                            onClick={() => handleDeleteClick(work.id)}
                            className="bg-red-600 hover:bg-red-700 text-white h-6 px-2 text-[11px] rounded-none flex items-center gap-1"
                            style={{ fontWeight: '400' }}
                          >
                            <Trash2 className="h-3 w-3" />
                            Sil
                          </Button>
                        </div>
                      </td>
                      <td className="border border-gray-300 px-2 py-1.5 text-xs">{work.pozisyon}</td>
                      <td className="border border-gray-300 px-2 py-1.5 text-xs">{work.kurum}</td>
                      <td className="border border-gray-300 px-2 py-1.5 text-xs">{work.calismaTipi}</td>
                      <td className="border border-gray-300 px-2 py-1.5 text-xs">{work.baslangic}</td>
                      <td className="border border-gray-300 px-2 py-1.5 text-xs">{work.bitis}</td>
                      <td className="border border-gray-300 px-2 py-1.5 text-xs">
                        {!work.bitis || work.bitis === "--" ? (
                          <span className="inline-flex items-center px-2 py-0.5 rounded-sm text-[11px] bg-green-100 text-green-800 border border-green-300">
                            Devam Ediyor
                          </span>
                        ) : (
                          <span className="inline-flex items-center px-2 py-0.5 rounded-sm text-[11px] bg-gray-100 text-gray-800 border border-gray-300">
                            Tamamlandı
                          </span>
                        )}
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
            <AlertDialogTitle>İş Geçmişini Silmek İstediğinize Emin Misiniz?</AlertDialogTitle>
            <AlertDialogDescription>
              Bu işlem geri alınamaz. İş geçmişi kaydı kalıcı olarak silinecektir.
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

export default WorkHistoryManagement;
