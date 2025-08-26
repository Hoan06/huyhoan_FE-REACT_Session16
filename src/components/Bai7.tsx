import { Component } from "react";
import { MdOutlineShoppingCart } from "react-icons/md";
import { MdOutlineAddShoppingCart } from "react-icons/md";
import "../App.css";

export class Bai7 extends Component {
  render() {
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

          <MdOutlineShoppingCart size={28} color="white" />
        </header>
        <div className="body-cart">
          <div className="cart">
            <img
              className="img-cart"
              src="https://cdn.tgdd.vn/Products/Images/42/329149/iphone-16-pro-max-sa-mac-thumb-1-600x600.jpg"
              alt=""
            />
            <p>Điện thoại samsung galaxy</p>
            <p>20.000.000 đ</p>
            <button className="btn-cart">
              <MdOutlineAddShoppingCart style={{ marginRight: "10px" }} />
              Thêm vào giỏ hàng
            </button>
          </div>
          <div className="cart">
            <img
              className="img-cart"
              src="https://cdn.tgdd.vn/Products/Images/42/329149/iphone-16-pro-max-sa-mac-thumb-1-600x600.jpg"
              alt=""
            />
            <p>Điện thoại samsung galaxy</p>
            <p>20.000.000 đ</p>
            <button className="btn-cart">
              <MdOutlineAddShoppingCart style={{ marginRight: "10px" }} />
              Thêm vào giỏ hàng
            </button>
          </div>
          <div className="cart">
            <img
              className="img-cart"
              src="https://cdn.tgdd.vn/Products/Images/42/329149/iphone-16-pro-max-sa-mac-thumb-1-600x600.jpg"
              alt=""
            />
            <p>Điện thoại samsung galaxy</p>
            <p>20.000.000 đ</p>
            <button className="btn-cart">
              <MdOutlineAddShoppingCart style={{ marginRight: "10px" }} />
              Thêm vào giỏ hàng
            </button>
          </div>
          <div className="cart">
            <img
              className="img-cart"
              src="https://cdn.tgdd.vn/Products/Images/42/329149/iphone-16-pro-max-sa-mac-thumb-1-600x600.jpg"
              alt=""
            />
            <p>Điện thoại samsung galaxy</p>
            <p>20.000.000 đ</p>
            <button className="btn-cart">
              <MdOutlineAddShoppingCart style={{ marginRight: "10px" }} />
              Thêm vào giỏ hàng
            </button>
          </div>
          <div className="cart">
            <img
              className="img-cart"
              src="https://cdn.tgdd.vn/Products/Images/42/329149/iphone-16-pro-max-sa-mac-thumb-1-600x600.jpg"
              alt=""
            />
            <p>Điện thoại samsung galaxy</p>
            <p>20.000.000 đ</p>
            <button className="btn-cart">
              <MdOutlineAddShoppingCart style={{ marginRight: "10px" }} />
              Thêm vào giỏ hàng
            </button>
          </div>
          <div className="cart">
            <img
              className="img-cart"
              src="https://cdn.tgdd.vn/Products/Images/42/329149/iphone-16-pro-max-sa-mac-thumb-1-600x600.jpg"
              alt=""
            />
            <p>Điện thoại samsung galaxy</p>
            <p>20.000.000 đ</p>
            <button className="btn-cart">
              <MdOutlineAddShoppingCart style={{ marginRight: "10px" }} />
              Thêm vào giỏ hàng
            </button>
          </div>
          <div className="cart">
            <img
              className="img-cart"
              src="https://cdn.tgdd.vn/Products/Images/42/329149/iphone-16-pro-max-sa-mac-thumb-1-600x600.jpg"
              alt=""
            />
            <p>Điện thoại samsung galaxy</p>
            <p>20.000.000 đ</p>
            <button className="btn-cart">
              <MdOutlineAddShoppingCart style={{ marginRight: "10px" }} />
              Thêm vào giỏ hàng
            </button>
          </div>
          <div className="cart">
            <img
              className="img-cart"
              src="https://cdn.tgdd.vn/Products/Images/42/329149/iphone-16-pro-max-sa-mac-thumb-1-600x600.jpg"
              alt=""
            />
            <p>Điện thoại samsung galaxy</p>
            <p>20.000.000 đ</p>
            <button className="btn-cart">
              <MdOutlineAddShoppingCart style={{ marginRight: "10px" }} />
              Thêm vào giỏ hàng
            </button>
          </div>
        </div>
        <div className="cart-modal hidden">
          <h2>🛒 Giỏ hàng của bạn</h2>
          <div className="cart-items">
            <div className="cart-item">
              <p>Điện thoại Samsung Galaxy</p>
              <p>20.000.000 ₫</p>
            </div>
            <div className="cart-item">
              <p>Iphone 14 Promax</p>
              <p>41.500.000 ₫</p>
            </div>
          </div>
          <div className="cart-total">
            <strong>Tổng tiền:</strong> 61.500.000 ₫
          </div>
          <button className="btn btn-danger">Đóng</button>
        </div>
      </>
    );
  }
}
