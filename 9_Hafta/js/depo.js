const ANAHTAR_KAYIP_ILANLARI = "kayipIlanlari";
const ANAHTAR_KAYIP_SAYACLARI = "kayipIlanSayaclari";
const ANAHTAR_BULUNAN_ILANLARI = "bulunanIlanlari";
const ANAHTAR_BULUNAN_SAYACLARI = "bulunanIlanSayaclari";
const ANAHTAR_KAYIP_YANITLARI = "kayipYanitlari";
const ANAHTAR_BULUNAN_YANITLARI = "bulunanTeslimYanitlari";

// Bulunan eşya ilanının durumu (7. hafta). Durum alanı olmayan eski ilanlar "bekliyor" sayılır.
const DURUM_BEKLIYOR = "bekliyor";
const DURUM_TESLIM_ALINDI = "teslimAlindi";

function listeyiOku(anahtar) {
    const metin = localStorage.getItem(anahtar);
    if (metin === null) {
        return [];
    }
    try {
        const liste = JSON.parse(metin);
        if (Array.isArray(liste)) {
            return liste;
        }
        return [];
    } catch (hata) {
        return [];
    }
}

function listeyiKaydet(anahtar, liste) {
    localStorage.setItem(anahtar, JSON.stringify(liste));
}

function nesneyiOku(anahtar) {
    const metin = localStorage.getItem(anahtar);
    if (metin === null) {
        return {};
    }
    try {
        const nesne = JSON.parse(metin);
        if (nesne !== null && typeof nesne === "object" && Array.isArray(nesne) === false) {
            return nesne;
        }
        return {};
    } catch (hata) {
        return {};
    }
}

function sonrakiIlanNoyuHesapla(sayacAnahtari, kampus) {
    const sayaclar = nesneyiOku(sayacAnahtari);
    let sonNo = 0;
    if (sayaclar[kampus] >= 1) {
        sonNo = Number(sayaclar[kampus]);
    }
    return sonNo + 1;
}

function ilanNoyuSayacaYaz(sayacAnahtari, kampus, no) {
    const sayaclar = nesneyiOku(sayacAnahtari);
    sayaclar[kampus] = no;
    localStorage.setItem(sayacAnahtari, JSON.stringify(sayaclar));
}

// Verilen listeden yalnızca seçilen kampüse ait kayıtları döndürür.
function kampusaGoreSuz(liste, kampus) {
    const sonuc = [];

    for (let i = 0; i < liste.length; i++) {
        if (liste[i].kampus === kampus) {
            sonuc.push(liste[i]);
        }
    }

    return sonuc;
}


// ---------- Kayıp ilanları (4. ve 5. hafta) ----------
function kayipIlaniKaydet(bilgi) {
    const no = sonrakiIlanNoyuHesapla(ANAHTAR_KAYIP_SAYACLARI, bilgi.kampus);

    const ilan = {
        no: no,
        kampus: bilgi.kampus,
        esyaAdi: bilgi.esyaAdi,
        yer: bilgi.yer,
        tarih: bilgi.tarih,
        aciklama: bilgi.aciklama,
        kod: bilgi.kod,
        olusturma: new Date().toISOString()
    };

    ilanNoyuSayacaYaz(ANAHTAR_KAYIP_SAYACLARI, bilgi.kampus, no);

    const ilanlar = listeyiOku(ANAHTAR_KAYIP_ILANLARI);
    ilanlar.push(ilan);
    listeyiKaydet(ANAHTAR_KAYIP_ILANLARI, ilanlar);

    return ilan;
}

function kayipIlanlariniGetir(kampus) {
    return kampusaGoreSuz(listeyiOku(ANAHTAR_KAYIP_ILANLARI), kampus);
}

// Seçilen kampüste bu numaralı bir kayıp ilanı var mı?
function kayipIlaniVarMi(kampus, no) {
    const ilanlar = kayipIlanlariniGetir(kampus);

    for (let i = 0; i < ilanlar.length; i++) {
        if (ilanlar[i].no === no) {
            return true;
        }
    }

    return false;
}


// ---------- Bulunan eşya ilanları (6. hafta) ----------
function bulunanIlaniKaydet(bilgi) {
    const no = sonrakiIlanNoyuHesapla(ANAHTAR_BULUNAN_SAYACLARI, bilgi.kampus);

    const ilan = {
        no: no,
        kampus: bilgi.kampus,
        esyaAdi: bilgi.esyaAdi,
        yer: bilgi.yer,
        tarih: bilgi.tarih,
        nerede: bilgi.nerede,
        aciklama: bilgi.aciklama,
        kod: bilgi.kod,
        durum: DURUM_BEKLIYOR,
        olusturma: new Date().toISOString()
    };

    ilanNoyuSayacaYaz(ANAHTAR_BULUNAN_SAYACLARI, bilgi.kampus, no);

    const ilanlar = listeyiOku(ANAHTAR_BULUNAN_ILANLARI);
    ilanlar.push(ilan);
    listeyiKaydet(ANAHTAR_BULUNAN_ILANLARI, ilanlar);

    return ilan;
}

function bulunanIlanlariniGetir(kampus) {
    return kampusaGoreSuz(listeyiOku(ANAHTAR_BULUNAN_ILANLARI), kampus);
}

// Seçilen kampüste bu numaralı bir bulunan eşya ilanı var mı?
function bulunanIlaniVarMi(kampus, no) {
    const ilanlar = bulunanIlanlariniGetir(kampus);

    for (let i = 0; i < ilanlar.length; i++) {
        if (ilanlar[i].no === no) {
            return true;
        }
    }

    return false;
}

// Bu bulunan eşya ilanı için daha önce "teslim aldım" bildirimi yapılmış mı?
function bulunanIlaniTeslimAlindiMi(kampus, no) {
    const ilanlar = bulunanIlanlariniGetir(kampus);

    for (let i = 0; i < ilanlar.length; i++) {
        if (ilanlar[i].no === no && ilanlar[i].durum === DURUM_TESLIM_ALINDI) {
            return true;
        }
    }

    return false;
}

// İlanın durumunu günceller; ilan bulunursa true döndürür.
function bulunanIlaninDurumunuGuncelle(kampus, no, durum) {
    const ilanlar = listeyiOku(ANAHTAR_BULUNAN_ILANLARI);

    for (let i = 0; i < ilanlar.length; i++) {
        if (ilanlar[i].kampus === kampus && ilanlar[i].no === no) {
            ilanlar[i].durum = durum;
            listeyiKaydet(ANAHTAR_BULUNAN_ILANLARI, ilanlar);
            return true;
        }
    }

    return false;
}


// ---------- Kayıp ilanlarına verilen yanıtlar (6. hafta) ----------
function kayipYanitiKaydet(bilgi) {
    const yanit = {
        kampus: bilgi.kampus,
        ilanNo: bilgi.ilanNo,
        teslimYeri: bilgi.teslimYeri,
        aciklama: bilgi.aciklama,
        olusturma: new Date().toISOString()
    };

    const yanitlar = listeyiOku(ANAHTAR_KAYIP_YANITLARI);
    yanitlar.push(yanit);
    listeyiKaydet(ANAHTAR_KAYIP_YANITLARI, yanitlar);

    return yanit;
}

function kayipYanitlariniGetir() {
    return listeyiOku(ANAHTAR_KAYIP_YANITLARI);
}


// ---------- "Teslim aldım" bildirimleri (7. hafta) ----------
function bulunanTeslimYanitiKaydet(bilgi) {
    const yanit = {
        kampus: bilgi.kampus,
        ilanNo: bilgi.ilanNo,
        teslimAlinanYer: bilgi.teslimAlinanYer,
        aciklama: bilgi.aciklama,
        olusturma: new Date().toISOString()
    };

    const yanitlar = listeyiOku(ANAHTAR_BULUNAN_YANITLARI);
    yanitlar.push(yanit);
    listeyiKaydet(ANAHTAR_BULUNAN_YANITLARI, yanitlar);

    bulunanIlaninDurumunuGuncelle(bilgi.kampus, bilgi.ilanNo, DURUM_TESLIM_ALINDI);

    return yanit;
}

function bulunanTeslimYanitlariniGetir() {
    return listeyiOku(ANAHTAR_BULUNAN_YANITLARI);
}



// ---------- Arama (8. hafta) ----------
// Büyük/küçük harf farkını yok sayması için metni küçük harfe çevirir.
function aramaMetniniDuzelt(metin) {
    return metin.trim().toLowerCase();
}

// Eşya adı, yer veya açıklamasında aranan metin geçen ilanları döndürür.
function ilanlardaAra(liste, aranan) {
    const aranacak = aramaMetniniDuzelt(aranan);
    if (aranacak === "") {
        return liste;
    }

    const sonuc = [];

    for (let i = 0; i < liste.length; i++) {
        const metin = aramaMetniniDuzelt(liste[i].esyaAdi + " " + liste[i].yer + " " + liste[i].aciklama);
        if (metin.indexOf(aranacak) !== -1) {
            sonuc.push(liste[i]);
        }
    }

    return sonuc;
}


// ---------- İlan kaldırma (8. hafta) ----------
// Sonuç: "yok" (ilan bulunamadı), "kodYanlis" (kod eşleşmedi) veya "silindi".
function ilaniKodlaKaldir(ilanAnahtari, yanitAnahtari, kampus, no, kod) {
    const ilanlar = listeyiOku(ilanAnahtari);
    let bulunanIlan = null;

    for (let i = 0; i < ilanlar.length; i++) {
        if (ilanlar[i].kampus === kampus && ilanlar[i].no === no) {
            bulunanIlan = ilanlar[i];
        }
    }

    if (bulunanIlan === null) {
        return "yok";
    }

    if (bulunanIlan.kod !== kod) {
        return "kodYanlis";
    }

    // Silinecek ilan dışındaki ilanları yeni listeye alıp kaydet.
    const kalanIlanlar = [];

    for (let i = 0; i < ilanlar.length; i++) {
        if (ilanlar[i] !== bulunanIlan) {
            kalanIlanlar.push(ilanlar[i]);
        }
    }

    listeyiKaydet(ilanAnahtari, kalanIlanlar);

    // İlana ait yanıtları da sil (sayaç ilerlemeye devam eder, numara yeniden kullanılmaz).
    const yanitlar = listeyiOku(yanitAnahtari);
    const kalanlar = [];

    for (let i = 0; i < yanitlar.length; i++) {
        if (yanitlar[i].kampus !== kampus || yanitlar[i].ilanNo !== no) {
            kalanlar.push(yanitlar[i]);
        }
    }

    listeyiKaydet(yanitAnahtari, kalanlar);

    return "silindi";
}

function kayipIlaniKaldir(kampus, no, kod) {
    return ilaniKodlaKaldir(ANAHTAR_KAYIP_ILANLARI, ANAHTAR_KAYIP_YANITLARI, kampus, no, kod);
}

function bulunanIlaniKaldir(kampus, no, kod) {
    return ilaniKodlaKaldir(ANAHTAR_BULUNAN_ILANLARI, ANAHTAR_BULUNAN_YANITLARI, kampus, no, kod);
}