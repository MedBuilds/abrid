import { Swiper, SwiperSlide } from "swiper/react";
import { useEffect, useRef, useState } from "react";
import axios from "axios"
import { Autoplay } from "swiper/modules";
import "swiper/css";

function Hero() {
    const [vehicles, setVehicles] = useState([])

    useEffect(()=>{
        const getVehicles = async () => {
            const response = await axios.get('http://127.0.0.1:8000/api/v1/vehicles/')
            setVehicles(response.data.data)
        }

        getVehicles()
    }, [])

    const heroVehicles = vehicles.filter((vehicle) => vehicle.is_hero);
    const swiperRef = useRef(null);
    const [activeIndex, setActiveIndex] = useState(null);
    const activeVehicle = heroVehicles[activeIndex];

    return (
        <section className="relative bg-gray-600 overflow-hidden">
            <Swiper
                loop
                onSwiper={(swiper) => (swiperRef.current = swiper)}
                onSlideChange={(swiper) => setActiveIndex(swiper.realIndex)}
                slidesPerView={"auto"}
                speed={500}
                modules={[Autoplay]}
                autoplay={{
                    delay: 3000,
                    disableOnInteraction: false,
                    pauseOnMouseEnter: false,
                }}
            >
                {heroVehicles.map((vehicle) => (
                    <SwiperSlide>
                        <img
                            src={vehicle.main_image}
                            alt={`${vehicle} image`}
                            className="h-screen w-screen object-cover"
                        />
                    </SwiperSlide>
                ))}
            </Swiper>

            <div className="absolute z-19 right-6 bottom-6 rounded-lg p-5 flex flex-col items-center">
                <div className="flex gap-3 text-muted">
                    <button
                        onClick={() => swiperRef.current?.slidePrev()}
                        className="rounded-full border border-muted backdrop-blur-lg transition duration-300 hover:scale-98 hover:bg-black size-10 flex flex-col items-center justify-center cursor-pointer"
                    >
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            className="lucide lucide-chevron-left preview-icon size-7"
                        >
                            <path d="m15 18-6-6 6-6" />
                        </svg>
                    </button>
                    <button
                        onClick={() => swiperRef.current?.slideNext()}
                        className="rounded-full border border-muted backdrop-blur-lg transition duration-300 hover:scale-98 hover:bg-black size-10 flex flex-col items-center justify-center cursor-pointer"
                    >
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            className="lucide lucide-chevron-right preview-icon size-7"
                        >
                            <path d="m9 18 6-6-6-6" />
                        </svg>
                    </button>
                </div>
                <div className="flex gap-2 text-white mt-5 justify-center">
                    {heroVehicles.map((vehicle, index) => (
                        <button
                            key={vehicle.id}
                            className={`cursor-pointer h-2 w-5 bg-red/30 ${
                                activeIndex === index
                                    ? "rounded-lg w-10 bg-red/100"
                                    : "rounded-full"
                            }`}
                            onClick={() =>
                                swiperRef.current?.slideToLoop(index)
                            }
                        ></button>
                    ))}
                </div>
            </div>

            <div className="absolute w-screen z-10 text-white bottom-6 left-6 pb-5">
                <p className="text-sm text-white/80 rounded-lg border border-red/60 w-fit max-w-1/2 px-3 py-1 bg-red/20 mb-5">
                    <span className="text-red">•</span>{" "}
                    {activeVehicle?.description}
                </p>
                <p className="text-8xl max-w-3/5 mb-5">{activeVehicle?.name}</p>
                <p className="flex items-center gap-2 text-lg text-white/80 max-w-3/5">
                    Speed {activeVehicle?.top_speed_kmh}{" "}
                    <span className="text-muted text-sm">Km/H</span>{" "}
                    <span className="text-red">•</span>{" "}
                    {activeVehicle?.acceleration_0_100}s{" "}
                    <span className="text-muted text-sm">0-100</span>{" "}
                    <span className="text-red text-sm">•</span>{" "}
                    {activeVehicle?.price_per_day} DH{" "}
                    <span className="text-muted">/ day</span>
                </p>
                <div className="flex gap-2 mt-10">
                    <button className="text-xl px-10 py-2 rounded-full leading-none border border-red bg-red transition duration-300 text-white hover:border-red-hover hover:bg-red-hover hover:scale-98 hover:shadow-lg cursor-pointer">
                        Book this car
                    </button>
                    <button className="text-xl px-10 py-2 rounded-full leading-none border border-muted backdrop-blur-lg transition duration-300 text-white hover:border-red-hover hover:bg-red-hover hover:scale-98 hover:shadow-lg text-red cursor-pointer">
                        View details
                    </button>
                </div>
            </div>

            <div className="absolute inset-0 z-5 bg-black/35 pointer-events-none" />
            <div className="absolute inset-0 z-5 pointer-events-none bg-linear-to-r from-black/70 via-black/25 to-transparent" />
            <div className="absolute inset-0 z-5 pointer-events-none bg-linear-to-t from-black/70 via-transparent to-black/20" />
            <div className="absolute inset-0 z-5 pointer-events-none bg-[radial-gradient(ellipse_at_top_right,rgba(127,29,29,0.35),transparent_55%)]" />
            <div className="h-1/7 absolute bottom-0 w-full z-5 bg-linear-to-t from-black to-transparent pointer-events-none" />
        </section>
    );
}

export default Hero;
