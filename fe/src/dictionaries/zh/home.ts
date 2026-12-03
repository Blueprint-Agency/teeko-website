import type { DictionaryArea } from "../types";

// Approved by the client without a separate language review (2026-10-03).
const home: DictionaryArea<"home"> = {
    hero: {
        titleBefore: "与 Teeko 一起",
        titleHighlight: "轻松",
        titleAfter: "游马来西亚",
        subtitle: "美食推荐、可在 KLIA2 或 Lalaport BBCC 领取的旅游电话卡，以及实用旅行指南",
        startExploring: "开始探索",
        getApp: "下载 App",
        goToSlide: "前往第 {n} 张",
        stats: {
            Places: "地点",
            Reviews: "评论",
            "Avg Rating": "平均评分",
            Cities: "城市",
        },
    },
    explore: {
        title: "跟着 Teeko 出发",
        description: "从你落地 KLIA2 的那一刻起，旅途所需都在这里",
        restaurants: { title: "餐厅", body: "吃饭的好去处，附 Google 和 TripAdvisor 评分。" },
        travelSim: { title: "旅游电话卡", body: "在线预订数据套餐，到 KLIA2 或 Lalaport BBCC 领取。" },
        guides: { title: "旅行指南", body: "美食攻略、一日游，以及你在这里期间的活动。" },
        getAround: { title: "交通出行", body: "从 KLIA2 预订巴士、出租车或专车。" },
        opensNewTab: "（在新标签页打开）",
    },
    teekoAi: {
        title: "在 WhatsApp 上聊着就把行程安排好",
        body: "Teeko AI 帮你安排每天的行程、回答旅行问题，还能在 {site} 上找到从 KLIA2 出发的巴士或出租车。",
        button: "在 WhatsApp 上聊天",
        opensNewTab: "（在新标签页打开 WhatsApp）",
    },
    featured: {
        title: "推荐地点",
        description: "附有 Google 和 TripAdvisor 评分的餐厅",
    },
    esim: {
        title: "旅游 SIM 卡供应商",
        description: "在线预订数据套餐，在 KLIA2 或 Lalaport BBCC 领取",
        bookNow: "立即预订",
        viewAll: "查看全部旅游 SIM 卡套餐",
        units: {
            day: "天",
            days: "天",
            week: "周",
            weeks: "周",
            month: "个月",
            months: "个月",
        },
    },
    blog: {
        title: "浏览博客",
        description: "马来西亚出行与美食指南",
        readMore: "阅读更多",
        visitBlog: "访问我们的博客",
    },
    ride: {
        title: "用手机预订从 KLIA2 出发的车",
        body: "在 Teeko Ride App 预订机场接送或 KL 市内用车，然后在地图上看着车子开到你面前。",
        appStore: "在 App Store 下载 Teeko Ride",
        googlePlay: "在 Google Play 下载 Teeko Ride",
        screens: "Teeko Ride App 界面：从 KLIA2 预约网约车、首页服务列表，以及为行程选择车型",
    },
};

export default home;
