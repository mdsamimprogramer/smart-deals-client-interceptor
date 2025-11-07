import React, { use } from 'react';
import Product from '../product/Product';

const LatestProducts = ({ LatestProductsPromise }) => {
    const products = use(LatestProductsPromise);
    console.log(products);

    return (
        <div>
            <h2 className='text-4xl text-center'>Resent products</h2>
            <div className='grid grid-cols-1 mx-auto gap-6 md:grid-cols-2 lg:grid-cols-3'>
                {
                    products.map(product => <Product
                        key={product._id}
                        product={product}
                    ></Product>)
                }
            </div>
        </div>
    );
};

export default LatestProducts;