import React from 'react';
import Container from "@/components/Container";
import Link from "next/link";
import {faShoppingBag} from "@fortawesome/free-solid-svg-icons";
import {FontAwesomeIcon} from "@fortawesome/react-fontawesome";
import { faAnglesLeft } from "@fortawesome/free-solid-svg-icons";
import AddToCart from "@/components/AddToCart";
interface IProducts {
    params: Promise<{ id: number }>;
    searchParams: Promise<object>;

}

export interface IIProducts {
    id: number,
    img:string
    title: string,
    description: string,
    price: number
}
async function StoreItem({params}: IProducts) {


    const {id} = await params;

    const result = await fetch(`http://localhost:3000/Products/${id}`);
    const data = await result.json() as IIProducts;



    return (
        <div>
            <Container>
                <div className="bg-gray-900 flex mt-10">
                    <div className="">
                        <img
                            className="w-150"
                            src={data.img}
                            alt=""/>
                    </div>
                    <div className=" p-3 text-white">
                        <h1>
                            {data.title}
                        </h1>
                        <p className="pt-8">
                            {data.description}

                        </p>
                    </div>
                </div>

                <div className=" p-3 bg-gray-500 py-3 flex justify-between mb-60">
                    <AddToCart id={id} />
                    <div className="text-white">
                        <Link href="/cart">
                            <button>
                                سبــــ<FontAwesomeIcon icon={faShoppingBag} style={{ color: "black" }} />ـد خرید
                            </button>
                        </Link>
                    </div>
                    <div className="text-white">
                        <Link href="/store">
                            <button>
                               صفحه قبـــــ<FontAwesomeIcon icon={faAnglesLeft} style={{ color: "black" }} />ـــلی
                            </button>
                        </Link>
                    </div>
                </div>
            </Container>
        </div>
    );
}

export default StoreItem;










