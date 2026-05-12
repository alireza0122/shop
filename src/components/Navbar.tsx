"use client"
import React from 'react';
import Link from "next/link";
import Container from "@/components/Container";
import {usePathname} from "next/navigation";
import {faShoppingBag} from "@fortawesome/free-solid-svg-icons";
import {FontAwesomeIcon} from "@fortawesome/react-fontawesome";

function Navbar() {


    const pathname = usePathname();

    const navlinks =[
        {
            title:" خانـــه ",
            href:"/",
        },
        {
            title:"فروشگـــاه ",
            href:"/store",
        }

    ]


    return (
        <>
            <div className="mb-3">
                <Container>
                    <div className="shadow py-3  flex justify-between   ">
                        <div className="">
                            {
                                navlinks.map((item) => (
                                    <Link className={`rounded p-3  ${pathname === item.href ? "bg-gray-100 p-3  " : ""}`}  key={item.href} href={item.href}>
                                        {item.title}
                                    </Link>
                                ))
                            }
                        </div>
                        <div className="">
                            <Link className={` rounded p-3 ps-1 ms-20 ${pathname === "/cart" ? "bg-gray-100 p-3  " : ""}`} href={"/cart"}>
                                سبـــــ<FontAwesomeIcon icon={faShoppingBag} style={{ color: "black" }} />ــــد خریـــد
                            </Link>
                        </div>
                    </div>
                </Container>
            </div>

        </>

    );
}

export default Navbar;