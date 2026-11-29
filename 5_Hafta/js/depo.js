const ANAHTAR_KAYIP_ILANLARI = "kayipIlanlari";
const ANAHTAR_KAYIP_SAYACLARI = "kayipIlanSayaclari";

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
    const hepsi = listeyiOku(ANAHTAR_KAYIP_ILANLARI);
    const sonuc = [];

    for (let i = 0; i < hepsi.length; i++) {
        if (hepsi[i].kampus === kampus) {
            sonuc.push(hepsi[i]);
        }
    }

    return sonuc;
}