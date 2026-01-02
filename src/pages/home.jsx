import { useEffect, useMemo, useState } from "react";
import { ChevronRight, Facebook, Send, Mail } from "lucide-react";
import RestaurantCard from "../components/RestaurantCard";
import CategoryIcon from "../components/CategoryIcon";
import useRequest from "../hooks/useRequest";



const popularRestaurants = [
    {
        id: 1,
        name: "Lazy Bear",
        location: "Connaught Place, New Delhi",
        image: "https://images.unsplash.com/photo-1564622506233-1a519bde1b2e?w=400&h=300&fit=crop",
        category: "Cakes, Pastry, Pastas",
        offers: "4 Offers trending",
        rating: 4.5,
        price: 200,
    },
    {
        id: 2,
        name: "Lazy Bear",
        location: "Connaught Place, New Delhi",
        image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400&h=300&fit=crop",
        category: "Cakes, Pastry, Pastas",
        offers: "4 Offers trending",
        rating: 4.5,
        price: 200,
    },
    {
        id: 3,
        name: "Lazy Bear",
        location: "Connaught Place, New Delhi",
        image: "https://images.unsplash.com/photo-1495195134817-aeb325a55b65?w=400&h=300&fit=crop",
        category: "Cakes, Pastry, Pastas",
        offers: "4 Offers trending",
        rating: 4.5,
        price: 200,
    },
    {
        id: 4,
        name: "Lazy Bear",
        location: "Connaught Place, New Delhi",
        image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400&h=300&fit=crop",
        category: "Cakes, Pastry, Pastas",
        offers: "4 Offers trending",
        rating: 4.5,
        price: 200,
    },
];

const bannerSlides = [
    {
        id: 1,
        title: "VEGGIE FRIENDLY EATERIES",
        cta: "TRY NOW",
        image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=600&h=300&fit=crop",
    },
    {
        id: 2,
        title: "HEALTHY BOWLS",
        cta: "ORDER NOW",
        image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=600&h=300&fit=crop",
    },
    {
        id: 3,
        title: "FRESH DEALS",
        cta: "EXPLORE",
        image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=600&h=300&fit=crop",
    },
];

export default function HomeScreen() {
    const [currentBannerSlide, setCurrentBannerSlide] = useState(0);
    const { data: tasteCuisinesData, loading: tasteLoading, error: tasteError, get } = useRequest();
    const [tasteList, setTasteList] = useState([])
    useEffect(() => {
        get("https://staging.fastor.ai/v1/m/restaurant?city_id=118&&")
    }, [get])
    useEffect(() => {
        if (tasteCuisinesData) {
            setTasteList(tasteCuisinesData?.data?.results)
            console.log(tasteCuisinesData?.data?.results);

        }
    }, [tasteCuisinesData, tasteLoading, tasteError]);

    const randomImages = useMemo(
        () => [
            "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400&h=300&fit=crop",
            "https://images.unsplash.com/photo-1495195134817-aeb325a55b65?w=400&h=300&fit=crop",
            "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=400&h=300&fit=crop",
        ],
        []
    );
    const getRandomImage = (idx) => randomImages[idx % randomImages.length];

    return (
        <div className="min-h-screen bg-white">
            {/* Header */}
            <div className="bg-white px-4 sm:px-6 pt-4 pb-6 border-b border-gray-100">
                <div className="max-w-6xl mx-auto">
                    <div className="flex items-center justify-end mb-4">
                        <div className="flex gap-2">
                            <button className="w-4 h-2  ">
                                <Facebook />
                            </button>
                            <button className="w-4 h-2 "><Send /></button>
                            <button className="w-4 h-2 "><Mail /></button>
                        </div>
                    </div>

                    <div className="shadow-[0_4px_6px_-1px_rgba(0,0,0,0.1)] p-4">
                        <p className="text-xs text-brand-muted">Pre Order From Po</p>
                        <h1 className="text-2xl font-bold text-brand-dark">
                            Connaught Place
                        </h1>
                    </div>
                    <div className="flex">
                        <div className="mt-6 max-w-[50%]">
                            <p className="text-sm text-brand-muted">Karan</p>
                            <h2 className="text-xl font-semibold text-brand-dark">
                                Let's explore this evening
                            </h2>
                        </div>

                        {/* Category Icons */}
                        <div className="flex gap-8 mt-6">
                            <CategoryIcon
                                label="Offers"
                                icon="🏷️"
                                bgColor="bg-orange-400 text-white"
                            />
                            <CategoryIcon
                                label="Wallet"
                                icon="💳"
                                bgColor="bg-blue-500 text-white"
                            />
                        </div></div>
                </div>
            </div>

            {/* Main Content */}
            <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
                {/* Your Taste Section */}
                <div className="mb-12">
                    <div className="flex items-center justify-between mb-6">
                        <h3 className="text-xl font-bold text-brand-dark">Your taste</h3>
                        <button className="text-brand-blue text-sm font-semibold flex items-center gap-1 hover:gap-2 transition-all">
                            see all <ChevronRight size={16} />
                        </button>
                    </div>

                    <div className="flex overflow-x-scroll gap-6 max-w-[440px]">
                        {tasteList?.map((restaurant) => (
                            <RestaurantCard
                                key={restaurant?.restaurant_id}
                                image={getRandomImage(restaurant?.restaurant_id)}
                                name={restaurant?.restaurant_name}
                                location={restaurant.address_complete}
                                category={restaurant.category}
                                variant="small"
                            />
                        ))}
                    </div>
                </div>

                {/* Carousel Banner */}
                <div className="mb-12">
                    <div className="relative rounded-3xl overflow-hidden bg-gray-900 text-white">
                        <div className="relative h-64 sm:h-80 flex items-center">
                            <img
                                src={bannerSlides[currentBannerSlide].image}
                                alt="Banner"
                                className="absolute inset-0 w-full h-full object-cover opacity-50"
                            />
                            <div className="relative z-10 px-6 sm:px-8">
                                <h3 className="text-3xl sm:text-4xl font-bold mb-4 max-w-sm">
                                    {bannerSlides[currentBannerSlide].title}
                                </h3>
                                <button className="bg-green-500 hover:bg-green-600 text-white font-bold px-6 py-2 rounded-lg transition-colors">
                                    {bannerSlides[currentBannerSlide].cta}
                                </button>
                            </div>
                        </div>

                        {/* Carousel Dots */}
                        <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex gap-2 z-20">
                            {bannerSlides.map((_, index) => (
                                <button
                                    key={index}
                                    onClick={() => setCurrentBannerSlide(index)}
                                    className={`w-2.5 h-2.5 rounded-full transition-colors ${index === currentBannerSlide ? "bg-white" : "bg-white/50"
                                        }`}
                                />
                            ))}
                        </div>
                    </div>
                </div>

                {/* Popular Ones Section */}
                <div>
                    <h3 className="text-xl font-bold text-brand-dark mb-6">
                        Popular Ones
                    </h3>

                    <div className="space-y-4">
                        {popularRestaurants.map((restaurant) => (
                            <div
                                key={restaurant.id}
                                className="flex gap-4 sm:gap-6 bg-white rounded-2xl overflow-hidden border border-gray-100 hover:shadow-md transition-shadow"
                            >
                                <div className="w-28 sm:w-32 h-28 sm:h-32 shrink-0 bg-gray-200 overflow-hidden">
                                    <img
                                        src={restaurant.image}
                                        alt={restaurant.name}
                                        className="w-full h-full object-cover"
                                    />
                                </div>

                                <div className="flex-1 py-4 pr-4">
                                    <h4 className="font-bold text-brand-dark text-lg">
                                        {restaurant.name}
                                    </h4>
                                    <p className="text-xs text-brand-muted mt-1">
                                        {restaurant.category}
                                    </p>
                                    <p className="text-xs text-brand-muted">
                                        {restaurant.location}
                                    </p>

                                    <div className="mt-3 flex items-center gap-4">
                                        <div className="flex items-center gap-2">
                                            <span className="text-orange-500 text-xs">🏷️</span>
                                            <span className="text-xs text-orange-500">
                                                {restaurant.offers}
                                            </span>
                                        </div>
                                    </div>

                                    <div className="mt-3 flex items-center justify-between">
                                        <div className="flex items-center gap-1">
                                            <span className="text-xs font-semibold text-brand-dark">
                                                ★ {restaurant.rating}
                                            </span>
                                            <span className="text-xs text-brand-muted">
                                                Popularity
                                            </span>
                                        </div>
                                        <span className="text-sm font-bold text-brand-dark">
                                            ${restaurant.price}
                                        </span>
                                    </div>
                                    <p className="text-xs text-brand-muted mt-1">
                                        Cost for two
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
