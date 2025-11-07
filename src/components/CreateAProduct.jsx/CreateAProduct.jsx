import React from "react";
import Swal from "sweetalert2";
import useAuth from "../../hooks/useAuth";
import useAxiosSecure from "../../hooks/useAxiosSecure";

const CreateAProduct = () => {
    const { user } = useAuth()

    const axiosSecure = useAxiosSecure();

    const handleProduct = (e) => {
        e.preventDefault();
        const title = e.target.title.value;
        const image = e.target.image.value;
        const price_min = e.target.price_min.value;
        const price_max = e.target.price_max.value;
        console.log(title, image, price_min, price_max);

        const newProduct = {
            title, image, price_min, price_max,
            email: user.email,
            seller_name: user.displayName,
        };
        // axios.post(`http://localhost:3000/products`, newProduct)

        //     .then(data => {
        //         console.log(data.data);
        //         if (data.data.insertedId) {
        //             Swal.fire({
        //                 position: "top-end",
        //                 icon: "success",
        //                 title: "Your product has been create",
        //                 showConfirmButton: false,
        //                 timer: 1500,
        //             });
        //         }
        //     })

        axiosSecure.post('/products', newProduct)
            .then(data => {
                console.log(data.data);
            })
    };

    return (
        <div className="lg:w-11/12 mx-auto">
            <form onSubmit={handleProduct}>
                <fieldset className="fieldset">
                    <label className="label">Name</label>
                    <input name="name" type="title" className="input" />
                    {/* email */}
                    <label className="label">Image Url</label>
                    <input name="image" type="text" className="input" />
                    {/* my bid amount*/}
                    <label className="label">Price_min</label>
                    <input name="price_min" type="text" className="input" placeholder="Min Price" />
                    {/* my bid amount*/}
                    <label className="label">Price_max</label>
                    <input name="price_max" type="text" className="input" placeholder="Max Price" />

                    <button className="btn btn-neutral mt-4">Add a product</button>
                </fieldset>
            </form>
        </div>
    );
};

export default CreateAProduct;
