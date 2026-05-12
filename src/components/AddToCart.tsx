"use client"

import { useShoppingContext } from "@/context/ShoppingCartContext";

interface IAddToProduct {
    id: number
}

function AddToCart({ id }: IAddToProduct) {

    const {
        cartItems,
        handleIncreaseProductQty,
        getProductQty
    } = useShoppingContext();

    return (
        <div className="flex items-center gap-2">
            <button
                onClick={() => handleIncreaseProductQty(id)}
                className="px-3 bg-gray-800 rounded-2xl text-white"
            >
                +
            </button>

            <span className="px-3 text-amber-300">
                {getProductQty(id)}
            </span>

            <button
                disabled
                className="px-3 bg-gray-500 rounded-2xl text-white cursor-not-allowed"
            >
                -
            </button>
        </div>
    );
}

export default AddToCart;
