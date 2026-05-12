import React from 'react';
import Container from "@/components/Container";
import Products from "@/components/Products";
import Link from "next/link";

export interface IProducts{
    id:number,
    img: string,
    title: string,
    description: string,
    price: number
}



async function Store({}:IProducts) {

    // const data = [
    //     {
    //         id:1,
    //         img:"https://pikfree.ir/wp-content/uploads/edd/2023/01/3d-stylized-figure-hipster-bearded-man-Top.jpg",
    //         title:"عنوان یک",
    //         description:"scnanjkcnkjsanjcnjsncjnsajkcn",
    //         price:50
    //     },
    //     {
    //         id:2,
    //         img:"https://www.alamto.com/wp-content/uploads/2023/12/winter-20.jpg",
    //         title:"عنوان دو",
    //         description:"scnanjkcnkjsanjcnjsncjnsajkcn",
    //         price:65
    //     },
    //     {
    //         id:3,
    //         img:"https://irpik.com/wp-content/uploads/2023/11/cute-photographer-cartoon-vector-icon-illustration-people-Top.jpg",
    //         title:"عنوان سه",
    //         description:"scnanjkcnkjsanjcnjsncjnsajkcn",
    //         price:80
    //     },
    //     {
    //         id:4,
    //         img:"https://img.bisms.ir//2016/05/39_bisms.ir-2016-05-30.jpg",
    //         title:"عنوان چهار",
    //         description:"scnanjkcnkjsanjcnjsncjnsajkcn",
    //         price:99
    //     },
    // ]

    const resault = await fetch("http://localhost:3000/Products")
    const data = await resault.json() as IProducts[];

    return (
        <>
            <Container>
                <h1 className="mt-5">فروشگـــاه</h1>

                <div className="grid grid-cols-4 gap-11">
                    {
                        data.map((item)=>(
                            <Link href={`/store/${item.id}`} key={item.id}>
                                <Products {...item} />
                            </Link>
                        ))
                    }
                </div>

            </Container>
        </>
    );
}

export default Store;