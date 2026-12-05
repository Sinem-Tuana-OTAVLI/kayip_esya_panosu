const ANAHTAR_KAYIP_ILANLARI = "kayipIlanlari";
const ANAHTAR_KAYIP_SAYACLARI = "kayipIlanSayaclari";
const ANAHTAR_BULUNAN_ILANLARI = "bulunanIlanlari";
const ANAHTAR_BULUNAN_SAYACLARI = "bulunanIlanSayaclari";
const ANAHTAR_KAYIP_YANITLARI = "kayipYanitlari";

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
