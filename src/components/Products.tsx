import React from 'react';
 interface IProducts {
    id: number,
    img:string
    title: string,
    description: string,
    price: number
}


function Products({id,img,title,description,price}:IProducts ) {
    return (
        <div className="" >
            <img key={id} className="aspect-video" src={img} alt="img"/>
            <div className="shadow p-2">
                <h1>{title}</h1>
                <p className="break-all ">{description}</p>
                <p className="text-green-500 text-end">{price} <span>$</span></p>
            </div>
        </div>
    );
}

export default Products;