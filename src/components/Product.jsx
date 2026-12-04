import { useEffect } from 'react'
import { addItem, removeItem } from '../redux/slice'
import { useDispatch, useSelector } from 'react-redux'
import { fetchProducts } from '../redux/productSlice'

function Product() {

  const dispatch = useDispatch()

  useEffect(() => {
    dispatch(fetchProducts())
  }, [dispatch])

  const products = useSelector((state) => state?.products?.items)

  const cartSelector = useSelector((state) => {
    return state.cart.items;
  });


  return (
    <div className="products-grid">
      {
        products?.length > 0 && products.map((item) => (
          <div className="product-card" key={item.id}>
            <div className="product-image-container">
              <img src={item.thumbnail} alt={item?.title} className="product-image" />
              <span className="product-badge">{item?.category}</span>
            </div>

            <div className="product-details">
              <div className="product-rating">
                <span className="rating-star">★</span>
                <span className="rating-score">{item.rating}</span>
              </div>

              <h3 className="product-title">{item?.title}</h3>
              <p className="product-description">{item?.description}</p>

              <div className="product-footer">
                <div className="product-pricing">
                  <span className="product-price">${item?.price}</span>
                </div>

                {cartSelector.find(cartItem => cartItem.id === item.id) ? (<button onClick={() => dispatch(removeItem(item))} className="add-to-cart-btn remove" type="button">
                  Remove from Cart
                </button>) : (<button onClick={() => dispatch(addItem(item))} className="add-to-cart-btn" type="button">
                  Add to Cart
                </button>)}


              </div>
            </div>

          </div>
        ))
      }
    </div>


  )
}

export default Product
