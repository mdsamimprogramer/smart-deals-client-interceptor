import React from 'react';
import { Link } from 'react-router';

const Product = ({ product }) => {
    const { title, price_min, price_max, image,_id} = product;
    return (
        <div className="bg-white border border-gray-200 rounded-lg shadow-md overflow-hidden">
            {/* Product Image */}
            <img src={image} alt={title} className="w-full h-48 p-4 rounded object-cover"/>

            {/* Product Info */}
            <div className="p-4">
                <h2 className="text-lg font-semibold text-gray-800">{title}</h2>
                <p className="text-purple-600 mt-2 text-sm">
                    ${price_min} - {price_max}
                </p>

                <Link to={`/productDetails/${_id}`} className="btn mt-4 w-full btn-primary rounded-md py-2 transition">
                    View Details
                </Link>
            </div>
        </div>
    );
};

export default Product;