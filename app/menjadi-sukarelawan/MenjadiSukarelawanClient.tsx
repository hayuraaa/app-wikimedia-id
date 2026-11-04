"use client";

import Link from "next/link";
import type { Locale } from "@/lib/i18n";

// ─── Data ─────────────────────────────────────────────────────────────────────

const SECTIONS = [
  {
    id: "wikipedia",
    en: {
      question: "Do you enjoy writing and reading reliable sources?",
      body: "Writing is not just about putting words and sentences together; it is also about earning readers' trust through reliable sources. Information from many sources is woven into a coherent, descriptive, factual, and neutral encyclopedia article. If you enjoy setting knowledge free this way, Wikipedia, the free encyclopedia from Wikimedia, is the project for you!",
      desc: "writing and editing encyclopedia articles. Available in Indonesian and a number of regional languages.",
    },
    question: "Anda suka menulis dan membaca sumber terpercaya?",
    body: "Menulis bukan sekadar menyusun kata dan kalimat, tetapi juga membangun kepercayaan pembaca melalui sumber-sumber yang terpercaya. Informasi dari berbagai sumber dirangkai menjadi sebuah kesatuan artikel ensiklopedia yang koheren, deskriptif, faktual, dan netral. Jika Anda suka membebaskan pengetahuan dengan cara ini, Wikipedia, ensiklopedia bebas dari Wikimedia, adalah proyek yang cocok untuk Anda!",
    project: "Wikipedia",
    desc: "Menulis dan menyunting artikel ensiklopedia. Tersedia dalam bahasa Indonesia dan sejumlah bahasa daerah.",
    url: "https://id.wikipedia.org",
    logo: "https://upload.wikimedia.org/wikipedia/commons/a/a7/Wikipedia_logo_v3.svg",
    color: "#3366cc",
    colorLight: "rgba(51,102,204,0.08)",
    colorBorder: "rgba(51,102,204,0.2)",
  },
  {
    id: "wiktionary",
    en: {
      question: "Do you love exploring the richness of language through dictionaries?",
      body: "As the Indonesian saying goes, language reflects a nation. Language mirrors the culture and identity of a society. By exploring the meaning of words, phrases, and idioms, you help keep a language alive so it continues to be learned and spoken. The free dictionary project Wiktionary is right for you! What's more, Indonesia, home to hundreds of regional languages, offers a vast field of lexicography to explore through Wiktionary.",
      desc: "documenting languages through a dictionary.",
    },
    question: "Anda gemar menjelajahi kekayaan bahasa melalui kamus?",
    body: "Bahasa menunjukkan bangsa—begitulah kata pepatah. Bahasa adalah cerminan budaya dan jati diri suatu masyarakat. Dengan menggali makna dari kata, frasa, dan idiom, Anda turut menjaga keberlangsungan suatu bahasa agar terus dipelajari dan dituturkan. Proyek kamus bebas Wiktionary cocok untuk Anda! Terlebih, Indonesia sebagai negara yang memiliki ratusan bahasa daerah menyediakan ladang leksikografi yang luas untuk dieksplorasi melalui Wiktionary.",
    project: "Wiktionary",
    desc: "Mendokumentasikan bahasa melalui kamus.",
    url: "https://id.wiktionary.org",
    logo: "https://upload.wikimedia.org/wikipedia/commons/e/ec/Wiktionary-logo.svg",
    color: "#00aabb",
    colorLight: "rgba(0,170,187,0.08)",
    colorBorder: "rgba(0,170,187,0.2)",
  },
  {
    id: "wikibooks",
    en: {
      question: "Would you like to write in a freer format?",
      body: "Writing for an encyclopedia or a dictionary comes with many fairly strict rules and limits, and some people prefer a more flexible format, such as writing a book. Books are windows to knowledge that broaden our horizons. When books are freely accessible, more people can enjoy all kinds of reading without barriers. Wikibooks is the project for you if you love writing books. On Wikibooks, you can write textbooks, folk tales, recipe collections, guides, and many other topics. Start your first digital book on Wikibooks!",
      desc: "writing books collaboratively.",
    },
    question: "Anda ingin menulis karangan yang lebih bebas?",
    body: "Menulis untuk ensiklopedia atau kamus memiliki banyak aturan dan batasan yang cukup kaku, beberapa orang mungkin lebih suka format tulisan yang lebih luwes seperti menulis sebuah buku. Buku ibarat jendela ilmu yang membuka wawasan luas. Ketika buku dapat diakses secara bebas, semakin banyak orang yang bisa menikmati berbagai bacaan tanpa hambatan. Proyek Wikibooks cocok untuk Anda yang gemar menulis buku. Di Wikibooks, Anda bisa menulis buku pelajaran, buku cerita rakyat, kumpulan resep, panduan, atau banyak topik lainnya. Yuk susun buku digital pertamamu di Wikibooks!",
    project: "Wikibooks",
    desc: "Menyusun buku secara kolaboratif.",
    url: "https://id.wikibooks.org",
    logo: "https://upload.wikimedia.org/wikipedia/commons/f/fa/Wikibooks-logo.svg?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=original",
    color: "#cc3333",
    colorLight: "rgba(204,51,51,0.08)",
    colorBorder: "rgba(204,51,51,0.2)",
  },
  {
    id: "wikiquote",
    en: {
      question: "Do inspiring words fire you up?",
      body: "Beautiful or rousing words often give us strength when we need it most. If you like recording quotes and sayings from notable people and why they matter, Wikiquote is the project for you! Wikiquote collects quotations from notable figures and works, as well as popular sayings in a language.",
      desc: "collecting quotes from inspiring people and works.",
    },
    question: "Anda bersemangat mendengar kata-kata mutiara?",
    body: "Kata-kata yang indah atau yang membakar semangat seringkali menjadi penguat di saat-saat yang dibutuhkan. Jika Anda suka mencatat kutipan dan ungkapan dari orang-orang terkemuka dan mengapa mereka penting, proyek Wikiquote cocok untuk Anda! Wikiquote mengumpulkan kutipan dari tokoh dan karya terkenal, serta ungkapan-ungkapan populer dalam suatu bahasa.",
    project: "Wikiquote",
    desc: "Mengumpulkan kutipan tokoh dan karya inspiratif.",
    url: "https://id.wikiquote.org",
    logo: "https://upload.wikimedia.org/wikipedia/commons/f/fa/Wikiquote-logo.svg",
    color: "#cc8800",
    colorLight: "rgba(204,136,0,0.08)",
    colorBorder: "rgba(204,136,0,0.2)",
  },
  {
    id: "commons",
    en: {
      question: "Do you love taking photos, videos, or creating other media?",
      body: "Knowledge is not limited to words. It can also take the form of photos, videos, images, graphics, or sound recordings. Every important piece of documentation you make can become a source of knowledge across generations, especially when anyone can use it freely. Wikimedia Commons is the project for creative people like you. If you are a photographer, you can contribute photos of flora and fauna, cultural parades, science activities, or other important subjects. If you are a graphic designer, you can contribute scientific illustrations or infographics. There is always a way to contribute through Wikimedia Commons!",
      desc: "a repository for your multimedia work so it can be widely useful, including on Wikipedia and other projects.",
    },
    question: "Anda hobi mengambil foto, video, atau bentuk media lainnya?",
    body: "Pengetahuan tidak terbatas pada susunan kata-kata saja. Pengetahuan juga bisa berupa foto, video, gambar, grafis, atau rekaman suara. Setiap hasil dokumentasi yang penting dari Anda bisa jadi sumber pengetahuan lintas generasi. Apalagi, ketika itu bisa digunakan secara bebas oleh siapa saja. Proyek Wikimedia Commons cocok untuk insan kreatif seperti Anda. Jika Anda adalah seorang fotografer, Anda bisa menyumbangkan foto flora dan fauna, pawai kebudayaan, kegiatan sains, atau foto penting lainnya. Apabila Anda seorang desainer grafis, Anda juga bisa menyumbangkan ilustrasi ilmiah atau infografis. Selalu ada cara untuk menyumbang lewat Wikimedia Commons!",
    project: "Wikimedia Commons",
    desc: "Gudang bagi karya multimedia Anda agar bisa bermanfaat secara luas, termasuk di Wikipedia dan proyek lainnya.",
    url: "https://commons.wikimedia.org",
    logo: "https://upload.wikimedia.org/wikipedia/commons/4/4a/Commons-logo.svg",
    color: "#0066cc",
    colorLight: "rgba(0,102,204,0.08)",
    colorBorder: "rgba(0,102,204,0.2)",
  },
  {
    id: "data-teknologi",
    en: {
      question: "Are you interested in data and technology?",
      body: "Systematic data makes information easier to understand and reuse for many purposes. In the digital era, data management is an essential foundation of the open knowledge ecosystem. If you enjoy working with data and putting it to use, these projects are for you: Wikidata lets you build structured data used across Wikimedia projects, and Wikifunctions gives you space to collaborate on code functions that support global knowledge.",
      desc: "Wikidata: building structured data across Wikimedia projects. Wikifunctions: collaborating on code functions that support global knowledge.",
    },
    question: "Anda tertarik pada data dan teknologi?",
    body: "Data sistematis membantu informasi lebih mudah dipahami dan dimanfaatkan kembali untuk berbagai keperluan. Di era digital, pengelolaan data menjadi landasan penting bagi ekosistem pengetahuan terbuka. Jika Anda suka bekerja dengan data dan pemanfaatannya, proyek-proyek ini cocok untuk Anda: Wikidata memungkinkan Anda menyusun data terstruktur yang dipakai lintas proyek Wikimedia. Wikifunctions memberi ruang untuk berkolaborasi membuat fungsi kode yang mendukung pengetahuan global.",
    project: "Wikidata & Wikifunctions",
    desc: "Wikidata: menyusun data terstruktur lintas proyek Wikimedia. Wikifunctions: berkolaborasi membuat fungsi kode yang mendukung pengetahuan global.",
    url: "https://www.wikidata.org",
    urlSecondary: "https://www.wikifunctions.org",
    logo: "https://upload.wikimedia.org/wikipedia/commons/f/ff/Wikidata-logo.svg?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=original",
    color: "#006699",
    colorLight: "rgba(0,102,153,0.08)",
    colorBorder: "rgba(0,102,153,0.2)",
  },
  {
    id: "wikisource",
    en: {
      question: "Do you care about archives, manuscripts, and libraries?",
      body: "Documents and manuscripts hold precious traces of history. Preserving them is key for present and future generations to understand the long thread of human history. That is why preserving historical documents and manuscripts is so important, especially in this digital era. Wikisource is the project for you if you care about opening up libraries, archives, and old manuscripts.",
      desc: "inviting you to preserve freely licensed documents so anyone can access them.",
    },
    question: "Anda peduli dengan arsip, naskah, dan dunia perpustakaan?",
    body: "Dokumen dan manuskrip menyimpan jejak sejarah yang berharga. Kelestariannya menjadi kunci bagi generasi masa kini dan mendatang untuk memahami untaian sejarah umat manusia. Oleh karena itu, pelestarian dokumen dan naskah bersejarah menjadi sangat penting, terlebih di era digital ini. Proyek Wikisource cocok untuk Anda yang peduli dengan keterbukaan perpustakaan arsip dan naskah lama.",
    project: "Wikisource",
    desc: "Mengajak Anda menjaga dokumen berlisensi bebas agar bisa diakses oleh siapa saja.",
    url: "https://id.wikisource.org",
    logo: "https://upload.wikimedia.org/wikipedia/commons/4/4c/Wikisource-logo.svg?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=original",
    color: "#993322",
    colorLight: "rgba(153,51,34,0.08)",
    colorBorder: "rgba(153,51,34,0.2)",
  },
  {
    id: "wikivoyage",
    en: {
      question: "Do you love traveling and sharing travel tips?",
      body: "Every trip you take holds unique experiences that can become a valuable guide for others. You are invited to write up-to-date knowledge about your travels and share relevant tips, such as transportation options, entrance fees, or must-try food at a destination. Wikivoyage is the project for you if you love traveling and taking notes along the way.",
      desc: "a place to share honest travel guides.",
    },
    question: "Anda gemar pelesiran dan berbagi kiat perjalanan?",
    body: "Setiap perjalanan wisata Anda menyimpan pengalaman unik yang bisa menjadi panduan berharga bagi orang lain. Anda diajak untuk menuliskan pengetahuan tentang perjalanan Anda secara aktual dan berbagi kiat-kiat yang relevan, seperti moda angkutan, harga karcis masuk, atau makanan wajib coba di suatu tempat wisata. Proyek Wikivoyage cocok untuk Anda yang suka bepergian dan mencatat kiat-kiat selama perjalanan.",
    project: "Wikivoyage",
    desc: "Tempat berbagi panduan perjalanan yang jujur.",
    url: "https://id.wikivoyage.org",
    logo: "https://upload.wikimedia.org/wikipedia/commons/8/8a/Wikivoyage-logo.svg",
    color: "#3d8040",
    colorLight: "rgba(61,128,64,0.08)",
    colorBorder: "rgba(61,128,64,0.2)",
  },
  {
    id: "wikispecies",
    en: {
      question: "Or do you enjoy scientific and biological research?",
      body: "Life on Earth is inseparable from biodiversity. The species documented by experts help map our natural wealth. This project needs contributions on taxonomy, common names, and other information about species. If you have a background in biology like this, Wikispecies is the project for you!",
      desc: "focusing on documenting all forms of life, from flora and fauna to microorganisms.",
    },
    question: "Atau Anda suka riset sains dan biologi?",
    body: "Kehidupan di bumi tidak lepas dari keanekaragaman hayati. Spesies yang berhasil didokumentasikan para ahli dapat memetakan kekayaan alam kita. Kontribusi seputar taksonomi, nama umum, dan informasi lain terkait suatu spesies dibutuhkan dalam proyek ini. Jika Anda memiliki latar belakang keilmuan biologi seperti di atas, proyek Wikispecies cocok untuk Anda!",
    project: "Wikispecies",
    desc: "Berfokus pada pendokumentasian semua bentuk kehidupan, mulai dari flora, fauna, hingga mikroorganisme.",
    url: "https://species.wikimedia.org",
    logo: "https://upload.wikimedia.org/wikipedia/commons/d/df/Wikispecies-logo.svg",
    color: "#558b2f",
    colorLight: "rgba(85,139,47,0.08)",
    colorBorder: "rgba(85,139,47,0.2)",
  },
];

const TEXT = {
  id: {
    home: "Beranda",
    homeHref: "/",
    title: "Menjadi Sukarelawan Wikimedia",
    lead: "Temukan proyek Wikimedia yang paling sesuai dengan minat dan kegemaran Anda.",
    intro1: "Wikimedia adalah sebuah komunitas global yang bergotong-royong untuk membangun sumber daya pengetahuan bebas yang dapat diakses oleh siapa saja. Proyek-proyeknya hidup dan terus berkembang berkat kontribusi bersama para sukarelawan yang terus mengalir. Selanjutnya giliran Anda untuk ikut ambil bagian dalam gerakan membebaskan pengetahuan ini!",
    intro2: "Gerakan Wikimedia terbuka bagi siapa saja. Gerakan ini tumbuh dari kontribusi orang-orang dengan beragam minat dan latar belakang, entah itu ilmuwan, pelajar, seniman, ataupun pustakawan. Anda tidak harus menjadi ahli di bidang tertentu untuk mulai berkontribusi, cukup dengan kemauan untuk berbagi dan berkolaborasi. Beberapa orang membuat suntingan pertama mereka dari topik yang mereka suka, seperti klub sepak bola, pemeran idola, kota kelahiran, atau makanan kesukaan. Apa pun kegemaran Anda, selalu ada ruang berbagi pengetahuan dalam gerakan Wikimedia!",
    imageAlt: "Ilustrasi Menjadi Sukarelawan Wikimedia",
    projectsTitle: "Proyek Wikimedia",
    projectsCount: (n: number) => `${n} proyek tersedia`,
    visit: (name: string) => `Kunjungi ${name}`,
    wikidataDesc: ": menyusun data terstruktur lintas proyek Wikimedia. ",
    wikifunctionsDesc: ": berkolaborasi membuat fungsi kode yang mendukung pengetahuan global.",
    closing: `Setiap orang memiliki cara berbeda untuk berkontribusi dalam menyebarkan pengetahuan. Anda bisa memilih ruang berbagi pengetahuan yang paling sesuai dengan kegemaran dan latar belakang Anda. Tidak harus menjadi ahli atau profesional terlebih dahulu untuk mulai berbagi. Begitu pula di ekosistem Wikimedia. Tulisan, data, foto, dan lainnya memiliki arti penting dalam membangun sumber pengetahuan terbuka.
Ingat! Setiap kontribusi Anda, sekecil apa pun itu, memiliki dampak nyata bagi akses informasi masyarakat. 
Anda tidak hanya mengembangkan diri sesuai minat, tetapi juga menjadi bagian dari gerakan global yang percaya bahwa pengetahuan sepantasnya terbuka dan dapat diakses oleh semua orang. Yuk, mulai langkah kecil Anda hari ini dan tumbuh bersama komunitas Wikimedia!
`,
  },
  en: {
    home: "Home",
    homeHref: "/en",
    title: "Become a Wikimedia Volunteer",
    lead: "Find the Wikimedia project that best matches your interests and passions.",
    intro1: "Wikimedia is a global community working together to build free knowledge resources that anyone can access. Its projects are alive and keep growing thanks to the steady contributions of volunteers. Now it's your turn to take part in the movement to set knowledge free!",
    intro2: "The Wikimedia movement is open to everyone. It grows from the contributions of people with all kinds of interests and backgrounds, whether scientists, students, artists, or librarians. You don't have to be an expert in any field to start contributing; all you need is a willingness to share and collaborate. Some people make their first edits on topics they love, such as a football club, a favorite actor, their hometown, or a favorite food. Whatever your passion, there is always room to share knowledge in the Wikimedia movement!",
    imageAlt: "Illustration of becoming a Wikimedia volunteer",
    projectsTitle: "Wikimedia Projects",
    projectsCount: (n: number) => `${n} projects available`,
    visit: (name: string) => `Visit ${name}`,
    wikidataDesc: ": building structured data across Wikimedia projects. ",
    wikifunctionsDesc: ": collaborating on code functions that support global knowledge.",
    closing: `Everyone has their own way of contributing to the spread of knowledge. You can choose the space for sharing knowledge that best fits your interests and background. You don't need to be an expert or a professional before you start sharing, and the same is true in the Wikimedia ecosystem. Writing, data, photos, and more all play an important role in building open knowledge resources.
Remember: every contribution you make, however small, has a real impact on people's access to information.
You don't just grow along with your interests; you also become part of a global movement that believes knowledge should be open and accessible to everyone. Take your first small step today and grow with the Wikimedia community!
`,
  },
};

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function MenjadiSukarelawanClient({ locale = "id" }: { locale?: Locale }) {
  const t = TEXT[locale];
  const sections = SECTIONS.map((sec) => (locale === "en" ? { ...sec, ...sec.en } : sec));
  return (
    <>
      {/* ── HERO ─────────────────────────────────────────────────────────── */}
      <section style={{
        padding: "48px 24px 40px", position: "relative", overflow: "hidden",
        backgroundImage: "url('/banner/Mosaik_Budaya_1.png')",
        backgroundSize: "cover", backgroundPosition: "center",
      }}>
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(135deg, rgba(3,78,159,0.92) 0%, rgba(3,78,159,0.84) 40%, rgba(3,78,159,0.76) 100%)", pointerEvents: "none" }} />
        <div style={{ position: "absolute", inset: 0, backgroundImage: `linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)`, backgroundSize: "40px 40px", pointerEvents: "none" }} />
        <div style={{ position: "absolute", top: "-80px", right: "-80px", width: "360px", height: "360px", borderRadius: "50%", background: "radial-gradient(circle, rgba(12,87,168,0.20) 0%, transparent 70%)", pointerEvents: "none" }} />

        <div style={{ maxWidth: "1280px", margin: "0 auto", position: "relative", zIndex: 1 }}>
          <div style={{ display: "flex", alignItems: "center", gap: "6px", marginBottom: "16px" }}>
            <Link href={t.homeHref} style={{ fontSize: "11px", color: "rgba(255,255,255,0.4)", textDecoration: "none", fontFamily: "var(--font-montserrat)", transition: "color 0.15s" }}
              onMouseEnter={(e) => (e.currentTarget.style.color = "rgba(255,255,255,0.8)")}
              onMouseLeave={(e) => (e.currentTarget.style.color = "rgba(255,255,255,0.4)")}>
              {t.home}
            </Link>
            <span style={{ fontSize: "11px", color: "rgba(255,255,255,0.25)", fontFamily: "var(--font-montserrat)" }}>/</span>
            <span style={{ fontSize: "11px", color: "#3b8ed4", fontFamily: "var(--font-montserrat)" }}>{t.title}</span>
          </div>

          <div>
            <h1 style={{ fontSize: "clamp(1.8rem, 3vw, 2.6rem)", fontWeight: "700", color: "#fff", fontFamily: "var(--font-montserrat)", margin: "6px 0 8px", lineHeight: "1.2" }}>
              {t.title}
            </h1>
            <p style={{ fontSize: "13px", color: "rgba(255,255,255,0.45)", fontFamily: "var(--font-source-serif)", margin: 0 }}>
              {t.lead}
            </p>
          </div>
        </div>
      </section>

      {/* ── INTRO ────────────────────────────────────────────────────────── */}
      <section style={{ backgroundColor: "#f8f7f5", padding: "52px 24px 0", position: "relative" }}>
        <div style={{ position: "absolute", inset: 0, backgroundImage: "radial-gradient(rgba(0,0,0,0.03) 1px, transparent 1px)", backgroundSize: "20px 20px", pointerEvents: "none" }} />
        <div style={{ maxWidth: "1280px", margin: "0 auto", position: "relative", zIndex: 1 }}>
          <div className="sukarelawan-intro" style={{ display: "grid", gridTemplateColumns: "1fr 500px", gap: "40px", alignItems: "start" }}>

            <div>
              <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
                <p style={{ fontSize: "16px", color: "#3a3a3a", lineHeight: "1.9", fontFamily: "var(--font-source-serif)", margin: 0 }}>
                  {t.intro1}
                </p>
                <p style={{ fontSize: "16px", color: "#3a3a3a", lineHeight: "1.9", fontFamily: "var(--font-source-serif)", margin: 0 }}>
                  {t.intro2}
                </p>
              </div>
            </div>

            <div style={{ position: "sticky", top: "88px" }}>
              <div style={{ borderRadius: "6px", overflow: "hidden", border: "none", boxShadow: "none" }}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="https://upload.wikimedia.org/wikipedia/commons/9/94/1._Menjadi_Sukarelawan_Wikimedia.jpg"
                  alt={t.imageAlt}
                  style={{ 
                    width: "100%", 
                    display: "block",
                    mixBlendMode: "multiply",  // ← tambahkan ini
                  }}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── PROYEK ───────────────────────────────────────────────────────── */}
      <section style={{ backgroundColor: "#f8f7f5", padding: "48px 24px 72px", position: "relative" }}>
        <div style={{ position: "absolute", inset: 0, backgroundImage: "radial-gradient(rgba(0,0,0,0.03) 1px, transparent 1px)", backgroundSize: "20px 20px", pointerEvents: "none" }} />

        <div style={{ maxWidth: "1280px", margin: "0 auto", position: "relative", zIndex: 1 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", paddingBottom: "12px", marginBottom: "24px", borderBottom: "3px solid #0d0d0d" }}>
            <div>
              <h2 style={{ fontSize: "18px", fontWeight: "700", color: "#0d0d0d", fontFamily: "var(--font-montserrat)", marginTop: "4px", marginBottom: 0 }}>{t.projectsTitle}</h2>
            </div>
            <span style={{ fontSize: "11px", color: "#6b6966", fontFamily: "var(--font-montserrat)" }}>{t.projectsCount(sections.length)}</span>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
            {sections.map((s) => (
              <div
                key={s.id}
                id={s.id}
                style={{
                  backgroundColor: "#fff",
                  border: "1px solid #e5e2dd",
                  borderRadius: "4px",
                  padding: "28px 32px",
                  scrollMarginTop: "100px",
                }}
              >
                {/* Header: icon + label + pertanyaan */}
                <div style={{ display: "flex", alignItems: "flex-start", gap: "16px", marginBottom: "16px" }}>

                  {/* ── Logo — clickable ── */}
                  <a
                    href={s.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    title={t.visit(s.project)}
                    style={{
                      width: "48px",
                      height: "48px",
                      borderRadius: "4px",
                      backgroundColor: "#f8f7f5",
                      border: "1px solid #e5e2dd",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      flexShrink: 0,
                      transition: "box-shadow 0.2s, border-color 0.2s",
                      textDecoration: "none",
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.boxShadow = "0 0 0 3px #e5e2dd";
                      e.currentTarget.style.borderColor = "#bbb8b3";
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.boxShadow = "none";
                      e.currentTarget.style.borderColor = "#e5e2dd";
                    }}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={s.logo} alt={s.project} style={{ width: "28px", height: "28px", objectFit: "contain" }} />
                  </a>

                  <div>
                    <span style={{ fontSize: "10px", fontWeight: "700", letterSpacing: "0.08em", textTransform: "uppercase" as const, color: "#6b6966", fontFamily: "var(--font-montserrat)", display: "block", marginBottom: "4px" }}>
                      {s.project}
                    </span>
                    <h2 style={{ fontSize: "1.1rem", fontWeight: "700", color: "#0d0d0d", fontFamily: "var(--font-montserrat)", margin: 0, lineHeight: "1.4" }}>
                      {s.question}
                    </h2>
                  </div>
                </div>

                {/* Body */}
                <p style={{ fontSize: "14px", color: "#3a3a3a", lineHeight: "1.85", fontFamily: "var(--font-source-serif)", margin: "0 0 16px" }}>
                  {s.body}
                </p>

                {/* ── Highlight — nama proyek sebagai link + desc ── */}
                <div style={{ backgroundColor: "#f8f7f5", border: "1px solid #e5e2dd", borderRadius: "3px", padding: "12px 16px" }}>
                  <p style={{ fontSize: "13px", color: "#5c5a57", lineHeight: "1.65", fontFamily: "var(--font-source-serif)", margin: 0 }}>

                    {/* Kasus khusus: Wikidata & Wikifunctions — dua link terpisah */}
                    {s.id === "data-teknologi" ? (
                      <>
                        <a
                          href="https://www.wikidata.org"
                          target="_blank"
                          rel="noopener noreferrer"
                          style={{ color: "#0C57A8", fontWeight: "700", textDecoration: "none" }}
                          onMouseEnter={(e) => (e.currentTarget.style.textDecoration = "underline")}
                          onMouseLeave={(e) => (e.currentTarget.style.textDecoration = "none")}
                        >
                          Wikidata
                        </a>
                        {t.wikidataDesc}
                        <a
                          href="https://www.wikifunctions.org"
                          target="_blank"
                          rel="noopener noreferrer"
                          style={{ color: "#0C57A8", fontWeight: "700", textDecoration: "none" }}
                          onMouseEnter={(e) => (e.currentTarget.style.textDecoration = "underline")}
                          onMouseLeave={(e) => (e.currentTarget.style.textDecoration = "none")}
                        >
                          Wikifunctions
                        </a>
                        {t.wikifunctionsDesc}
                      </>
                    ) : (
                      <>
                        <a
                          href={s.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          style={{ color: "#0C57A8", fontWeight: "700", textDecoration: "none" }}
                          onMouseEnter={(e) => (e.currentTarget.style.textDecoration = "underline")}
                          onMouseLeave={(e) => (e.currentTarget.style.textDecoration = "none")}
                        >
                          {s.project}
                        </a>
                        {", "}{s.desc}
                      </>
                    )}

                  </p>
                </div>
              </div>
            ))}
          </div>

          <p style={{ fontSize: "16px", color: "#3a3a3a", lineHeight: "1.9", fontFamily: "var(--font-source-serif)", margin: "40px 0 0" }}>
            {t.closing}
          </p>
        </div>
      </section>

      <style>{`
        @media (max-width: 1000px) {
          .sukarelawan-intro { grid-template-columns: 1fr !important; }
          .sukarelawan-intro > div:last-child { position: static !important; }
        }
      `}</style>
    </>
  );
}