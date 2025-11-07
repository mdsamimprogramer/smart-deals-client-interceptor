import React, { useContext, useEffect, useRef, useState } from "react";
import { useLoaderData } from "react-router";
import { AuthContext } from "../../context/AuthContext";
import Swal from "sweetalert2";
import axios from "axios";

const ProductDetails = () => {
    const { _id: productId } = useLoaderData();
    const [bids, setBids] = useState([]);
    const bidModalRef = useRef(null);
    const { user } = useContext(AuthContext);

    useEffect(() => {
        axios.get(`http://localhost:3000/products/bids/${productId}`, {
            headers: {
                Authorization: `Bearer ${user.accessToken}`,
            }
        })
            .then(data => {
                setBids(data.data);
            })
            
    }, [productId, user]);


    // useEffect(() => {
    //     fetch(`http://localhost:3000/products/bids/${productId}`, {
    //         headers: {
    //             authorization: `Bearer ${user.accessToken}`,
    //         }
    //     })
    //         .then(res => res.json())
    //         .then(data => {
    //             console.log('bids for this product', data);
    //             setBids(data);
    //         })
    // }, [productId,user])

    const handleOpen = () => {
        bidModalRef.current.showModal();
    };

    const handleBidSubmit = (e) => {
        e.preventDefault();
        const name = e.target.name.value;
        const email = e.target.email.value;
        const bid = e.target.bid.value;
        console.log(name, email, bid, productId);
        const newBid = {
            product: productId,
            buyer_name: name,
            buyer_email: email,
            bid_price: bid,
            bid_image: user?.photoURL,
            status: "pending",
        };

        fetch("http://localhost:3000/bids", {
            method: "POST",
            headers: {
                "content-type": "application/json",
            },
            body: JSON.stringify(newBid),
        })
            .then((res) => res.json())
            .then((data) => {
                if (data.insertedId) {
                    bidModalRef.current.close();
                    Swal.fire({
                        position: "top-end",
                        icon: "success",
                        title: "Your bid has been place",
                        showConfirmButton: false,
                        timer: 1500,
                    });
                    // add the bid
                    newBid._id = data.insertedId;
                    const newBids = [...bids, newBid];
                    newBids.sort((a, b) => b.bid_price - a.bid_price);
                    setBids(newBids);
                }
            });
    };

    return (
        <div>
            {/* product info */}
            <div className="p-6">
                <button onClick={handleOpen} className="btn btn-primary">
                    I want to buy this product
                </button>

                {/* Modal */}
                <dialog
                    ref={bidModalRef}
                    className="modal modal-bottom sm:modal-middle"
                >
                    <div className="modal-box">
                        <h3 className="font-bold text-lg">Give the best offer!</h3>
                        <p className="py-4">
                            Press ESC key or click the button below to close
                        </p>

                        <form onSubmit={handleBidSubmit}>
                            <fieldset className="fieldset">
                                <label className="label">Name</label>
                                <input
                                    name="name"
                                    type="text"
                                    className="input"
                                    readOnly
                                    defaultValue={user?.displayName || "Guest User"}
                                />
                                {/* email */}
                                <label className="label">Email</label>
                                <input
                                    name="email"
                                    type="email"
                                    className="input"
                                    readOnly
                                    defaultValue={user?.email || "guest@example.com"}
                                />
                                <label className="label">Bid</label>
                                {/* my bid */}
                                <input
                                    name="bid"
                                    type="text"
                                    className="input"
                                    placeholder="Your Bid"
                                />

                                <button className="btn btn-neutral mt-4">Place your bid</button>
                            </fieldset>
                        </form>

                        <div className="modal-action">
                            <form method="dialog">
                                <button className="btn">Cancel</button>
                            </form>
                        </div>
                    </div>
                </dialog>
            </div>

            {/* bids for this product */}
            <div>
                <h3 className="text-3xl">
                    My bids <span className="text-primary">{bids.length}</span>
                </h3>
                <div className="overflow-x-auto">
                    <table className="table">
                        {/* head */}
                        <thead>
                            <tr>
                                <th>Sl No.</th>
                                <th>Buyer Name</th>
                                <th>Buyer email</th>
                                <th>Bid Price</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {/* row 1 */}
                            {bids.map((bid, index) => (
                                <tr key={bid._id}>
                                    <th>{index + 1}</th>
                                    <td>
                                        <div className="flex items-center gap-3">
                                            <div className="avatar">
                                                <div className="mask mask-squircle h-12 w-12">
                                                    <img
                                                        src="https://img.daisyui.com/images/profile/demo/2@94.webp"
                                                        alt="Avatar Tailwind CSS Component"
                                                    />
                                                </div>
                                            </div>
                                            <div>
                                                <div className="font-bold">{bid.buyer_name}</div>
                                                <div className="text-sm opacity-50">United States</div>
                                            </div>
                                        </div>
                                    </td>
                                    <td>{bid.buyer_email}</td>
                                    <td>{bid.bid_price}</td>
                                    <th>
                                        <button className="btn btn-ghost btn-xs">details</button>
                                    </th>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default ProductDetails;
