// Home page: hero, explore cards, featured places, travel SIM strip, latest blog posts.
const home = {
    hero: {
        titleBefore: "Travel Malaysia ",
        titleHighlight: "Easy",
        titleAfter: " with Teeko",
        subtitle: "Places to eat, a travel SIM to collect at KLIA2 or Lalaport BBCC, and guides for your trip",
        startExploring: "Start exploring",
        getApp: "Get the app",
        goToSlide: "Go to slide {n}",
        // Keyed by the English label in HERO_STATS (lib/business.ts); the figures stay there.
        stats: {
            Places: "Places",
            Reviews: "Reviews",
            "Avg Rating": "Avg Rating",
            Cities: "Cities",
        },
    },
    explore: {
        title: "Explore with Teeko",
        description: "What you need for your trip, from the moment you land at KLIA2",
        restaurants: { title: "Restaurants", body: "Places to eat, with their Google and TripAdvisor ratings." },
        travelSim: { title: "Travel SIM", body: "Book a data plan online. Collect it at KLIA2 or Lalaport BBCC." },
        guides: { title: "Guides", body: "Food guides, day trips and what's on while you're here." },
        getAround: { title: "Get Around", body: "Book a bus, taxi or private car from KLIA2." },
        opensNewTab: "(opens in a new tab)",
    },
    // Teeko AI on WhatsApp. {site} is filled with the ttklia host from business.ts.
    teekoAi: {
        title: "Plan your trip in a WhatsApp chat",
        body: "Teeko AI plans your days, answers travel questions and finds your bus or taxi from KLIA2 on {site}.",
        button: "Chat on WhatsApp",
        opensNewTab: "(opens WhatsApp in a new tab)",
    },
    featured: {
        title: "Featured Places",
        description: "Restaurants with their Google and TripAdvisor ratings",
    },
    esim: {
        title: "Our Travel SIM Providers",
        description: "Data plans you book online and collect at KLIA2 or Lalaport BBCC",
        bookNow: "Book Now",
        viewAll: "View All Travel SIM Packages",
        // Duration units as stored on a package; an unknown unit is shown as stored.
        units: {
            day: "day",
            days: "days",
            week: "week",
            weeks: "weeks",
            month: "month",
            months: "months",
        },
    },
    blog: {
        title: "Explore Blogs",
        description: "Guides to getting around and eating well in Malaysia",
        readMore: "Read More",
        visitBlog: "Visit Our Blog",
    },
    // Teeko Ride download section. Facts from the tk199 roadshow post.
    ride: {
        title: "Get a ride from KLIA2 on your phone",
        body: "Book an airport transfer or a ride around KL in the Teeko Ride app, then watch your car arrive on the map.",
        appStore: "Download Teeko Ride on the App Store",
        googlePlay: "Get Teeko Ride on Google Play",
        screens: "Teeko Ride app screens: booking an e-hailing ride from KLIA2, the home screen with its services, and choosing a vehicle for the trip",
    },
};

export default home;
