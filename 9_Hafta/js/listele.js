const KAMPUS_ADLARI = {
    tandogan: "Tandoğan",
    cebeci: "Cebeci",
    golbasi: "Gölbaşı",
    diskapi: "Dışkapı",
    gumusdere: "Gümüşdere",
    kecioren: "Keçiören",
    sihhiye: "Sıhhiye (DTCF)"
};

const NEREDE_METINLERI = {
    bende: "Bulan kişide",
    guvenlik: "Güvenlikte",
    sekreterlik: "Fakülte sekreterliğinde",
    diger: "Diğer"
};

function tarihiGoster(tarih) {
    const parcalar = tarih.split("-");
    if (parcalar.length !== 3) {
        return tarih;
    }
    return parcalar[2] + "." + parcalar[1] + "." + parcalar[0];
}

function kampusAdiniGoster(kampus) {
    if (KAMPUS_ADLARI[kampus] !== undefined) {
        return KAMPUS_ADLARI[kampus];
    }
    return kampus;
}

function neredeMetniniGoster(ilan) {
    let metin = NEREDE_METINLERI[ilan.nerede];
    if (metin === undefined) {
        metin = "";
    }
    return metin;
}

function hucreOlustur(metin) {
    const hucre = document.createElement("td");
    hucre.textContent = metin;
    return hucre;
}

function butonOlustur(metin, adres, cizgili) {
    const baglanti = document.createElement("a");
    baglanti.href = adres;
    baglanti.textContent = metin;
    baglanti.classList.add("buton");
    if (cizgili === true) {
        baglanti.classList.add("buton-cizgili");
    }
    return baglanti;
}

// Arama kutusundaki geçerli metin (8. hafta). Boşsa tüm ilanlar gösterilir.
let aramaMetni = "";

function bosSatirOlustur(metin, sutunSayisi) {
    const satir = document.createElement("tr");
    const hucre = hucreOlustur(metin);
    hucre.colSpan = sutunSayisi;
    satir.appendChild(hucre);
    return satir;
}


// ---------- Kayıp ilanları (kampüs sayfaları) ----------
function kayipIlanSatiriOlustur(ilan) {
    const satir = document.createElement("tr");
    satir.appendChild(hucreOlustur(ilan.no));
    satir.appendChild(hucreOlustur(ilan.esyaAdi));
    satir.appendChild(hucreOlustur(ilan.yer));
    satir.appendChild(hucreOlustur(tarihiGoster(ilan.tarih)));
    satir.appendChild(hucreOlustur(ilan.aciklama));

    const butonlar = document.createElement("div");
    butonlar.classList.add("butonlar");
    butonlar.appendChild(butonOlustur("Yanıt Ver", "kayip_yanit_ver.html", false));
    butonlar.appendChild(butonOlustur("İlanı Kaldır", "kayip_ilan_kaldir.html", true));
    butonlar.appendChild(butonOlustur("Yanıtları Gör", "kayip_yanitlari.html", true));

    const islemHucresi = document.createElement("td");
    islemHucresi.appendChild(butonlar);
    satir.appendChild(islemHucresi);

    return satir;
}

function kayipIlanlariniListele() {
    const govde = document.querySelector("#kayipIlanListesi");
    if (govde === null) {
        return;
    }

    const kampus = document.body.dataset.kampus;

    let ilanlar = [];
    try {
        ilanlar = kayipIlanlariniGetir(kampus);
    } catch (hata) {
        ilanlar = [];
    }

    const toplam = ilanlar.length;
    ilanlar = ilanlardaAra(ilanlar, aramaMetni);

    govde.textContent = "";

    if (ilanlar.length === 0) {
        if (toplam === 0) {
            govde.appendChild(bosSatirOlustur("Henüz ilan yok.", 6));
        } else {
            govde.appendChild(bosSatirOlustur("Aramanıza uygun ilan bulunamadı.", 6));
        }
    } else {
        for (let i = 0; i < ilanlar.length; i++) {
            govde.appendChild(kayipIlanSatiriOlustur(ilanlar[i]));
        }
    }
}


// ---------- Bulunan eşyalar (kampüs sayfaları) ----------
function bulunanIlanSatiriOlustur(ilan) {
    const satir = document.createElement("tr");
    satir.appendChild(hucreOlustur(ilan.no));
    satir.appendChild(hucreOlustur(ilan.esyaAdi));
    satir.appendChild(hucreOlustur(ilan.yer));
    satir.appendChild(hucreOlustur(tarihiGoster(ilan.tarih)));

    const teslimAlindi = ilan.durum === DURUM_TESLIM_ALINDI;
    if (teslimAlindi) {
        satir.appendChild(hucreOlustur("Teslim alındı"));
    } else {
        satir.appendChild(hucreOlustur(neredeMetniniGoster(ilan)));
    }
    satir.appendChild(hucreOlustur(ilan.aciklama));

    const butonlar = document.createElement("div");
    butonlar.classList.add("butonlar");
    if (teslimAlindi === false) {
        butonlar.appendChild(butonOlustur("Teslim Aldım", "bulunan_teslim_aldim.html", false));
    }
    butonlar.appendChild(butonOlustur("İlanı Kaldır", "bulunan_ilan_kaldir.html", true));
    butonlar.appendChild(butonOlustur("Yanıtları Gör", "bulunan_teslim_yanitlari.html", true));

    const islemHucresi = document.createElement("td");
    islemHucresi.appendChild(butonlar);
    satir.appendChild(islemHucresi);

    return satir;
}

function bulunanIlanlariniListele() {
    const govde = document.querySelector("#bulunanIlanListesi");
    if (govde === null) {
        return;
    }

    const kampus = document.body.dataset.kampus;

    let ilanlar = [];
    try {
        ilanlar = bulunanIlanlariniGetir(kampus);
    } catch (hata) {
        ilanlar = [];
    }

    const toplam = ilanlar.length;
    ilanlar = ilanlardaAra(ilanlar, aramaMetni);

    govde.textContent = "";

    if (ilanlar.length === 0) {
        if (toplam === 0) {
            govde.appendChild(bosSatirOlustur("Henüz bulunan eşya ilanı yok.", 7));
        } else {
            govde.appendChild(bosSatirOlustur("Aramanıza uygun ilan bulunamadı.", 7));
        }
    } else {
        for (let i = 0; i < ilanlar.length; i++) {
            govde.appendChild(bulunanIlanSatiriOlustur(ilanlar[i]));
        }
    }
}


// ---------- Kayıp ilanlarına verilen yanıtlar (kayip_yanitlari.html) ----------
function yanitSatiriOlustur(yanit) {
    const satir = document.createElement("tr");
    satir.appendChild(hucreOlustur(kampusAdiniGoster(yanit.kampus)));
    satir.appendChild(hucreOlustur(yanit.ilanNo));
    satir.appendChild(hucreOlustur(yanit.teslimYeri));
    satir.appendChild(hucreOlustur(yanit.aciklama));
    return satir;
}

function kayipYanitlariniListele() {
    const govde = document.querySelector("#yanitListesi");
    if (govde === null) {
        return;
    }

    let yanitlar = [];
    try {
        yanitlar = kayipYanitlariniGetir();
    } catch (hata) {
        yanitlar = [];
    }

    govde.textContent = "";

    if (yanitlar.length === 0) {
        govde.appendChild(bosSatirOlustur("Henüz yanıt yok.", 4));
    } else {
        for (let i = 0; i < yanitlar.length; i++) {
            govde.appendChild(yanitSatiriOlustur(yanitlar[i]));
        }
    }
}


// ---------- "Teslim aldım" bildirimleri (bulunan_teslim_yanitlari.html) ----------
function teslimYanitSatiriOlustur(yanit) {
    const satir = document.createElement("tr");
    satir.appendChild(hucreOlustur(kampusAdiniGoster(yanit.kampus)));
    satir.appendChild(hucreOlustur(yanit.ilanNo));
    satir.appendChild(hucreOlustur(yanit.teslimAlinanYer));
    satir.appendChild(hucreOlustur(yanit.aciklama));
    return satir;
}

function bulunanTeslimYanitlariniListele() {
    const govde = document.querySelector("#teslimYanitListesi");
    if (govde === null) {
        return;
    }

    let yanitlar = [];
    try {
        yanitlar = bulunanTeslimYanitlariniGetir();
    } catch (hata) {
        yanitlar = [];
    }

    govde.textContent = "";

    if (yanitlar.length === 0) {
        govde.appendChild(bosSatirOlustur("Henüz teslim aldım bildirimi yok.", 4));
    } else {
        for (let i = 0; i < yanitlar.length; i++) {
            govde.appendChild(teslimYanitSatiriOlustur(yanitlar[i]));
        }
    }
}


// ---------- Arama formu (kampüs sayfaları, 8. hafta) ----------
const aramaFormu = document.querySelector("#aramaFormu");

if (aramaFormu !== null) {
    const aramaKutusu = document.querySelector("#aramaKutusu");
    const temizleButonu = document.querySelector("#aramaTemizle");

    aramaFormu.addEventListener("submit", function (olay) {
        olay.preventDefault();
        aramaMetni = aramaKutusu.value;
        kayipIlanlariniListele();
        bulunanIlanlariniListele();
    });

    temizleButonu.addEventListener("click", function () {
        aramaKutusu.value = "";
        aramaMetni = "";
        kayipIlanlariniListele();
        bulunanIlanlariniListele();
    });
}


kayipIlanlariniListele();
bulunanIlanlariniListele();
kayipYanitlariniListele();
bulunanTeslimYanitlariniListele();

window.addEventListener("pageshow", function () {
    kayipIlanlariniListele();
    bulunanIlanlariniListele();
    kayipYanitlariniListele();
    bulunanTeslimYanitlariniListele();
});