"use client"
import React, {useEffect, useState} from 'react';
import {CartItems} from "@/context/ShoppingCartContext";
import axios from "axios";
import {IProducts} from "@/app/store/page";


function CartItem({id, qty}:CartItems) {


    const [data,setData] = useState({} as IProducts)

    useEffect(() => {
        axios(`http://localhost:3000/Products/${id}`).then(result=>{
            const {data} = result
            setData(data)
        })
    }, []);


    return (
        <div className="grid grid-cols-1 gap-4 mt-2">

            <div className="w-full shadow flex items-start gap-4 p-2">

                <img
                    className="w-50 h-35 rounded"
                    src={data.img}
                    alt="img"
                />

                <div className="flex flex-col justify-between p-2 flex-1">
                    <div>
                        <h1>{data.title}</h1>
                    </div>
                    <div>
                        <p>
                            {data.description}
                        </p>
                    </div>
                </div>

                <div className="flex items-start">
                    <h1 className="text-green-500">{data.price} <span>$</span></h1>
                </div>
                <div className="flex items-start">
                    <h1 className="text-green-500">تعـــداد <span>{qty}</span></h1>
                </div>
                {/*<div className="flex items-start">*/}
                {/*    <h1 className="text-green-500">ای دی <span>{id}</span></h1>*/}
                {/*</div>*/}
            </div>

        </div>


    );
}

export default CartItem;