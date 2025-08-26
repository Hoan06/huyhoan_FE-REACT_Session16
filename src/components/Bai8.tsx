import { Component } from "react";
import { MdOutlineShoppingCart } from "react-icons/md";
import { Cart } from "./Cart";
import "../App.css";

interface Product {
  id: number;
  name: string;
  image: string;
  price: number;
  quantity: number;
}

interface CartItem {
  id: number;
  name: string;
  price: number;
  quantity: number;
}

interface State {
  products: Product[];
  cartItems: CartItem[];
  isCartVisible: boolean;
}

export class Bai8 extends Component<object, State> {
  state = {
    products: [
      {
        id: 1,
        name: "Samsung Galaxy S23",
        image:
          "https://cdn.tgdd.vn/Products/Images/42/329149/iphone-16-pro-max-sa-mac-thumb-1-600x600.jpg",
        price: 20000000,
        quantity: 10,
      },
      {
        id: 2,
        name: "iPhone 14 Pro Max",
        image:
          "https://cdn.tgdd.vn/Products/Images/42/329149/iphone-16-pro-max-sa-mac-thumb-1-600x600.jpg",
        price: 41500000,
        quantity: 5,
      },
      {
        id: 1,
        name: "Samsung Galaxy S23",
        image:
          "https://cdn.tgdd.vn/Products/Images/42/329149/iphone-16-pro-max-sa-mac-thumb-1-600x600.jpg",
        price: 20000000,
        quantity: 10,
      },
      {
        id: 1,
        name: "Samsung Galaxy S23",
        image:
          "https://cdn.tgdd.vn/Products/Images/42/329149/iphone-16-pro-max-sa-mac-thumb-1-600x600.jpg",
        price: 20000000,
        quantity: 10,
      },
      {
        id: 1,
        name: "Samsung Galaxy S23",
        image:
          "https://cdn.tgdd.vn/Products/Images/42/329149/iphone-16-pro-max-sa-mac-thumb-1-600x600.jpg",
        price: 20000000,
        quantity: 10,
      },
      {
        id: 1,
        name: "Samsung Galaxy S23",
        image:
          "https://cdn.tgdd.vn/Products/Images/42/329149/iphone-16-pro-max-sa-mac-thumb-1-600x600.jpg",
        price: 20000000,
        quantity: 10,
      },
      {
        id: 1,
        name: "Samsung Galaxy S23",
        image:
          "https://cdn.tgdd.vn/Products/Images/42/329149/iphone-16-pro-max-sa-mac-thumb-1-600x600.jpg",
        price: 20000000,
        quantity: 10,
      },
      {
        id: 1,
        name: "Samsung Galaxy S23",
        image:
          "https://cdn.tgdd.vn/Products/Images/42/329149/iphone-16-pro-max-sa-mac-thumb-1-600x600.jpg",
        price: 20000000,
        quantity: 10,
      },
    ],
    cartItems: [],
    isCartVisible: false,
  };

  componentDidMount() {
    const savedCart = localStorage.getItem("cartItems");
    if (savedCart) {
      const parsedCart: CartItem[] = JSON.parse(savedCart);
      this.setState({ cartItems: parsedCart });
    }
  }

  componentDidUpdate(prevProps: object, prevState: State) {
    if (prevState.cartItems !== this.state.cartItems) {
      localStorage.setItem("cartItems", JSON.stringify(this.state.cartItems));
    }
  }

  handleAddToCart = (product: Product) => {
    this.setState((prevState) => {
      const cartItems = [...prevState.cartItems];
      const existingItem = cartItems.find((item) => item.id === product.id);

      if (existingItem) {
        if (existingItem.quantity + 1 > product.quantity) {
          alert("Số lượng sản phẩm trong kho không đủ!");
          return { ...prevState };
        }
        return {
          cartItems: cartItems.map((item) =>
            item.id === product.id
              ? { ...item, quantity: item.quantity + 1 }
              : item
          ),
        };
      } else {
        if (product.quantity < 1) {
          alert("Số lượng sản phẩm trong kho không đủ!");
          return { ...prevState };
        }
        return {
          cartItems: [
            ...cartItems,
            {
              id: product.id,
              name: product.name,
              price: product.price,
              quantity: 1,
            },
          ],
        };
      }
    });
  };

  toggleCart = () => {
    this.setState((prevState) => ({
      isCartVisible: !prevState.isCartVisible,
    }));
  };

  render() {
    const { products, cartItems, isCartVisible } = this.state;
    const totalPrice = cartItems.reduce(
      (total, item: CartItem) => total + item.price * item.quantity,
      0
    );

    return (
      <>
        <header
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            width: "100%",
            padding: "10px 20px",
            backgroundColor: "#fb923c",
            position: "fixed",
            top: 0,
            left: 0,
            zIndex: 1000,
            boxSizing: "border-box",
          }}
        >
          <nav style={{ display: "flex", gap: "15px" }}>
            <a href="#" style={{ color: "white", textDecoration: "none" }}>
              Trang chủ
            </a>
            <a href="#" style={{ color: "white", textDecoration: "none" }}>
              Danh sách sản phẩm
            </a>
          </nav>
          <MdOutlineShoppingCart
            size={28}
            color="white"
            onClick={this.toggleCart}
            style={{ cursor: "pointer" }}
          />
        </header>
        <div className="body-cart">
          {products.map((product) => (
            <Cart
              key={product.id}
              product={product}
              onAddToCart={this.handleAddToCart}
            />
          ))}
        </div>
        <div className={`cart-modal ${isCartVisible ? "" : "hidden"}`}>
          <h2>🛒 Giỏ hàng của bạn</h2>
          <div className="cart-items">
            {cartItems.length === 0 ? (
              <p>Giỏ hàng trống</p>
            ) : (
              cartItems.map((item: CartItem) => (
                <div key={item.id} className="cart-item">
                  <p>
                    {item.name} (x{item.quantity})
                  </p>
                  <p>{(item.price * item.quantity).toLocaleString()} đ</p>
                </div>
              ))
            )}
          </div>
          <div className="cart-total">
            <strong>Tổng tiền:</strong> {totalPrice.toLocaleString()} đ
          </div>
          <button className="btn btn-danger" onClick={this.toggleCart}>
            Đóng
          </button>
        </div>
      </>
    );
  }
}
