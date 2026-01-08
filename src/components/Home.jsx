import React from 'react'
import shant from '../assets/shant.png'

const Home = () => {
    return (
        <main
            className="min-h-screen w-full bg-[#FFF8F3] bg-[url('/developer.png')] bg-no-repeat bg-left object-cover"
        >
            <nav>
                <div className="max-w-7xl mx-auto px-1 md:px-6 lg:px-12 flex justify-between items-center pt-5 lg:pt-12">
                    <h1 className="text-2xl lg:text-4xl font-bold">
                        Sh<span className="text-amber-600">an</span>to
                    </h1>

                    <div className="flex gap-8 items-center">
                        <button className="hover:text-orange-500 cursor-pointer">Portfolio</button>
                        <button className="hover:text-orange-500 cursor-pointer">Blogs</button>
                        <button className="px-5 py-2 text-lg bg-orange-500 text-white rounded cursor-pointer">
                            Hire Me
                        </button>
                    </div>
                </div>
            </nav>
            <section className="h-3/4 max-w-10/12 mx-auto px-6 lg:px-12 flex  lg:flex-row items-center bg-amber-100 mt-5 lg:mt-26 rounded-2xl shadow-3xl hover:shadow-4xl inset-shadow-md sm:flex-col-reverse flex-col-reverse">

                <div className="w-full lg:w-1/2 mt-16 lg:mt-32 space-y-6">
                    <h2 className="text-3xl">Hi, I am</h2>

                    <h1 className="text-5xl lg:text-6xl font-bold">
                        Shanto <span className="text-orange-700">Dev</span> Sharma
                    </h1>

                    <p className="text-gray-600 max-w-md">
                        Shot what able cold new see hold. Friendly as an betrayed formerly he.
                        Morning because as to society behaved moments.
                    </p>

                    <div className="flex gap-6 items-center pt-6">
                        <button className="px-6 py-3 text-lg bg-orange-500 rounded text-white hover:bg-orange-600 cursor-pointer">
                            Download CV
                        </button>
                        <button className="px-6 py-3 text-lg border border-orange-500 text-orange-500 rounded hover:bg-orange-500 hover:text-white cursor-pointer">
                            Contact
                        </button>
                    </div>
                </div>

                <div className="w-[90%] lg:w-1/2 relative flex items-end justify-center mt-22 lg:mt-32">
                    <div className="absolute lg:w-[420px] h-[420px] rounded-full bg-orange-100 "></div>
                    <div className="absolute w-[380px] h-[380px] rounded-full bg-orange-200"></div>
                    <div className="absolute w-[320px] h-[320px] rounded-full bg-orange-300"></div>
                    <div className="absolute w-[270px] h-[270px] rounded-full bg-orange-400"></div>

                    <img
                        src={shant}
                        alt="Shanto"
                        className="relative z-10 w-[260px] lg:w-[320px] object-cover"
                    />
                </div>

            </section>
        </main>
    )
}

export default Home