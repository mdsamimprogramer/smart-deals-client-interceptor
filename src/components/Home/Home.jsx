import React from "react";
import LatestProducts from "../LatestProducts/LatestProducts";

const LatestProductsPromise = fetch("http://localhost:3000/latest-products").
    then((res) => res.json());
const Home = () => {
    return (
        <div>
            <div className="flex items-center justify-center p-6 py-10 text-center bg-gradient-to-br from-indigo-50 to-purple-100">
                <div className="max-w-4xl z-10">
                    <h1 className="text-6xl font-extrabold text-[#333350] leading-tight mb-4">
                        Deal Your <span className="text-purple-700">Products</span>
                        <br />
                        In A Smart Way !
                    </h1>
                    <p className="text-lg text-gray-600 mb-10 max-w-xl mx-auto">
                        SmartDeals helps you sell, resell, and shop from trusted local sellers
                        — all in one place!
                    </p>
                    <div className="flex justify-center mb-8">
                        <input
                            type="text"
                            placeholder="search For Products, Categories..."
                            className="w-[450px] max-w-full p-4 border border-gray-300 rounded-l-full shadow-md outline-none"
                        />
                        <button className="px-6 rounded-r-full text-xl btn-primary"></button>
                    </div>

                    <div className="flex justify-center gap-5">
                        <button className="px-8 py-3 btn-primary text-white font-semibold rounded-lg shadow-md">
                            Watch All Products
                        </button>
                        <button className="px-8 py-3 text-purple-600 border-2 border-purple-600 font-semibold rounded-lg">
                            Post an Product
                        </button>
                    </div>
                </div>
            </div>
            <LatestProducts LatestProductsPromise={LatestProductsPromise}></LatestProducts>
        </div>

    );
};

export default Home;
