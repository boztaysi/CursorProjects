export interface Graduate {
  id: string;
  ogrenciNo: string;
  tckn: string;
  ad: string;
  soyad: string;
  cinsiyet: string;
  uyruk: string;
  dogumTarihi: string;
  telefon: string;
  email: string;
  linkedinAdresi: string;
  orcid: string;
  adres: string;
  foto?: string;
  programBilgileri: ProgramBilgileri[];
  calismaDurumu: CalismaDurumu[];
  tezler: Tez[];
  yayinlar: Yayin[];
}

export interface ProgramBilgileri {
  birim: string;
  bolum: string;
  program: string;
  seviyesi: string;
  kayitTarihi: string;
  mezuniyetTarihi: string;
  tezDanisman: string;
}

export interface CalismaDurumu {
  pozisyon: string;
  kurum: string;
  calismaTipi: string;
  baslangic: string;
  bitis: string;
}

export interface Tez {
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
  esDanisman?: string;
}

export interface Yayin {
  tip: string;
  baslik: string;
  authors: string;
  source: string;
  year: string;
  citation: string;
}

export interface SearchCriteria {
  ogrenciNo: string;
  program: string;
  anabilimDali: string;
  ad: string;
  soyad: string;
  tcKimlikNo: string;
}
