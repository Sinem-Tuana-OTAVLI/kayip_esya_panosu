function hataGoster(metin) {
    const kutu = document.querySelector("#mesaj");
    kutu.textContent = metin;
    kutu.classList.remove("basari");
    kutu.classList.add("hata");
}

function basariGoster(metin) {
    const kutu = document.querySelector("#mesaj");
    kutu.textContent = metin;
    kutu.classList.remove("hata");
    kutu.classList.add("basari");
}

function mesajiTemizle() {
    const kutu = document.querySelector("#mesaj");
    kutu.textContent = "";
    kutu.classList.remove("hata");
    kutu.classList.remove("basari");
}

function doluMu(alan, metin) {
    if (alan.value.trim() === "") {
        hataGoster(metin);
        return false;
    }
    return true;
}

function ilanNoGecerliMi(alan) {
    const sayi = Number(alan.value);
    if (sayi < 1 || sayi % 1 !== 0) {
        hataGoster("Lütfen geçerli bir ilan no girin (1, 2, 3 gibi).");
        return false;
    }
    return true;
}

function kodGecerliMi(alan) {
    const kod = alan.value;
    let gecerli = true;

    if (kod.length !== 4) {
        gecerli = false;
    }

    for (let i = 0; i < kod.length; i++) {
        if (kod[i] < "0" || kod[i] > "9") {
            gecerli = false;
        }
    }

    if (gecerli === false) {
        hataGoster("Kaldırma kodu tam 4 haneli bir sayı olmalıdır (örn. 1234).");
        return false;
    }
    return true;
}

function kodlarAyniMi(kod, kodTekrar) {
    if (kod.value !== kodTekrar.value) {
        hataGoster("Girdiğiniz iki kod aynı değil, lütfen tekrar kontrol edin.");
        return false;
    }
    return true;
}


// ---------- 1) Kayıp ilanı ver (kayip_ilan_ver.html) ----------
const kayipIlanFormu = document.querySelector("#kayipIlanFormu");

if (kayipIlanFormu !== null) {
    kayipIlanFormu.addEventListener("submit", function (olay) {
        olay.preventDefault();   // sayfanın yenilenmesini engeller
        mesajiTemizle();

        const kampus = document.querySelector("#kampus");
        const esyaAdi = document.querySelector("#esyaAdi");
        const yer = document.querySelector("#yer");
        const tarih = document.querySelector("#tarih");
        const aciklama = document.querySelector("#aciklama");
        const kod = document.querySelector("#kod");
        const kodTekrar = document.querySelector("#kodTekrar");

        if (doluMu(kampus, "Lütfen kampüsü seçin.") === false) { return; }
        if (doluMu(esyaAdi, "Lütfen eşya adını yazın.") === false) { return; }
        if (doluMu(yer, "Lütfen eşyayı kaybettiğiniz yeri yazın.") === false) { return; }
        if (doluMu(tarih, "Lütfen kaybedilme tarihini seçin.") === false) { return; }
        if (kodGecerliMi(kod) === false) { return; }
        if (kodlarAyniMi(kod, kodTekrar) === false) { return; }

        try {
            const ilan = kayipIlaniKaydet({
                kampus: kampus.value,
                esyaAdi: esyaAdi.value.trim(),
                yer: yer.value.trim(),
                tarih: tarih.value,
                aciklama: aciklama.value.trim(),
                kod: kod.value
            });

            basariGoster("İlanınız kaydedildi. İlan numaranız: " + ilan.no +
                ". Kaldırma kodunuzu not almayı unutmayın.");
            kayipIlanFormu.reset();
        } catch (hata) {
            hataGoster("İlan kaydedilemedi. Tarayıcınızın veri saklamaya izin verdiğinden emin olun.");
        }
    });
}


// ---------- 2) Kayıp ilanına yanıt ver (kayip_yanit_ver.html) ----------
const yanitFormu = document.querySelector("#yanitFormu");

if (yanitFormu !== null) {
    yanitFormu.addEventListener("submit", function (olay) {
        olay.preventDefault();
        mesajiTemizle();

        const kampus = document.querySelector("#kampus");
        const ilanNo = document.querySelector("#ilanNo");
        const teslimYeri = document.querySelector("#teslimYeri");
        const aciklama = document.querySelector("#aciklama");

        if (doluMu(kampus, "Lütfen kampüsü seçin.") === false) { return; }
        if (ilanNoGecerliMi(ilanNo) === false) { return; }
        if (doluMu(teslimYeri, "Lütfen eşyayı nereye teslim ettiğinizi yazın.") === false) { return; }

        try {
            if (kayipIlaniVarMi(kampus.value, Number(ilanNo.value)) === false) {
                hataGoster("Seçtiğiniz kampüste " + ilanNo.value + " numaralı bir kayıp ilanı bulunamadı.");
                return;
            }

            kayipYanitiKaydet({
                kampus: kampus.value,
                ilanNo: Number(ilanNo.value),
                teslimYeri: teslimYeri.value.trim(),
                aciklama: aciklama.value.trim()
            });

            basariGoster("Yanıtınız kaydedildi. İlan sahibi \"Yanıtları Gör\" sayfasından okuyabilir.");
            yanitFormu.reset();
        } catch (hata) {
            hataGoster("Yanıt kaydedilemedi. Tarayıcınızın veri saklamaya izin verdiğinden emin olun.");
        }
    });
}


// ---------- 3) Kayıp ilanını kaldır (kayip_ilan_kaldir.html) - 8. hafta ----------
const kayipKaldirFormu = document.querySelector("#kayipKaldirFormu");

if (kayipKaldirFormu !== null) {
    kayipKaldirFormu.addEventListener("submit", function (olay) {
        olay.preventDefault();
        mesajiTemizle();

        const kampus = document.querySelector("#kampus");
        const ilanNo = document.querySelector("#ilanNo");
        const kod = document.querySelector("#kod");

        if (doluMu(kampus, "Lütfen kampüsü seçin.") === false) { return; }
        if (ilanNoGecerliMi(ilanNo) === false) { return; }
        if (kodGecerliMi(kod) === false) { return; }

        try {
            const sonuc = kayipIlaniKaldir(kampus.value, Number(ilanNo.value), kod.value);

            if (sonuc === "yok") {
                hataGoster("Seçtiğiniz kampüste " + ilanNo.value + " numaralı bir kayıp ilanı bulunamadı.");
                return;
            }

            if (sonuc === "kodYanlis") {
                hataGoster("Kaldırma kodu yanlış, ilan kaldırılmadı.");
                return;
            }

            basariGoster("İlan kaldırıldı.");
            kayipKaldirFormu.reset();
        } catch (hata) {
            hataGoster("İlan kaldırılamadı. Tarayıcınızın veri saklamaya izin verdiğinden emin olun.");
        }
    });
}


// ---------- 4) Bulunan eşya bildir (bulunan_esya_bildir.html) ----------
const bulunanEsyaFormu = document.querySelector("#bulunanEsyaFormu");

if (bulunanEsyaFormu !== null) {
    bulunanEsyaFormu.addEventListener("submit", function (olay) {
        olay.preventDefault();
        mesajiTemizle();

        const kampus = document.querySelector("#kampus");
        const esyaAdi = document.querySelector("#esyaAdi");
        const yer = document.querySelector("#yer");
        const tarih = document.querySelector("#tarih");
        const nerede = document.querySelector("input[name='nerede']:checked");
        const aciklama = document.querySelector("#aciklama");
        const kod = document.querySelector("#kod");
        const kodTekrar = document.querySelector("#kodTekrar");

        if (doluMu(kampus, "Lütfen kampüsü seçin.") === false) { return; }
        if (doluMu(esyaAdi, "Lütfen eşya adını yazın.") === false) { return; }
        if (doluMu(yer, "Lütfen eşyayı bulduğunuz yeri yazın.") === false) { return; }
        if (doluMu(tarih, "Lütfen bulunma tarihini seçin.") === false) { return; }

        if (nerede === null) {
            hataGoster("Lütfen eşyanın şu an nerede olduğunu seçin.");
            return;
        }
        if (nerede.value === "bende") {
            if (doluMu(aciklama, "\"Bende\" seçtiyseniz eşyanın sizden nasıl alınacağını açıklamaya yazın.") === false) { return; }
        }
        if (nerede.value === "diger") {
            if (doluMu(aciklama, "\"Diğer\" seçtiyseniz eşyanın şu an nerede olduğunu açıklamaya yazın.") === false) { return; }
        }

        if (kodGecerliMi(kod) === false) { return; }
        if (kodlarAyniMi(kod, kodTekrar) === false) { return; }

        try {
            const ilan = bulunanIlaniKaydet({
                kampus: kampus.value,
                esyaAdi: esyaAdi.value.trim(),
                yer: yer.value.trim(),
                tarih: tarih.value,
                nerede: nerede.value,
                aciklama: aciklama.value.trim(),
                kod: kod.value
            });

            basariGoster("Eşya panoya eklendi. İlan numaranız: " + ilan.no +
                ". Kaldırma kodunuzu not almayı unutmayın.");
            bulunanEsyaFormu.reset();
        } catch (hata) {
            hataGoster("Eşya kaydedilemedi. Tarayıcınızın veri saklamaya izin verdiğinden emin olun.");
        }
    });
}


// ---------- 5) Eşyam bu, teslim aldım (bulunan_teslim_aldim.html) ----------
const teslimAldimFormu = document.querySelector("#teslimAldimFormu");

if (teslimAldimFormu !== null) {
    teslimAldimFormu.addEventListener("submit", function (olay) {
        olay.preventDefault();
        mesajiTemizle();

        const kampus = document.querySelector("#kampus");
        const ilanNo = document.querySelector("#ilanNo");
        const teslimAlinanYer = document.querySelector("#teslimAlinanYer");
        const aciklama = document.querySelector("#aciklama");

        if (doluMu(kampus, "Lütfen kampüsü seçin.") === false) { return; }
        if (ilanNoGecerliMi(ilanNo) === false) { return; }
        if (doluMu(teslimAlinanYer, "Lütfen eşyayı nereden teslim aldığınızı yazın.") === false) { return; }

        try {
            if (bulunanIlaniVarMi(kampus.value, Number(ilanNo.value)) === false) {
                hataGoster("Seçtiğiniz kampüste " + ilanNo.value + " numaralı bir bulunan eşya ilanı bulunamadı.");
                return;
            }

            if (bulunanIlaniTeslimAlindiMi(kampus.value, Number(ilanNo.value)) === true) {
                hataGoster("Bu eşya için daha önce teslim aldım bildirimi yapılmış.");
                return;
            }

            bulunanTeslimYanitiKaydet({
                kampus: kampus.value,
                ilanNo: Number(ilanNo.value),
                teslimAlinanYer: teslimAlinanYer.value.trim(),
                aciklama: aciklama.value.trim()
            });

            basariGoster("Bildiriminiz kaydedildi. İlanı veren kişi \"Yanıtları Gör\" sayfasından okuyabilir.");
            teslimAldimFormu.reset();
        } catch (hata) {
            hataGoster("Bildirim kaydedilemedi. Tarayıcınızın veri saklamaya izin verdiğinden emin olun.");
        }
    });
}


// ---------- 6) Bulunan eşya ilanını kaldır (bulunan_ilan_kaldir.html) ----------
const bulunanKaldirFormu = document.querySelector("#bulunanKaldirFormu");

if (bulunanKaldirFormu !== null) {
    bulunanKaldirFormu.addEventListener("submit", function (olay) {
        olay.preventDefault();
        mesajiTemizle();

        const kampus = document.querySelector("#kampus");
        const ilanNo = document.querySelector("#ilanNo");
        const kod = document.querySelector("#kod");

        if (doluMu(kampus, "Lütfen kampüsü seçin.") === false) { return; }
        if (ilanNoGecerliMi(ilanNo) === false) { return; }
        if (kodGecerliMi(kod) === false) { return; }


        try {
            const sonuc = bulunanIlaniKaldir(kampus.value, Number(ilanNo.value), kod.value);

            if (sonuc === "yok") {
                hataGoster("Seçtiğiniz kampüste " + ilanNo.value + " numaralı bir bulunan eşya ilanı bulunamadı.");
                return;
            }

            if (sonuc === "kodYanlis") {
                hataGoster("Kaldırma kodu yanlış, ilan kaldırılmadı.");
                return;
            }

            basariGoster("İlan kaldırıldı.");
            bulunanKaldirFormu.reset();
        } catch (hata) {
            hataGoster("İlan kaldırılamadı. Tarayıcınızın veri saklamaya izin verdiğinden emin olun.");
        }
    });
}