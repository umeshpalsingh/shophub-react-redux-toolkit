import { useDispatch, useSelector } from "react-redux"
import { clearCart, removeItem } from "../redux/slice";
import "./Cart.css";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";


function Cart() {

    const cartSelector = useSelector(state => state.cart.items);

    const dispatch = useDispatch();

    const [cartItems, setCartItems] = useState(cartSelector);

    const navigate = useNavigate()

    useEffect(() => {
        setCartItems(cartSelector)
    }, [cartSelector])

    const manageQuantity = (id, q) => {
        console.log(id, q)

        let quantity = parseInt(q) > 1 ? parseInt(q) : 1

        const cartTempItems = cartSelector.map((item) => {
            return item.id === id ? { ...item, quantity } : item
        })

        setCartItems(cartTempItems);

        console.log(cartTempItems)
    }

    const handlePlaceOrder = () => {
        localStorage.clear();
        dispatch(clearCart());
        alert("Order placed")
        navigate("/")
    }

    return (
        <div className="cart-container">
            <div className="cart-header">
                <h2>Shopping Cart</h2>
                <span className="cart-total-items">
                    Total Items: {cartItems.length}
                </span>
            </div>

            {cartItems.length > 0 ? cartItems.map((item) => (
                <div className="cart-item" key={item.id}>
                    <div className="item-img">
                        <img src={item?.thumbnail} alt={item.title} />
                        <div className="item-details">
                            <h4>{item.title}</h4>
                            <p>{item.brand}</p>
                        </div>
                    </div>
                    <div className="item-actions">
                        <div className="quantity">
                            <input onChange={(e) => manageQuantity(item.id, e.target.value)} value={item.quantity ? item.quantity : 1} type="number" placeholder="quantity" min={1} />
                        </div>
                        <div className="actions">
                            <span className="item-price">{(item.quantity ? item.price * item.quantity : item.price).toFixed(2)}</span>
                            <button onClick={() => dispatch(removeItem(item))} className="add-to-cart-btn remove" type="button">Remove</button>
                        </div>
                    </div>
                </div>
            ))
                : <h1 className="cart-empty">Cart is empty</h1>
            }

            <div className="cart-footer">
                <h4>Items Total</h4>
                <span>
                    Amount: ${(cartItems.reduce((acc, item) => item.quantity ? acc + (item.price * item.quantity) : acc + item.price, 0)).toFixed(2)}
                </span>
            </div>

            <button onClick={handlePlaceOrder} className="place-btn">Place Order</button>
        </div>
    )
}


export default Cart