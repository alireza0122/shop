import React from 'react';
import Link from "next/link";

function Footer() {
    return (
        <div className="bg-gray-800 text-white  p-3 mt-8    ">

            <div className=" flex justify-around py-8">
                <Link href="/" className="bg-gray-900 p-2 rounded-2xl">خانـــه</Link>
                <Link href="/store" className="bg-gray-900 p-2 rounded-2xl">فروشـــگاه</Link>
                <Link href="/cart" className="bg-gray-900 p-2 rounded-2xl">سبـــد خرید</Link>
            </div>
        </div>
    );
}

export default Footer;