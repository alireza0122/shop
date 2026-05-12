"use client"
import { useShoppingContext } from "@/context/ShoppingCartContext";
import Container from "@/components/Container";
import CartItem from "@/components/CartItem";
import {FontAwesomeIcon} from "@fortawesome/react-fontawesome";
import {faShoppingBag} from "@fortawesome/free-solid-svg-icons";


interface ICartItems {
    id:number,
    qty:number
}


function Cary({id,qty}:ICartItems) {

    const { cartItems } = useShoppingContext();


    return (
        <Container>
            <div className="mt-5">
                سبــــ<FontAwesomeIcon icon={faShoppingBag} style={{color: "gold"}}/>ـــد خرید
            </div>
            <div className="w-full">
                {
                    cartItems.map(item => (
                        <CartItem key={item.id} {...item} />
                    ))

                }

            </div>


            <div className="bg-gray-700 text-white  p-3 mt-8">
                <div className="">
                    <h3>قیمت کل : <span className="text-green-500">77$</span></h3>
                    <h3>سود شما از این خرید : <span className="text-green-500">77$</span></h3>
                    <h3>قیمت نهایی : <span className="text-green-500">77$</span></h3>
                    <h3> تعداد : <span className="text-green-500">{qty}</span></h3>
                </div>

            </div>
        </Container>

    );
}

export default Cary;