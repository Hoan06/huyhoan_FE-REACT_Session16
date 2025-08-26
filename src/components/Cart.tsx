import { Component } from "react";
import { MdOutlineAddShoppingCart } from "react-icons/md";

interface Product {
  id: number;
  name: string;
  image: string;
  price: number;
  quantity: number;
}

interface CartProps {
  product: Product;
  onAddToCart: (product: Product) => void;
}

export class Cart extends Component<CartProps> {
  render() {
    const { product, onAddToCart } = this.props;
    return (
      <div className="cart">
        <img className="img-cart" src={product.image} alt={product.name} />
        <p>{product.name}</p>
        <p>{product.price.toLocaleString()} đ</p>
        <button className="btn-cart" onClick={() => onAddToCart(product)}>
          <MdOutlineAddShoppingCart style={{ marginRight: "10px" }} />
          Thêm vào giỏ hàng
        </button>
      </div>
    );
  }
}
