let kavramlar = [];

const kartKapsayici = document.getElementById("kart-kapsayici");
const durumBilgisi = document.getElementById("durum-bilgisi");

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
    kartlariCiz(kavramlar);
  } catch (hata) {
    durumBilgisi.classList.add("hata");
    durumBilgisi.textContent =
      "Kavramlar yüklenirken bir hata oluştu: " + hata.message;
  }
}

kavramlariYukle();
