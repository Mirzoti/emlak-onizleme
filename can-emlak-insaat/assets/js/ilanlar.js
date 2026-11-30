/* =========================================================
   CAN EMLAK İNŞAAT — İLAN VE PROJE VERİLERİ
   Yeni ilan eklemek için aşağıdaki listeye bir blok kopyalayıp
   değerleri değiştirin. Fotoğraf eklemek için görselleri
   assets/img/ilanlar/ klasörüne koyup "gorseller" listesine
   dosya yolunu yazın. Liste boşsa site otomatik çizim gösterir.
   ---------------------------------------------------------
   durum : "satilik" | "kiralik"
   tip   : "Villa" | "Daire" | "Arsa" | "İşyeri"
   NOT: Aşağıdaki ilanlar örnektir, gerçek portföyle değiştirin.
   ========================================================= */

window.ILANLAR = [
  {
    id: "CE-1042", durum: "satilik", tip: "Villa", oda: "4+1",
    baslik: "Havuzlu müstakil villa, deniz manzaralı",
    konum: "Örnek Mah., Merkez", fiyat: 14750000,
    brut: 240, net: 205, arsa: 520, kat: "Bahçe + 2", yas: "0 (yeni)",
    isitma: "Yerden ısıtma", tapu: "Kat mülkiyeti, iskanlı", krediye: true,
    ozellikler: ["Özel havuz", "Deniz manzarası", "Akıllı ev", "Kapalı otopark", "Güneş paneli", "Ebeveyn banyosu"],
    aciklama: "Sakin bir sokakta, 520 m² arsa içinde konumlanmış yeni villa. Geniş salon bahçeye ve havuza açılıyor, üst katta ebeveyn banyolu yatak odası ve deniz gören teras var.",
    gorseller: [], tarih: "2026-10-12", oneCikan: true
  },
  {
    id: "CE-1039", durum: "satilik", tip: "Daire", oda: "3+1",
    baslik: "Site içinde ara kat daire, iskanlı",
    konum: "Örnek Mah., Merkez", fiyat: 5450000,
    brut: 135, net: 118, kat: "2 / 4", yas: "5",
    isitma: "Kombi (doğalgaz)", tapu: "Kat mülkiyeti", krediye: true,
    ozellikler: ["Site içinde", "Asansör", "Ortak havuz", "Güvenlik", "Ankastre mutfak"],
    aciklama: "Güvenlikli site içinde, güney cepheli 3+1 daire. Okul ve pazara yürüme mesafesinde, bakımlı ve hemen taşınmaya hazır.",
    gorseller: [], tarih: "2026-10-10", oneCikan: true
  },
  {
    id: "CE-1036", durum: "satilik", tip: "Arsa", oda: "",
    baslik: "Konut imarlı arsa, %30 emsal",
    konum: "Örnek Köyü", fiyat: 3200000,
    brut: 600, net: 600, kat: "—", yas: "—",
    isitma: "—", tapu: "Müstakil tapu", krediye: false, ada: "112", parsel: "7", emsal: "0.30",
    ozellikler: ["Konut imarlı", "Yola cepheli", "Elektrik yakın", "Düz arazi"],
    aciklama: "Köy merkezine yakın, 600 m² konut imarlı arsa. İki katlı villa projesine uygun, yola 20 m cephe.",
    gorseller: [], tarih: "2026-10-08", oneCikan: true
  },
  {
    id: "CE-1033", durum: "kiralik", tip: "Daire", oda: "2+1",
    baslik: "Eşyalı daire, denize 400 m",
    konum: "Sahil Mah.", fiyat: 22000,
    brut: 95, net: 82, kat: "1 / 3", yas: "8",
    isitma: "Klima", tapu: "—", krediye: false,
    ozellikler: ["Eşyalı", "Balkon", "Denize yakın", "Aidat 750 ₺"],
    aciklama: "Yıllık kiralık, tam eşyalı 2+1. Sahile yürüyerek 5 dakika, toplu taşımaya yakın.",
    gorseller: [], tarih: "2026-10-11", oneCikan: false
  },
  {
    id: "CE-1030", durum: "kiralik", tip: "İşyeri", oda: "",
    baslik: "Cadde üstü dükkan, asma katlı",
    konum: "Çarşı Mah.", fiyat: 35000,
    brut: 80, net: 72, kat: "Zemin + asma", yas: "12",
    isitma: "Klima", tapu: "—", krediye: false,
    ozellikler: ["Cadde cepheli", "Asma kat", "WC", "Vitrin camı"],
    aciklama: "Yoğun yaya trafiği olan cadde üzerinde, geniş vitrinli dükkan. Depozito 2 kira bedeli.",
    gorseller: [], tarih: "2026-10-09", oneCikan: false
  },
  {
    id: "CE-1028", durum: "satilik", tip: "Daire", oda: "2+1",
    baslik: "Can Konakları'nda bahçe katı, sıfır",
    konum: "Can Konakları", fiyat: 4100000,
    brut: 110, net: 94, kat: "Bahçe", yas: "0 (yeni)",
    isitma: "Kombi (doğalgaz)", tapu: "Kat mülkiyeti, iskanlı", krediye: true,
    ozellikler: ["60 m² bahçe", "Sıfır", "Otopark", "Isı yalıtımı"],
    aciklama: "Firmamızın teslim ettiği Can Konakları projesinden, 60 m² özel bahçeli sıfır daire.",
    gorseller: [], tarih: "2026-10-06", oneCikan: false
  },
  {
    id: "CE-1025", durum: "kiralik", tip: "Villa", oda: "3+1",
    baslik: "Yıllık kiralık bahçeli villa",
    konum: "Örnek Mah.", fiyat: 48000,
    brut: 180, net: 155, kat: "Bahçe + 1", yas: "6",
    isitma: "Şömine + klima", tapu: "—", krediye: false,
    ozellikler: ["300 m² bahçe", "Şömine", "Barbekü", "Evcil hayvan uygun"],
    aciklama: "Doğa içinde, 300 m² bahçeli 3+1 villa. Uzun dönem kiracı tercih edilir.",
    gorseller: [], tarih: "2026-10-04", oneCikan: false
  },
  {
    id: "CE-1021", durum: "satilik", tip: "Daire", oda: "1+1",
    baslik: "Yatırımlık 1+1, kiracılı",
    konum: "Sahil Mah.", fiyat: 2950000,
    brut: 62, net: 54, kat: "3 / 4", yas: "3",
    isitma: "Klima", tapu: "Kat mülkiyeti", krediye: true,
    ozellikler: ["Kiracılı", "Asansör", "Balkon", "Deniz manzarası"],
    aciklama: "Düzenli kira getirisi olan, denize yakın 1+1. Yatırım için uygun.",
    gorseller: [], tarih: "2026-10-01", oneCikan: false
  },
  {
    id: "CE-1018", durum: "satilik", tip: "Villa", oda: "3+1",
    baslik: "Zeytinlik içinde taş villa",
    konum: "Örnek Köyü", fiyat: 9800000,
    brut: 190, net: 165, arsa: 1200, kat: "Bahçe + 1", yas: "10",
    isitma: "Şömine + kombi", tapu: "Müstakil tapu", krediye: true,
    ozellikler: ["Taş yapı", "40 zeytin ağacı", "Kuyu", "Geniş veranda"],
    aciklama: "1.200 m² zeytinlik içinde, taş cepheli müstakil villa. Sakin köy yaşamı arayanlar için.",
    gorseller: [], tarih: "2026-09-28", oneCikan: false
  }
];

window.PROJELER = [
  {
    ad: "Can Konakları", durum: "Teslim edildi", kod: "done", ilerleme: 100, kat: 3,
    konut: "12 daire · 2+1 ve 3+1", tarih: "Teslim: Mayıs 2025",
    aciklama: "Bahçe katlı, ısı yalıtımlı, otoparklı 12 daire. Tüm daireler iskanlı teslim edildi."
  },
  {
    ad: "Can Bahçe Evleri", durum: "İnşaat sürüyor", kod: "wip", ilerleme: 65, kat: 2,
    konut: "8 villa · havuzlu", tarih: "Planlanan teslim: Haziran 2027",
    aciklama: "Her villaya özel havuz ve bahçe. Kaba inşaat tamamlandı, ince işler başladı. 3 villa satışta."
  },
  {
    ad: "Can Rezidans", durum: "Ön satışta", kod: "soon", ilerleme: 15, kat: 5,
    konut: "24 daire + 2 dükkan", tarih: "İnşaat başlangıcı: 2027 ilkbahar",
    aciklama: "Merkezde karma kullanımlı yapı. Ruhsat başvurusu aşamasında, ön satış fiyatları için arayın."
  }
];

window.FIRMA = {
  telefon: "0553 495 74 80",
  whatsapp: "905534957480",       /* başında 90, boşluksuz */
  eposta: "info@canemlakinsaat.com",
  adres: "Seferihisar, İzmir",
  saatler: "Pzt–Cmt 09:00–19:00",
  harita: "https://maps.google.com/?q=Can+Emlak+İnşaat+Seferihisar",
  formAdresi: ""                  /* ör. https://formspree.io/f/xxxx — boşsa form WhatsApp'a yönlendirir */
};
