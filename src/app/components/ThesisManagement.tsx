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
import { graduateAPI, thesisAPI } from "../services/api";
import { Graduate } from "../types/graduate";
import { cn } from "./ui/utils";

interface ThesisFormData {
  id?: number;
  universite: string;
  enstitu: string;
  anabilimDali: string;
  program: string;
  tezNo: string;
  yazar: string;
  yil: string;
  tezTurkceAdi: string;
  tezIngilizceAdi: string;
  dili: string;
  tezTuru: string;
  danisman: string;
  esDanisman: string;
}

const ThesisManagement: React.FC = () => {
  const navigate = useNavigate();
  const [graduates, setGraduates] = useState<Graduate[]>([]);
  const [theses, setTheses] = useState<any[]>([]);
  const [selectedGraduateId, setSelectedGraduateId] = useState<string>("");
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [selectedThesisId, setSelectedThesisId] = useState<number | null>(null);
  const [editMode, setEditMode] = useState(false);
  const [open, setOpen] = useState(false);
  const [loadingGraduates, setLoadingGraduates] = useState(true);
  const [loadingTheses, setLoadingTheses] = useState(false);
  const [submitLoading, setSubmitLoading] = useState(false);

  useEffect(() => {
    let cancelled = false;
    graduateAPI.search({}).then((list) => { if (!cancelled) setGraduates(list); }).catch((err: any) => { if (err?.message === "UNAUTHORIZED") navigate("/login", { replace: true }); }).finally(() => { if (!cancelled) setLoadingGraduates(false); });
    return () => { cancelled = true; };
  }, [navigate]);

  useEffect(() => {
    if (!selectedGraduateId) { setTheses([]); return; }
    setLoadingTheses(true);
    thesisAPI.getByGraduate(Number(selectedGraduateId)).then(setTheses).catch((err: any) => { if (err?.message === "UNAUTHORIZED") navigate("/login", { replace: true }); }).finally(() => setLoadingTheses(false));
  }, [selectedGraduateId, navigate]);

  const selectedGraduate = graduates.find((g) => g.id === selectedGraduateId);

  const [formData, setFormData] = useState<ThesisFormData>({
    universite: "İstanbul Teknik Üniversitesi",
    enstitu: "",
    anabilimDali: "",
    program: "",
    tezNo: "",
    yazar: "",
    yil: "",
    tezTurkceAdi: "",
    tezIngilizceAdi: "",
    dili: "Türkçe",
    tezTuru: "",
    danisman: "",
    esDanisman: "",
  });

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const resetForm = () => {
    setFormData({
      universite: "İstanbul Teknik Üniversitesi",
      enstitu: "",
      anabilimDali: "",
      program: "",
      tezNo: "",
      yazar: "",
      yil: "",
      tezTurkceAdi: "",
      tezIngilizceAdi: "",
      dili: "Türkçe",
      tezTuru: "",
      danisman: "",
      esDanisman: "",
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
        universite: formData.universite,
        enstitu: formData.enstitu,
        anabilimDali: formData.anabilimDali,
        program: formData.program,
        tezNo: formData.tezNo,
        yazar: formData.yazar,
        yil: formData.yil,
        tezTurkceAdi: formData.tezTurkceAdi,
        tezIngilizceAdi: formData.tezIngilizceAdi,
        dili: formData.dili,
        tezTuru: formData.tezTuru,
        danisman: formData.danisman,
        esDanisman: formData.esDanisman || undefined,
      };
      if (editMode && formData.id != null) {
        await thesisAPI.update(formData.id, payload);
        alert("Tez başarıyla güncellendi!");
      } else {
        await thesisAPI.create(payload);
        alert("Tez başarıyla eklendi!");
      }
      setTheses(await thesisAPI.getByGraduate(Number(selectedGraduateId)));
      resetForm();
      setIsDialogOpen(false);
    } catch (err: any) {
      if (err?.message === "UNAUTHORIZED") navigate("/login", { replace: true });
      else alert("İşlem sırasında hata oluştu.");
    } finally {
      setSubmitLoading(false);
    }
  };

  const handleEdit = (thesis: any) => {
    setFormData({
      id: thesis.id,
      universite: thesis.universite || "",
      enstitu: thesis.enstitu || "",
      anabilimDali: thesis.anabilimDali || "",
      program: thesis.program || "",
      tezNo: thesis.tezNo || "",
      yazar: thesis.yazar || "",
      yil: thesis.yil || "",
      tezTurkceAdi: thesis.tezTurkceAdi || "",
      tezIngilizceAdi: thesis.tezIngilizceAdi || "",
      dili: thesis.dili || "",
      tezTuru: thesis.tezTuru || "",
      danisman: thesis.danisman || "",
      esDanisman: thesis.esDanisman || "",
    });
    setSelectedThesisId(thesis.id);
    setEditMode(true);
    setIsDialogOpen(true);
  };

  const handleDeleteClick = (thesisId: number) => {
    setSelectedThesisId(thesisId);
    setDeleteDialogOpen(true);
  };

  const handleDeleteConfirm = async () => {
    if (selectedThesisId == null) { setDeleteDialogOpen(false); return; }
    try {
      await thesisAPI.delete(selectedThesisId);
      if (selectedGraduateId) setTheses(await thesisAPI.getByGraduate(Number(selectedGraduateId)));
      alert("Tez başarıyla silindi!");
    } catch (err: any) {
      if (err?.message === "UNAUTHORIZED") navigate("/login", { replace: true });
      else alert("Silme sırasında hata oluştu.");
    }
    setDeleteDialogOpen(false);
    setSelectedThesisId(null);
  };

  const handleDialogOpenChange = (open: boolean) => {
    setIsDialogOpen(open);
    if (!open) {
      resetForm();
      setSelectedThesisId(null);
    }
  };

  const handleGraduateChange = (graduateId: string) => {
    setSelectedGraduateId(graduateId);
    const graduate = graduates.find(g => g.id === graduateId);
    if (graduate) {
      setFormData(prev => ({
        ...prev,
        yazar: `${graduate.ad} ${graduate.soyad}`
      }));
    }
  };

  return (
    <div>
      <div className="mb-3">
        <h1 className="text-[#0075C8] mb-1" style={{ fontSize: '16px', fontWeight: '400' }}>Tez Yönetimi</h1>
        <div className="text-xs text-gray-600">
          Ana Görünüm / Akademisyen İşlem Yönetim Paneli / Tez Yönetimi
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

      {/* Tez Listesi */}
      <div className="bg-white" style={{ border: '1px solid #ddd' }}>
        <div className="bg-[#0075C8] text-white px-3 py-2 flex justify-between items-center">
          <h2 style={{ fontSize: '14px', fontWeight: '400' }}>
            {selectedGraduate 
              ? `${selectedGraduate.ad} ${selectedGraduate.soyad} - Tez Listesi` 
              : "Tez Listesi"}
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
                Yeni Tez Ekle
              </button>
            </DialogTrigger>
            <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto rounded-none">
              <DialogHeader>
                <DialogTitle className="text-[#0075C8]">
                  {editMode ? "Tez Bilgilerini Güncelle" : "Yeni Tez Ekle"}
                </DialogTitle>
                <DialogDescription>
                  {editMode 
                    ? "Tez bilgilerini güncellemek için aşağıdaki formu doldurun." 
                    : "Yeni tez eklemek için aşağıdaki formu doldurun. * ile işaretli alanlar zorunludur."}
                </DialogDescription>
              </DialogHeader>
              
              <form onSubmit={handleSubmit}>
                <div className="bg-white">
                  <div className="bg-[#0075C8] text-white px-3 py-2">
                    <h3 className="text-sm" style={{ fontWeight: '400' }}>Tez Bilgileri</h3>
                  </div>
                  <div className="p-4 bg-gray-50">
                    <div className="grid grid-cols-2 gap-x-6 gap-y-3">
                      <div>
                        <Label htmlFor="universite" className="text-xs text-gray-700 mb-1 block" style={{ fontWeight: '400' }}>
                          Üniversite *
                        </Label>
                        <Input
                          id="universite"
                          required
                          value={formData.universite}
                          onChange={(e) => handleInputChange("universite", e.target.value)}
                          className="h-8 text-sm border-gray-300 rounded-none"
                        />
                      </div>

                      <div>
                        <Label htmlFor="enstitu" className="text-xs text-gray-700 mb-1 block" style={{ fontWeight: '400' }}>
                          Enstitü *
                        </Label>
                        <Input
                          id="enstitu"
                          required
                          value={formData.enstitu}
                          onChange={(e) => handleInputChange("enstitu", e.target.value)}
                          className="h-8 text-sm border-gray-300 rounded-none"
                        />
                      </div>

                      <div>
                        <Label htmlFor="anabilimDali" className="text-xs text-gray-700 mb-1 block" style={{ fontWeight: '400' }}>
                          Anabilim Dalı *
                        </Label>
                        <Input
                          id="anabilimDali"
                          required
                          value={formData.anabilimDali}
                          onChange={(e) => handleInputChange("anabilimDali", e.target.value)}
                          className="h-8 text-sm border-gray-300 rounded-none"
                        />
                      </div>

                      <div>
                        <Label htmlFor="program" className="text-xs text-gray-700 mb-1 block" style={{ fontWeight: '400' }}>
                          Program *
                        </Label>
                        <Input
                          id="program"
                          required
                          value={formData.program}
                          onChange={(e) => handleInputChange("program", e.target.value)}
                          className="h-8 text-sm border-gray-300 rounded-none"
                        />
                      </div>

                      <div>
                        <Label htmlFor="tezTuru" className="text-xs text-gray-700 mb-1 block" style={{ fontWeight: '400' }}>
                          Tez Türü *
                        </Label>
                        <Select
                          required
                          value={formData.tezTuru}
                          onValueChange={(value) => handleInputChange("tezTuru", value)}
                        >
                          <SelectTrigger className="h-8 text-sm border-gray-300 rounded-none">
                            <SelectValue placeholder="Seçiniz" />
                          </SelectTrigger>
                          <SelectContent className="rounded-none">
                            <SelectItem value="Yüksek Lisans">Yüksek Lisans</SelectItem>
                            <SelectItem value="Doktora">Doktora</SelectItem>
                            <SelectItem value="Tıpta Uzmanlık">Tıpta Uzmanlık</SelectItem>
                            <SelectItem value="Sanatta Yeterlik">Sanatta Yeterlik</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      <div>
                        <Label htmlFor="tezNo" className="text-xs text-gray-700 mb-1 block" style={{ fontWeight: '400' }}>
                          Tez No *
                        </Label>
                        <Input
                          id="tezNo"
                          required
                          value={formData.tezNo}
                          onChange={(e) => handleInputChange("tezNo", e.target.value)}
                          className="h-8 text-sm border-gray-300 rounded-none"
                        />
                      </div>

                      <div>
                        <Label htmlFor="yazar" className="text-xs text-gray-700 mb-1 block" style={{ fontWeight: '400' }}>
                          Yazar *
                        </Label>
                        <Input
                          id="yazar"
                          required
                          value={formData.yazar}
                          onChange={(e) => handleInputChange("yazar", e.target.value)}
                          className="h-8 text-sm border-gray-300 rounded-none"
                        />
                      </div>

                      <div>
                        <Label htmlFor="yil" className="text-xs text-gray-700 mb-1 block" style={{ fontWeight: '400' }}>
                          Yıl *
                        </Label>
                        <Input
                          id="yil"
                          required
                          value={formData.yil}
                          onChange={(e) => handleInputChange("yil", e.target.value)}
                          className="h-8 text-sm border-gray-300 rounded-none"
                          placeholder="2024"
                        />
                      </div>

                      <div>
                        <Label htmlFor="dili" className="text-xs text-gray-700 mb-1 block" style={{ fontWeight: '400' }}>
                          Dili *
                        </Label>
                        <Select
                          required
                          value={formData.dili}
                          onValueChange={(value) => handleInputChange("dili", value)}
                        >
                          <SelectTrigger className="h-8 text-sm border-gray-300 rounded-none">
                            <SelectValue placeholder="Seçiniz" />
                          </SelectTrigger>
                          <SelectContent className="rounded-none">
                            <SelectItem value="Türkçe">Türkçe</SelectItem>
                            <SelectItem value="İngilizce">İngilizce</SelectItem>
                            <SelectItem value="Almanca">Almanca</SelectItem>
                            <SelectItem value="Fransızca">Fransızca</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      <div>
                        <Label htmlFor="danisman" className="text-xs text-gray-700 mb-1 block" style={{ fontWeight: '400' }}>
                          Danışman *
                        </Label>
                        <Input
                          id="danisman"
                          required
                          value={formData.danisman}
                          onChange={(e) => handleInputChange("danisman", e.target.value)}
                          className="h-8 text-sm border-gray-300 rounded-none"
                          placeholder="Prof. Dr. Ad Soyad"
                        />
                      </div>

                      <div className="col-span-2">
                        <Label htmlFor="tezTurkceAdi" className="text-xs text-gray-700 mb-1 block" style={{ fontWeight: '400' }}>
                          Tez Türkçe Adı *
                        </Label>
                        <Textarea
                          id="tezTurkceAdi"
                          required
                          rows={2}
                          value={formData.tezTurkceAdi}
                          onChange={(e) => handleInputChange("tezTurkceAdi", e.target.value)}
                          className="text-sm border-gray-300 rounded-none"
                        />
                      </div>

                      <div className="col-span-2">
                        <Label htmlFor="tezIngilizceAdi" className="text-xs text-gray-700 mb-1 block" style={{ fontWeight: '400' }}>
                          Tez İngilizce Adı *
                        </Label>
                        <Textarea
                          id="tezIngilizceAdi"
                          required
                          rows={2}
                          value={formData.tezIngilizceAdi}
                          onChange={(e) => handleInputChange("tezIngilizceAdi", e.target.value)}
                          className="text-sm border-gray-300 rounded-none"
                        />
                      </div>

                      <div className="col-span-2">
                        <Label htmlFor="esDanisman" className="text-xs text-gray-700 mb-1 block" style={{ fontWeight: '400' }}>
                          Eş Danışman
                        </Label>
                        <Input
                          id="esDanisman"
                          value={formData.esDanisman}
                          onChange={(e) => handleInputChange("esDanisman", e.target.value)}
                          className="h-8 text-sm border-gray-300 rounded-none"
                          placeholder="Doç. Dr. Ad Soyad (Opsiyonel)"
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
          {!selectedGraduateId ? (
            <div className="text-gray-500 text-center py-8 text-sm">
              Tez listesini görüntülemek için lütfen yukarıdan bir mezun seçiniz.
            </div>
          ) : loadingGraduates || loadingTheses ? (
            <div className="text-gray-500 text-center py-8 text-sm">Yükleniyor...</div>
          ) : theses.length === 0 ? (
            <div className="text-gray-500 text-center py-8 text-sm">
              Seçilen mezuna ait tez kaydı bulunmamaktadır.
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
                      Tez No
                    </th>
                    <th className="border border-gray-300 px-2 py-1.5 text-left text-xs text-[#5a5a5a]" style={{ fontWeight: '600' }}>
                      Tez Türü
                    </th>
                    <th className="border border-gray-300 px-2 py-1.5 text-left text-xs text-[#5a5a5a]" style={{ fontWeight: '600' }}>
                      Tez Adı
                    </th>
                    <th className="border border-gray-300 px-2 py-1.5 text-left text-xs text-[#5a5a5a]" style={{ fontWeight: '600' }}>
                      Yıl
                    </th>
                    <th className="border border-gray-300 px-2 py-1.5 text-left text-xs text-[#5a5a5a]" style={{ fontWeight: '600' }}>
                      Danışman
                    </th>
                    <th className="border border-gray-300 px-2 py-1.5 text-left text-xs text-[#5a5a5a]" style={{ fontWeight: '600' }}>
                      Dil
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {theses.map((thesis) => (
                    <tr key={thesis.id} className="hover:bg-white">
                      <td className="border border-gray-300 px-2 py-1.5">
                        <div className="flex gap-1">
                          <Button
                            onClick={() => handleEdit(thesis)}
                            className="bg-[#0075C8] hover:bg-[#0060a0] text-white h-6 px-2 text-[11px] rounded-none flex items-center gap-1"
                            style={{ fontWeight: '400' }}
                          >
                            <Pencil className="h-3 w-3" />
                            Düzenle
                          </Button>
                          <Button
                            onClick={() => handleDeleteClick(thesis.id)}
                            className="bg-red-600 hover:bg-red-700 text-white h-6 px-2 text-[11px] rounded-none flex items-center gap-1"
                            style={{ fontWeight: '400' }}
                          >
                            <Trash2 className="h-3 w-3" />
                            Sil
                          </Button>
                        </div>
                      </td>
                      <td className="border border-gray-300 px-2 py-1.5 text-xs">{thesis.tezNo}</td>
                      <td className="border border-gray-300 px-2 py-1.5 text-xs">{thesis.tezTuru}</td>
                      <td className="border border-gray-300 px-2 py-1.5 text-xs max-w-md">
                        <div className="truncate" title={thesis.tezTurkceAdi}>
                          {thesis.tezTurkceAdi}
                        </div>
                      </td>
                      <td className="border border-gray-300 px-2 py-1.5 text-xs">{thesis.yil}</td>
                      <td className="border border-gray-300 px-2 py-1.5 text-xs">{thesis.danisman}</td>
                      <td className="border border-gray-300 px-2 py-1.5 text-xs">{thesis.dili}</td>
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
            <AlertDialogTitle>Tezi Silmek İstediğinize Emin Misiniz?</AlertDialogTitle>
            <AlertDialogDescription>
              Bu işlem geri alınamaz. Tez kaydı kalıcı olarak silinecektir.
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

export default ThesisManagement;
