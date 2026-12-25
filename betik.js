let kavramlar = [];
let seciliHafta = "tumu";

const kartKapsayici = document.getElementById("kart-kapsayici");
const durumBilgisi = document.getElementById("durum-bilgisi");
const aramaKutusu = document.getElementById("arama-kutusu");
const haftaDugmeleri = document.querySelectorAll(".hafta-dugme");
const temaDugmesi = document.getElementById("tema-dugmesi");

// listeye gore article kartlarini olustur
function kartlariCiz(liste) {
  kartKapsayici.textContent = "";

  if (liste.length === 0) {
    durumBilgisi.textContent = "Aramanıza uygun kavram yok.";
    return;
  }

  durumBilgisi.textContent = liste.length + " kavram gösteriliyor";

  for (const kavram of liste) {
    const kart = document.createElement("article");
    kart.className = "kart";

    const baslik = document.createElement("h2");
    baslik.textContent = kavram.terim + " ";

    const ing = document.createElement("span");
    ing.className = "ingilizce";
    ing.textContent = kavram.ingilizce;
    baslik.appendChild(ing);

    const etiket = document.createElement("p");
    etiket.className = "etiket";
    etiket.textContent = "Hafta " + kavram.hafta;

    const tanim = document.createElement("p");
    tanim.textContent = kavram.tanim;

    const ornek = document.createElement("p");
    ornek.className = "ornek";

    const ornekBaslik = document.createElement("strong");
    ornekBaslik.textContent = "Örnek: ";
    ornek.appendChild(ornekBaslik);
    ornek.appendChild(document.createTextNode(kavram.ornek));

    kart.appendChild(baslik);
    kart.appendChild(etiket);
    kart.appendChild(tanim);
    kart.appendChild(ornek);

    kartKapsayici.appendChild(kart);
  }
}

// arama kutusu ve secili hafta dugmesini birlikte uygula
function filtreleVeCiz() {
  const aranan = aramaKutusu.value.trim().toLocaleLowerCase("tr");
  const suzulen = [];

  for (const kavram of kavramlar) {
    const haftaUygun =
      seciliHafta === "tumu" || String(kavram.hafta) === seciliHafta;

    const terimKucuk = kavram.terim.toLocaleLowerCase("tr");
    const tanimKucuk = kavram.tanim.toLocaleLowerCase("tr");
    const aramaUygun =
      aranan === "" ||
      terimKucuk.includes(aranan) ||
      tanimKucuk.includes(aranan);

    if (haftaUygun && aramaUygun) {
      suzulen.push(kavram);
    }
  }

  kartlariCiz(suzulen);
}

// sayfa acilinca kavramlar.json dosyasini fetch ile cek
async function kavramlariYukle() {
  durumBilgisi.classList.remove("hata");
  durumBilgisi.textContent = "Kavramlar yükleniyor...";

  try {
    const yanit = await fetch("kavramlar.json");
    if (!yanit.ok) {
      throw new Error("HTTP " + yanit.status);
    }
    kavramlar = await yanit.json();
    filtreleVeCiz();
  } catch (hata) {
    durumBilgisi.classList.add("hata");
    durumBilgisi.textContent =
      "Kavramlar yüklenirken bir hata oluştu: " + hata.message;
  }
}

aramaKutusu.addEventListener("input", filtreleVeCiz);

for (const dugme of haftaDugmeleri) {
  dugme.addEventListener("click", function () {
    for (const d of haftaDugmeleri) {
      d.classList.remove("secili");
    }
    dugme.classList.add("secili");
    seciliHafta = dugme.dataset.hafta;
    filtreleVeCiz();
  });
}

// ek ozellik: acik/koyu tema gecisi
temaDugmesi.addEventListener("click", function () {
  const koyuMu = document.body.classList.toggle("koyu-tema");
  if (koyuMu) {
    temaDugmesi.textContent = "Açık Tema";
  } else {
    temaDugmesi.textContent = "Koyu Tema";
  }
});

kavramlariYukle();
