import { Graduate } from "../types/graduate";

export const mockGraduates: Graduate[] = [
  {
    id: "1",
    ogrenciNo: "12345678912",
    tckn: "12345678912",
    ad: "Ahmet",
    soyad: "Kaya",
    cinsiyet: "Erkek",
    uyruk: "Türkiye Cumhuriyeti",
    dogumTarihi: "15.03.1998",
    telefon: "+90 532 421 1132",
    email: "ahmet.kaya23@itu.edu.tr",
    linkedinAdresi: "linkedin.com/in/ahmetkaya",
    orcid: "0000-0002-4211-1324",
    adres: "Etlik, Mevlana Mah. Şehit Ferdi Efe Cd. 06100 Etlik - Keçiören - Ankara",
    foto: "https://images.unsplash.com/photo-1600180758890-6b94519a8ba6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBtYWxlJTIwc3R1ZGVudCUyMHBvcnRyYWl0fGVufDF8fHx8MTc3MjYyNjEyOXww&ixlib=rb-4.1.0&q=80&w=1080",
    programBilgileri: [
      {
        birim: "Lisansüstü Eğitim Enstitüsü",
        bolum: "Endüstri Mühendisliği",
        program: "Endüstri Mühendisliği Yüksek Lisans",
        seviyesi: "Yüksek Lisans",
        kayitTarihi: "15.09.2021",
        mezuniyetTarihi: "05.02.2024",
        tezDanisman: "Prof. Dr. Ayşe Demir"
      }
    ],
    calismaDurumu: [
      {
        pozisyon: "Veri Bilimci",
        kurum: "Arçelik",
        calismaTipi: "Tam Zamanlı",
        baslangic: "03.2024",
        bitis: "--"
      },
      {
        pozisyon: "İş Analisti",
        kurum: "Trendyol",
        calismaTipi: "Tam Zamanlı",
        baslangic: "06.2023",
        bitis: "02.2024"
      },
      {
        pozisyon: "Stajyer Mühendis",
        kurum: "Aselsan",
        calismaTipi: "Tam Zamanlı",
        baslangic: "07.2022",
        bitis: "09.2022"
      },
      {
        pozisyon: "Proje Asistanı",
        kurum: "Türk Telekom",
        calismaTipi: "Yarı Zamanlı",
        baslangic: "06.2021",
        bitis: "08.2021"
      }
    ],
    tezler: [
      {
        universite: "İstanbul Teknik Üniversitesi",
        enstitu: "Lisansüstü Eğitim Enstitüsü",
        anabilimDali: "Endüstri Mühendisliği",
        program: "Endüstri Mühendisliği Yüksek Lisans",
        tezNo: "785432",
        yazar: "Ahmet Kaya",
        yil: "2024",
        tezTurkceAdi: "Yapay Zeka Destekli Üretim Optimizasyonu: Otomotiv Sektöründe Bir Uygulama",
        tezIngilizceAdi: "AI-Powered Production Optimization: An Application in Automotive Industry",
        dili: "Türkçe",
        tezTuru: "Yüksek Lisans",
        danisman: "Prof. Dr. Ayşe Demir",
        esDanisman: "Doç. Dr. Mehmet Yılmaz"
      }
    ],
    yayinlar: [
      {
        tip: "Makale",
        baslik: "Machine Learning Approaches for Production Planning in Industry 4.0",
        authors: "Kaya, A., Demir, A., Yılmaz, M.",
        source: "Journal of Manufacturing Systems, Vol. 68, pp. 245-258",
        year: "2024",
        citation: "15"
      },
      {
        tip: "Konferans Bildirisi",
        baslik: "Optimization of Supply Chain Networks Using Deep Learning",
        authors: "Kaya, A., Demir, A.",
        source: "International Conference on Industrial Engineering, İstanbul, Turkey",
        year: "2023",
        citation: "8"
      },
      {
        tip: "Makale",
        baslik: "Predictive Maintenance in Smart Factories: A Data-Driven Approach",
        authors: "Kaya, A., Yılmaz, M., Öztürk, S.",
        source: "Computers & Industrial Engineering, Vol. 172, Article 108615",
        year: "2023",
        citation: "22"
      }
    ]
  },
  {
    id: "2",
    ogrenciNo: "32456781924",
    tckn: "32456781924",
    ad: "Zeynep",
    soyad: "Demir",
    cinsiyet: "Kadın",
    uyruk: "Türkiye Cumhuriyeti",
    dogumTarihi: "22.08.2000",
    telefon: "+90 535 251 1174",
    email: "zeynep.demir74@itu.edu.tr",
    linkedinAdresi: "linkedin.com/in/zeynepdemir",
    orcid: "0000-0003-2511-7456",
    adres: "Beşiktaş, İstanbul",
    programBilgileri: [
      {
        birim: "Mühendislik Fakültesi",
        bolum: "Bilgisayar Mühendisliği",
        program: "Bilgisayar Mühendisliği Lisans",
        seviyesi: "Lisans",
        kayitTarihi: "15.09.2018",
        mezuniyetTarihi: "25.06.2023",
        tezDanisman: "--"
      }
    ],
    calismaDurumu: [
      {
        pozisyon: "Yazılım Geliştirici",
        kurum: "Microsoft",
        calismaTipi: "Tam Zamanlı",
        baslangic: "07.2023",
        bitis: "--"
      }
    ],
    tezler: [],
    yayinlar: []
  },
  {
    id: "3",
    ogrenciNo: "24567891235",
    tckn: "24567891235",
    ad: "Emre",
    soyad: "Şahin",
    cinsiyet: "Erkek",
    uyruk: "Türkiye Cumhuriyeti",
    dogumTarihi: "10.11.1999",
    telefon: "+90 533 251 1168",
    email: "emre.sahin18@itu.edu.tr",
    linkedinAdresi: "linkedin.com/in/emresahin",
    orcid: "0000-0001-2511-6834",
    adres: "Kadıköy, İstanbul",
    programBilgileri: [
      {
        birim: "İşletme Fakültesi",
        bolum: "İşletme",
        program: "İşletme Yönetimi Lisans",
        seviyesi: "Lisans",
        kayitTarihi: "15.09.2019",
        mezuniyetTarihi: "20.06.2023",
        tezDanisman: "--"
      }
    ],
    calismaDurumu: [
      {
        pozisyon: "İş Analisti",
        kurum: "Deloitte",
        calismaTipi: "Tam Zamanlı",
        baslangic: "08.2023",
        bitis: "--"
      }
    ],
    tezler: [],
    yayinlar: []
  },
  {
    id: "4",
    ogrenciNo: "31245678942",
    tckn: "31245678942",
    ad: "İrem",
    soyad: "Yıldız",
    cinsiyet: "Kadın",
    uyruk: "Türkiye Cumhuriyeti",
    dogumTarihi: "05.04.1997",
    telefon: "+90 537 251 1158",
    email: "irem.yildiz58@itu.edu.tr",
    linkedinAdresi: "linkedin.com/in/iremyildiz",
    orcid: "0000-0002-2511-5892",
    adres: "Şişli, İstanbul",
    programBilgileri: [
      {
        birim: "Mimarlık Fakültesi",
        bolum: "Mimarlık",
        program: "Mimarlık Lisans",
        seviyesi: "Lisans",
        kayitTarihi: "15.09.2017",
        mezuniyetTarihi: "15.07.2022",
        tezDanisman: "--"
      }
    ],
    calismaDurumu: [
      {
        pozisyon: "Mimar",
        kurum: "Tabanoglu Architects",
        calismaTipi: "Tam Zamanlı",
        baslangic: "09.2022",
        bitis: "--"
      }
    ],
    tezler: [],
    yayinlar: []
  },
  {
    id: "5",
    ogrenciNo: "65432198731",
    tckn: "65432198731",
    ad: "Yılmaz",
    soyad: "Arslan",
    cinsiyet: "Erkek",
    uyruk: "Türkiye Cumhuriyeti",
    dogumTarihi: "18.07.1996",
    telefon: "+90 531 251 1169",
    email: "lara.arslan62@itu.edu.tr",
    linkedinAdresi: "linkedin.com/in/laraarslan",
    orcid: "0000-0003-2511-6422",
    adres: "Çankaya, Ankara",
    programBilgileri: [
      {
        birim: "Hukuk Fakültesi",
        bolum: "Hukuk",
        program: "Hukuk Lisans",
        seviyesi: "Lisans",
        kayitTarihi: "15.09.2016",
        mezuniyetTarihi: "30.06.2021",
        tezDanisman: "--"
      }
    ],
    calismaDurumu: [
      {
        pozisyon: "Avukat",
        kurum: "Kolcuoğlu Demirkan Koçaklı",
        calismaTipi: "Tam Zamanlı",
        baslangic: "09.2021",
        bitis: "--"
      }
    ],
    tezler: [],
    yayinlar: []
  },
  {
    id: "6",
    ogrenciNo: "32165487945",
    tckn: "32165487945",
    ad: "Mehmet",
    soyad: "Aydın",
    cinsiyet: "Erkek",
    uyruk: "Türkiye Cumhuriyeti",
    dogumTarihi: "12.09.2000",
    telefon: "+90 534 251 1151",
    email: "mehmet.aydin75@itu.edu.tr",
    linkedinAdresi: "linkedin.com/in/mehmetaydin",
    orcid: "0000-0003-2511-5145",
    adres: "Ümraniye, İstanbul",
    programBilgileri: [
      {
        birim: "Mühendislik Fakültesi",
        bolum: "Elektrik-Elektronik Mühendisliği",
        program: "Elektrik-Elektronik Mühendisliği Lisans",
        seviyesi: "Lisans",
        kayitTarihi: "15.09.2018",
        mezuniyetTarihi: "22.06.2023",
        tezDanisman: "--"
      }
    ],
    calismaDurumu: [
      {
        pozisyon: "Elektrik Mühendisi",
        kurum: "Siemens",
        calismaTipi: "Tam Zamanlı",
        baslangic: "08.2023",
        bitis: "--"
      }
    ],
    tezler: [],
    yayinlar: []
  },
  {
    id: "7",
    ogrenciNo: "41235678923",
    tckn: "41235678923",
    ad: "Hasan",
    soyad: "Gürsoy",
    cinsiyet: "Erkek",
    uyruk: "Türkiye Cumhuriyeti",
    dogumTarihi: "27.01.1999",
    telefon: "+90 538 251 1181",
    email: "aydin.gursoy31@itu.edu.tr",
    linkedinAdresi: "linkedin.com/in/aydingursoy",
    orcid: "0000-0003-2511-8177",
    adres: "Nilüfer, Bursa",
    programBilgileri: [
      {
        birim: "İktisadi ve İdari Bilimler Fakültesi",
        bolum: "Ekonomi",
        program: "Ekonomi Lisans",
        seviyesi: "Lisans",
        kayitTarihi: "15.09.2019",
        mezuniyetTarihi: "25.06.2023",
        tezDanisman: "--"
      }
    ],
    calismaDurumu: [
      {
        pozisyon: "Finansal Analist",
        kurum: "Garanti BBVA",
        calismaTipi: "Tam Zamanlı",
        baslangic: "09.2023",
        bitis: "--"
      }
    ],
    tezler: [],
    yayinlar: []
  },
  {
    id: "8",
    ogrenciNo: "56123489713",
    tckn: "56123489713",
    ad: "Eda",
    soyad: "Koç",
    cinsiyet: "Kadın",
    uyruk: "Türkiye Cumhuriyeti",
    dogumTarihi: "08.05.1996",
    telefon: "+90 539 251 1191",
    email: "eda.koc12@itu.edu.tr",
    linkedinAdresi: "linkedin.com/in/hasankoc",
    orcid: "0000-0001-2511-9126",
    adres: "Karşıyaka, İzmir",
    programBilgileri: [
      {
        birim: "Tıp Fakültesi",
        bolum: "Tıp",
        program: "Tıp Doktorluğu",
        seviyesi: "Lisans",
        kayitTarihi: "15.09.2016",
        mezuniyetTarihi: "30.06.2022",
        tezDanisman: "--"
      }
    ],
    calismaDurumu: [
      {
        pozisyon: "Araştırma Görevlisi",
        kurum: "İTÜ Tıp Fakültesi",
        calismaTipi: "Tam Zamanlı",
        baslangic: "09.2022",
        bitis: "--"
      }
    ],
    tezler: [
      {
        universite: "İstanbul Teknik Üniversitesi",
        enstitu: "Sağlık Bilimleri Enstitüsü",
        anabilimDali: "Tıp",
        program: "Tıp Uzmanlığı",
        tezNo: "823467",
        yazar: "Eda Koç",
        yil: "2023",
        tezTurkceAdi: "Kardiyovasküler Hastalıklarda Erken Teşhis Yöntemleri",
        tezIngilizceAdi: "Early Diagnosis Methods in Cardiovascular Diseases",
        dili: "İngilizce",
        tezTuru: "Tıpta Uzmanlık",
        danisman: "Prof. Dr. Selim Aydın"
      },
      {
        universite: "İstanbul Teknik Üniversitesi",
        enstitu: "Sağlık Bilimleri Enstitüsü",
        anabilimDali: "Tıp",
        program: "Tıp Doktorası",
        tezNo: "923481",
        yazar: "Eda Koç",
        yil: "2022",
        tezTurkceAdi: "Genetik Faktörlerin Kanser Gelişimindeki Rolü",
        tezIngilizceAdi: "The Role of Genetic Factors in Cancer Development",
        dili: "İngilizce",
        tezTuru: "Doktora",
        danisman: "Prof. Dr. Selim Aydın",
        esDanisman: "Doç. Dr. Elif Yılmaz"
      }
    ],
    yayinlar: [
      {
        yayinTuru: "Dergi Makalesi",
        makaleBasligi: "Novel Biomarkers for Early Detection of Cardiovascular Diseases",
        yazarlar: "Koç, E., Aydın, S., Yılmaz, E.",
        dergiAdi: "European Journal of Cardiology",
        yayinYili: "2024",
        cilt: "45",
        sayi: "3",
        sayfalar: "412-428",
        doi: "10.1016/j.ejc.2024.03.015",
        issn: "0195-668X",
        ozet: "Bu çalışma kardiyovasküler hastalıkların erken tespiti için yeni biyobelirteçleri araştırmaktadır.",
        anahtar_kelimeler: "kardiyovasküler hastalıklar, biyobelirteç, erken teşhis"
      },
      {
        yayinTuru: "Dergi Makalesi",
        makaleBasligi: "Genetic Mutations and Their Impact on Cancer Progression",
        yazarlar: "Koç, E., Aydın, S.",
        dergiAdi: "Nature Genetics",
        yayinYili: "2023",
        cilt: "56",
        sayi: "",
        sayfalar: "892-905",
        doi: "10.1038/s41588-023-01425-7",
        issn: "1061-4036",
        ozet: "Genetik mutasyonların kanser ilerlemesindeki etkisi üzerine kapsamlı bir inceleme.",
        anahtar_kelimeler: "genetik mutasyon, kanser, tümör gelişimi"
      },
      {
        yayinTuru: "Konferans Bildirisi",
        makaleBasligi: "Machine Learning Applications in Cardiovascular Disease Prediction",
        yazarlar: "Koç, E., Yılmaz, E., Demir, T.",
        konferansAdi: "International Conference on Medical AI",
        konferansYeri: "Boston, USA",
        konferansTarihi: "2023-05-15",
        yayinYili: "2023",
        doi: "10.1109/ICMAI.2023.00234",
        ozet: "Kardiyovasküler hastalık tahmininde makine öğrenmesi uygulamaları.",
        anahtar_kelimeler: "makine öğrenmesi, kardiyovasküler hastalık, tahmin modeli"
      },
      {
        yayinTuru: "Kitap Bölümü",
        makaleBasligi: "Modern Approaches in Cardiology: From Diagnosis to Treatment",
        yazarlar: "Koç, E., Aydın, S.",
        dergiAdi: "Advances in Cardiovascular Medicine",
        yayinYili: "2022",
        sayfalar: "145-168",
        doi: "10.1007/978-3-030-12345-6_8",
        ozet: "Kardiyolojide modern yaklaşımlar: teşhisten tedaviye kapsamlı bir rehber.",
        anahtar_kelimeler: "kardiyoloji, teşhis, tedavi"
      },
      {
        yayinTuru: "Dergi Makalesi",
        makaleBasligi: "CRISPR-Based Gene Therapy for Cancer Treatment",
        yazarlar: "Koç, E., Yılmaz, E., Özkan, M.",
        dergiAdi: "Cell",
        yayinYili: "2022",
        cilt: "184",
        sayi: "12",
        sayfalar: "3142-3158",
        doi: "10.1016/j.cell.2022.05.023",
        issn: "0092-8674",
        ozet: "CRISPR tabanlı gen terapisinin kanser tedavisindeki uygulamaları.",
        anahtar_kelimeler: "CRISPR, gen terapisi, kanser tedavisi"
      }
    ]
  },
  {
    id: "9",
    ogrenciNo: "56123489713",
    tckn: "56123489713",
    ad: "Ceyda",
    soyad: "Demirtaş",
    cinsiyet: "Kadın",
    uyruk: "Türkiye Cumhuriyeti",
    dogumTarihi: "14.12.2000",
    telefon: "+90 530 251 1194",
    email: "ceyda.demirtas92@itu.edu.tr",
    linkedinAdresi: "linkedin.com/in/edakoctas",
    orcid: "0000-0003-2511-9941",
    adres: "Bornova, İzmir",
    programBilgileri: [
      {
        birim: "İletişim Fakültesi",
        bolum: "Gazetecilik",
        program: "Gazetecilik Lisans",
        seviyesi: "Lisans",
        kayitTarihi: "15.09.2018",
        mezuniyetTarihi: "28.06.2023",
        tezDanisman: "--"
      }
    ],
    calismaDurumu: [
      {
        pozisyon: "İçerik Editörü",
        kurum: "Hürriyet",
        calismaTipi: "Tam Zamanlı",
        baslangic: "08.2023",
        bitis: "--"
      }
    ],
    tezler: [],
    yayinlar: []
  },
  {
    id: "10",
    ogrenciNo: "98765431215",
    tckn: "98765431215",
    ad: "Deniz",
    soyad: "Soylu",
    cinsiyet: "Kadın",
    uyruk: "Türkiye Cumhuriyeti",
    dogumTarihi: "30.06.1999",
    telefon: "+90 531 251 1176",
    email: "yasemin.soylu90@itu.edu.tr",
    linkedinAdresi: "linkedin.com/in/zysnisbis",
    orcid: "0000-0002-2511-9421",
    adres: "Çankaya, Ankara",
    programBilgileri: [
      {
        birim: "Fen Edebiyat Fakültesi",
        bolum: "Matematik",
        program: "Matematik Lisans",
        seviyesi: "Lisans",
        kayitTarihi: "15.09.2019",
        mezuniyetTarihi: "20.06.2023",
        tezDanisman: "--"
      }
    ],
    calismaDurumu: [
      {
        pozisyon: "Veri Analisti",
        kurum: "Turkcell",
        calismaTipi: "Tam Zamanlı",
        baslangic: "07.2023",
        bitis: "--"
      }
    ],
    tezler: [],
    yayinlar: []
  },
  {
    id: "11",
    ogrenciNo: "98765431215",
    tckn: "98765431215",
    ad: "Deniz",
    soyad: "Duran",
    cinsiyet: "Erkek",
    uyruk: "Türkiye Cumhuriyeti",
    dogumTarihi: "19.02.1997",
    telefon: "+90 537 251 1176",
    email: "deniz.duran18@itu.edu.tr",
    linkedinAdresi: "linkedin.com/in/danizdun",
    orcid: "0000-0002-2511-9042",
    adres: "Çankaya, Ankara",
    programBilgileri: [
      {
        birim: "Mühendislik Fakültesi",
        bolum: "Makine Mühendisliği",
        program: "Makine Mühendisliği Lisans",
        seviyesi: "Lisans",
        kayitTarihi: "15.09.2017",
        mezuniyetTarihi: "24.06.2022",
        tezDanisman: "--"
      }
    ],
    calismaDurumu: [
      {
        pozisyon: "Makine Mühendisi",
        kurum: "TOFAŞ",
        calismaTipi: "Tam Zamanlı",
        baslangic: "09.2022",
        bitis: "--"
      }
    ],
    tezler: [],
    yayinlar: []
  },
  {
    id: "12",
    ogrenciNo: "98765431215",
    tckn: "98765431215",
    ad: "Yasemin",
    soyad: "Duran",
    cinsiyet: "Kadın",
    uyruk: "Türkiye Cumhuriyeti",
    dogumTarihi: "03.10.2000",
    telefon: "+90 537 251 1176",
    email: "deniz.duran18@itu.edu.tr",
    linkedinAdresi: "linkedin.com/in/danizdun",
    orcid: "0000-0002-2511-9042",
    adres: "Nilüfer, Bursa",
    programBilgileri: [
      {
        birim: "Mühendislik Fakültesi",
        bolum: "İnşaat Mühendisliği",
        program: "İnşaat Mühendisliği Lisans",
        seviyesi: "Lisans",
        kayitTarihi: "15.09.2018",
        mezuniyetTarihi: "22.06.2023",
        tezDanisman: "--"
      }
    ],
    calismaDurumu: [
      {
        pozisyon: "İnşaat Mühendisi",
        kurum: "Rönesans Holding",
        calismaTipi: "Tam Zamanlı",
        baslangic: "08.2023",
        bitis: "--"
      }
    ],
    tezler: [],
    yayinlar: []
  }
];
