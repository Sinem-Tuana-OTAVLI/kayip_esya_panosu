function tarihiGoster(tarih) {
    const parcalar = tarih.split("-");
    if (parcalar.length !== 3) {
        return tarih;
    }
    return parcalar[2] + "." + parcalar[1] + "." + parcalar[0];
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

function bosSatirOlustur() {
    const satir = document.createElement("tr");
    const hucre = hucreOlustur("Henüz ilan yok.");
    hucre.colSpan = 6;
    satir.appendChild(hucre);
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

    govde.textContent = "";

    if (ilanlar.length === 0) {
        govde.appendChild(bosSatirOlustur());
    } else {
        for (let i = 0; i < ilanlar.length; i++) {
            govde.appendChild(kayipIlanSatiriOlustur(ilanlar[i]));
        }
    }
}

kayipIlanlariniListele();