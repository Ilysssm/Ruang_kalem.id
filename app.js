const defaultLinks = {
  whatsapp: "https://chat.whatsapp.com/Fkk8edSS3ZlFJI1H4fnrks?mode=gi_t",
  instagram: "https://www.instagram.com/ruang_kalem.id?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==",
  youtube: "https://www.youtube.com/watch?v=E93HQweB7zw&list=PLzYaK9DEDs431-2sZyJw9OQp-GLwocx4F&pp=0gcJCUUDOCosWNin",
  drive: "https://drive.google.com/drive/folders/16PSetHpmpszv82vi5u5nwQyvAw9XzlZC?usp=share_link",
  booking: "https://wa.me/6283159593989",
  relaxation: "https://www.youtube.com/watch?v=rRKaBE-JK9g&list=PLzYaK9DEDs42VnAl0WifobGpMnutff2oi&pp=0gcJCUUDOCosWNin",
};

const services = [
  {
    title: "Komunitas WhatsApp",
    type: "Online",
    description: "Pintu masuk anggota untuk mendapat kabar kegiatan, diskusi ringan, dan dukungan komunitas.",
    linkKey: "whatsapp",
    action: "Gabung sekarang",
  },
  {
    title: "Podcast MBST",
    type: "YouTube",
    description: "Mari Bercerita Sampai Tenang: percakapan psikologi yang hangat dan mudah dicerna.",
    linkKey: "youtube",
    action: "Buka podcast",
  },
  {
    title: "Video Relaksasi",
    type: "Latihan mandiri",
    description: "Materi grounding, napas, dan relaksasi untuk membantu menenangkan tubuh dan pikiran.",
    linkKey: "relaxation",
    action: "Mulai latihan",
  },
  {
    title: "Self-Help Group",
    type: "Kelompok",
    description: "Ruang saling dukung untuk berbagi pengalaman dengan suasana aman dan terarah.",
    linkKey: "whatsapp",
    action: "Tanya jadwal",
  },
  {
    title: "Grup Konseling",
    type: "Pendampingan",
    description: "Fasilitasi percakapan bersama psikolog untuk tema tertentu dengan biaya lebih terjangkau.",
    linkKey: "booking",
    action: "Cek sesi",
  },
  {
    title: "Seminar, Pengajian, dan Nature Healing",
    type: "Offline",
    description: "Kegiatan tatap muka untuk belajar, refleksi, dan terhubung kembali dengan diri serta lingkungan.",
    linkKey: "instagram",
    action: "Lihat info terbaru",
  },
];

const handbooks = [
  {
    title: "Mengatasi Kesulitan Tidur",
    description: "Panduan menata rutinitas, pikiran, dan kebiasaan agar tidur terasa lebih mudah.",
    tags: "tidur insomnia istirahat",
  },
  {
    title: "Mengelola Emosi",
    description: "Latihan mengenali, menamai, dan merespons emosi dengan lebih sehat.",
    tags: "emosi marah sedih regulasi",
  },
  {
    title: "Mengelola Overthinking",
    description: "Cara memutus putaran pikiran berlebih dan kembali pada hal yang bisa dikendalikan.",
    tags: "overthinking pikiran cemas",
  },
  {
    title: "Mengenai Motivasi",
    description: "Refleksi untuk membangun dorongan internal dan langkah kecil yang realistis.",
    tags: "motivasi tujuan disiplin",
  },
  {
    title: "Menghadapi Kecemasan",
    description: "Strategi praktis untuk memahami kecemasan dan menenangkan respons tubuh.",
    tags: "cemas anxiety grounding",
  },
  {
    title: "Menghadapi Kegagalan",
    description: "Pendekatan psikologis untuk menerima proses, belajar, dan bangkit perlahan.",
    tags: "gagal resilien bangkit",
  },
  {
    title: "Teknik-teknik Relaksasi",
    description: "Kumpulan latihan napas, pelemasan otot, visualisasi, dan grounding.",
    tags: "relaksasi napas tenang",
  },
  {
    title: "Menghadapi Ketakutan",
    description: "Mengenali pola takut dan membuat langkah bertahap untuk merasa lebih aman.",
    tags: "takut fobia aman",
  },
];

const storageKey = "ruang-kalem-links";

function getLinks() {
  const saved = localStorage.getItem(storageKey);
  if (!saved) return { ...defaultLinks };

  try {
    return { ...defaultLinks, ...JSON.parse(saved) };
  } catch {
    return { ...defaultLinks };
  }
}

function isActiveUrl(url) {
  return url && url !== "#";
}

function applyLinks(links) {
  document.querySelectorAll("[data-link-key]").forEach((element) => {
    const key = element.dataset.linkKey;
    const url = links[key] || "#";
    element.setAttribute("href", url);
    element.classList.toggle("disabled-link", !isActiveUrl(url));
    element.setAttribute("aria-disabled", String(!isActiveUrl(url)));
  });
}

function renderServices(links) {
  const serviceGrid = document.querySelector("#serviceGrid");
  serviceGrid.innerHTML = services
    .map((service) => {
      const url = links[service.linkKey] || "#";
      return `
        <article class="service-card">
          <span class="badge">${service.type}</span>
          <div>
            <h3>${service.title}</h3>
            <p>${service.description}</p>
          </div>
          <a href="${url}" target="_blank" rel="noreferrer">${service.action}</a>
        </article>
      `;
    })
    .join("");
}

function renderHandbooks(query = "") {
  const normalizedQuery = query.trim().toLowerCase();
  const filtered = handbooks.filter((handbook) => {
    const text = `${handbook.title} ${handbook.description} ${handbook.tags}`.toLowerCase();
    return text.includes(normalizedQuery);
  });

  const handbookGrid = document.querySelector("#handbookGrid");
  handbookGrid.innerHTML = filtered
    .map(
      (handbook) => `
        <article class="handbook-card">
          <div>
            <strong>Self Help Handbook ${handbook.title}</strong>
            <p>${handbook.description}</p>
          </div>
          <a data-link-key="drive" href="${getLinks().drive}" target="_blank" rel="noreferrer">Buka di Drive</a>
        </article>
      `,
    )
    .join("");

  if (!filtered.length) {
    handbookGrid.innerHTML = '<p>Tidak ada handbook yang cocok dengan pencarian itu.</p>';
  }
}

function fillForm(links) {
  const form = document.querySelector("#linkForm");
  Object.entries(links).forEach(([key, value]) => {
    if (form.elements[key]) {
      form.elements[key].value = isActiveUrl(value) ? value : "";
    }
  });
}

function saveLinks(event) {
  event.preventDefault();
  const form = event.currentTarget;
  const links = { ...defaultLinks };

  Object.keys(defaultLinks).forEach((key) => {
    links[key] = form.elements[key].value.trim() || "#";
  });

  localStorage.setItem(storageKey, JSON.stringify(links, null, 2));
  hydrate(links);
  showStatus("Link sudah tersimpan di browser ini.");
}

function showStatus(message) {
  const status = document.querySelector("#saveStatus");
  status.textContent = message;
  window.clearTimeout(showStatus.timer);
  showStatus.timer = window.setTimeout(() => {
    status.textContent = "";
  }, 3200);
}

function exportLinks() {
  const links = getLinks();
  const blob = new Blob([JSON.stringify(links, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = "ruang-kalem-links.json";
  anchor.click();
  URL.revokeObjectURL(url);
  showStatus("File JSON link sudah dibuat.");
}

function resetLinks() {
  localStorage.removeItem(storageKey);
  hydrate(defaultLinks);
  showStatus("Link dikembalikan ke placeholder.");
}

function hydrate(links = getLinks()) {
  applyLinks(links);
  renderServices(links);
  renderHandbooks(document.querySelector("#handbookSearch")?.value || "");
  fillForm(links);
}

document.querySelector("#handbookSearch").addEventListener("input", (event) => {
  renderHandbooks(event.target.value);
  applyLinks(getLinks());
});

document.querySelector("#linkForm").addEventListener("submit", saveLinks);
document.querySelector("#resetLinks").addEventListener("click", resetLinks);
document.querySelector("#exportLinks").addEventListener("click", exportLinks);

document.addEventListener("click", (event) => {
  const link = event.target.closest("a");
  if (!link || link.getAttribute("href") !== "#") return;
  event.preventDefault();
  document.querySelector("#kelola").scrollIntoView({ behavior: "smooth", block: "start" });
  showStatus("Masukkan tautan asli agar tombol ini aktif.");
});

hydrate();
