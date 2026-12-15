import HomeClient from "../components/HomeClient";

const SITE_URL = "https://titipmoment.id";
const PHOTOBOOTH_URL = "https://photobooth.titipmoment.id/";

const faqItems = [
  {
    question: "Bagaimana cara memesan layanan WCC titip.moment?",
    answer:
      "Hubungi kami melalui WhatsApp, ceritakan tanggal dan konsep acara pernikahanmu, lalu kami akan mengonfirmasi ketersediaan jadwal tim WCC.",
  },
  {
    question: "Berapa lama proses hasil video WCC selesai?",
    answer:
      "Proses editing video dilakukan dengan cepat — tersedia penyelesaian kurang dari 24 jam (hingga 1–2 hari kerja untuk jumlah editan lebih banyak). Seluruh file raw video dan hasil editan dikirimkan melalui Google Drive.",
  },
  {
    question: "Apa saja paket Wedding Content Creator yang tersedia?",
    answer:
      "Tersedia tiga paket WCC: Silver Package (200K — 2 jam standby, 1 trend by request, editing kurang dari 24 jam, all raw video), Gold Package (300K — 4 jam standby, 1 trend by request, 5 edit video, all raw video), dan Platinum Package (450K — 7 jam standby, 2 trend by request, 5+ edit video, all raw video). Seluruh paket sudah termasuk gratis biaya transportasi untuk jarak kurang dari 10 km.",
  },
  {
    question: "Apa itu layanan Photobooth Digital titip.moment?",
    answer:
      "Photobooth Digital adalah layanan photobox berbasis QR dan galeri live real-time tanpa sewa mesin fisik dan tanpa instal aplikasi. Tamu cukup scan QR dari HP untuk berfoto photostrip berbingkai, merekam video ucapan, voice note, dan doa. Informasi detail fitur, pilihan paket, dan harga terbaru dapat dilihat langsung di https://photobooth.titipmoment.id/.",
  },
  {
    question: "Apa saja yang tersedia di Undangan Digital titip.moment?",
    answer:
      "Undangan Digital mencakup nama tamu tanpa batas, RSVP, Google Maps, galeri foto, dan musik. Hubungi kami melalui WhatsApp untuk konsultasi desain dan detail pemesanan.",
  },
  {
    question: "Apakah layanan WCC tersedia di luar area Magetan?",
    answer:
      "Tersedia. Seluruh paket WCC sudah termasuk gratis biaya transportasi untuk lokasi acara dengan jarak kurang dari 10 km. Untuk jarak lebih dari 10 km atau di luar area Magetan, penyesuaian biaya transportasi dapat dikonsultasikan terlebih dahulu melalui WhatsApp.",
  },
];

export default function Home() {
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["LocalBusiness", "ProfessionalService"],
        "@id": `${SITE_URL}/#business`,
        name: "titip.moment",
        url: `${SITE_URL}/`,
        image: [
          `${SITE_URL}/icon-512.png`,
          `${SITE_URL}/og-logo-square.png`,
          `${SITE_URL}/logo-og-v2.png`,
        ],
        logo: {
          "@type": "ImageObject",
          url: `${SITE_URL}/icon-512.png`,
          width: 512,
          height: 512,
        },
        telephone: "+6285706637146",
        email: "kontak@titipmoment.id",
        description:
          "Wedding Content Creator, Photobooth Digital QR, dan Undangan Digital untuk pernikahan di Magetan dan sekitarnya.",
        address: {
          "@type": "PostalAddress",
          addressLocality: "Magetan",
          addressRegion: "Jawa Timur",
          addressCountry: "ID",
        },
        areaServed: [
          {
            "@type": "City",
            name: "Magetan",
          },
          {
            "@type": "AdministrativeArea",
            name: "Jawa Timur",
          },
        ],
        sameAs: [
          "https://www.instagram.com/titip.moment_mu/",
          "https://linktr.ee/DYFlie",
          PHOTOBOOTH_URL,
        ],
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Layanan titip.moment",
          itemListElement: [
            {
              "@type": "Offer",
              name: "Silver Package",
              price: "200000",
              priceCurrency: "IDR",
              url: `${SITE_URL}/#pricing`,
              itemOffered: {
                "@type": "Service",
                name: "Wedding Content Creator — Silver Package",
              },
            },
            {
              "@type": "Offer",
              name: "Gold Package",
              price: "300000",
              priceCurrency: "IDR",
              url: `${SITE_URL}/#pricing`,
              itemOffered: {
                "@type": "Service",
                name: "Wedding Content Creator — Gold Package",
              },
            },
            {
              "@type": "Offer",
              name: "Platinum Package",
              price: "450000",
              priceCurrency: "IDR",
              url: `${SITE_URL}/#pricing`,
              itemOffered: {
                "@type": "Service",
                name: "Wedding Content Creator — Platinum Package",
              },
            },
            {
              "@type": "Offer",
              name: "Photobooth Digital & Galeri Live",
              url: PHOTOBOOTH_URL,
              itemOffered: {
                "@type": "Service",
                name: "Photobooth Digital QR & Buku Tamu Live",
              },
            },
            {
              "@type": "Offer",
              name: "Konsultasi Undangan Digital",
              url: `${SITE_URL}/#pricing`,
              itemOffered: {
                "@type": "Service",
                name: "Undangan Digital",
              },
            },
          ],
        },
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: `${SITE_URL}/`,
        name: "titip.moment",
        inLanguage: "id-ID",
        publisher: {
          "@id": `${SITE_URL}/#business`,
        },
      },
      {
        "@type": "FAQPage",
        "@id": `${SITE_URL}/#faq`,
        mainEntity: faqItems.map((item) => ({
          "@type": "Question",
          name: item.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: item.answer,
          },
        })),
      },
    ],
  };

  return (
    <div className="flex flex-col min-h-screen bg-[#f8f6f2] text-[#1d1c29]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <HomeClient />
    </div>
  );
}
