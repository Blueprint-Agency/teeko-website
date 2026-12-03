import type { DictionaryArea } from "../types";

// Approved by the client without a separate language review (2026-10-03).
const home: DictionaryArea<"home"> = {
    hero: {
        titleBefore: "Melancong di Malaysia ",
        titleHighlight: "Mudah",
        titleAfter: " bersama Teeko",
        subtitle: "Tempat makan, SIM pelancongan untuk diambil di KLIA2 atau Lalaport BBCC, dan panduan untuk perjalanan anda",
        startExploring: "Mula meneroka",
        getApp: "Dapatkan aplikasi",
        goToSlide: "Pergi ke slaid {n}",
        stats: {
            Places: "Tempat",
            Reviews: "Ulasan",
            "Avg Rating": "Purata Penilaian",
            Cities: "Bandar",
        },
    },
    explore: {
        title: "Terokai bersama Teeko",
        description: "Apa yang anda perlukan untuk perjalanan anda, sebaik tiba di KLIA2",
        restaurants: { title: "Restoran", body: "Tempat makan, berserta penarafan Google dan TripAdvisor." },
        travelSim: { title: "SIM Pelancong", body: "Tempah pelan data dalam talian. Ambil di KLIA2 atau Lalaport BBCC." },
        guides: { title: "Panduan", body: "Panduan makanan, lawatan sehari dan acara semasa anda di sini." },
        getAround: { title: "Pengangkutan", body: "Tempah bas, teksi atau kereta persendirian dari KLIA2." },
        opensNewTab: "(dibuka dalam tab baharu)",
    },
    teekoAi: {
        title: "Rancang perjalanan anda dalam chat WhatsApp",
        body: "Teeko AI merancang hari anda, menjawab soalan perjalanan dan mencari bas atau teksi anda dari KLIA2 di {site}.",
        button: "Sembang di WhatsApp",
        opensNewTab: "(membuka WhatsApp dalam tab baharu)",
    },
    featured: {
        title: "Tempat Pilihan",
        description: "Restoran dengan penarafan Google dan TripAdvisor",
    },
    esim: {
        title: "Penyedia SIM Pelancongan",
        description: "Pelan data yang anda tempah dalam talian dan ambil di KLIA2 atau Lalaport BBCC",
        bookNow: "Tempah Sekarang",
        viewAll: "Lihat Semua Pakej SIM Pelancongan",
        units: {
            day: "hari",
            days: "hari",
            week: "minggu",
            weeks: "minggu",
            month: "bulan",
            months: "bulan",
        },
    },
    blog: {
        title: "Terokai Blog",
        description: "Panduan untuk bergerak dan menikmati makanan di Malaysia",
        readMore: "Baca Lagi",
        visitBlog: "Lawati Blog Kami",
    },
    ride: {
        title: "Tempah perjalanan dari KLIA2 di telefon anda",
        body: "Tempah pengangkutan lapangan terbang atau perjalanan di sekitar KL dalam aplikasi Teeko Ride, kemudian lihat kereta anda tiba di peta.",
        appStore: "Muat turun Teeko Ride di App Store",
        googlePlay: "Dapatkan Teeko Ride di Google Play",
        screens: "Skrin aplikasi Teeko Ride: menempah e-hailing dari KLIA2, skrin utama dengan senarai perkhidmatan, dan memilih kenderaan untuk perjalanan anda",
    },
};

export default home;
