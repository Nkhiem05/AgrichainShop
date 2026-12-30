import { useState } from "react";
import {
  Search,
  ChevronDown,
  ChevronRight,
  ChevronLeft,
  ShoppingCart,
  QrCode,
  Sparkles,
  Check,
  Globe,
  Play,
  Trash2,
  Lock,
  ArrowRight,
  Package,
  Truck,
  PackageCheck,
} from "lucide-react";
import "../css/GioHang.css";

const CART_KEY = "agriCart";
const ORDER_KEY = "agriOrder";
const FALLBACK_IMAGE = "https://placehold.co/100x100/eaf5eb/087b3b?text=Agri";

const SAMPLE_CART_ITEMS = [
  {
    id: "ag-01",
    name: "Gạo ST25 Hữu Cơ Sóc Trăng (Túi 5kg)",
    category: "Gạo & ngũ cốc • VietGAP",
    price: 165000,
    quantity: 1,
    image: "https://placehold.co/100x100/eaf5eb/087b3b?text=ST25",
  },
  {
    id: "ag-02",
    name: "Xoài Cát Hòa Lộc Loại 1 (Hộp 2kg)",
    category: "Trái cây • Truy xuất nguồn gốc",
    price: 120000,
    quantity: 1,
    image: "https://placehold.co/100x100/eaf5eb/087b3b?text=Xoai",
  },
];

const VOUCHERS = {
  AGRI10: { type: "percent", value: 10, min: 100000 },
  AGRI20: { type: "fixed", value: 20000, min: 150000 },
  WELCOME: { type: "fixed", value: 15000, min: 50000 },
};

// Đổi lại nếu trang chủ của bạn không nằm ở "/"
const HOME = "/";
const COLORS = { error: "#e53935", warning: "#d97706", success: "#087b3b" };
const EMPTY_MESSAGE = { text: "", color: "" };

const formatMoney = (amount) => Number(amount).toLocaleString("vi-VN") + "đ";

function loadCart() {
  try {
    const saved = JSON.parse(localStorage.getItem(CART_KEY) || "[]");
    if (!Array.isArray(saved) || saved.length === 0) return SAMPLE_CART_ITEMS;

    return saved
      .filter((item) => item && typeof item === "object")
      .map((item) => ({
        ...item,
        quantity: Math.max(1, Number(item.quantity) || 1),
        price: Math.max(0, Number(item.price) || 0),
      }));
  } catch (error) {
    console.error("Không thể đọc giỏ hàng:", error);
    return SAMPLE_CART_ITEMS;
  }
}

function calculateDiscount(subtotal, code) {
  const voucher = VOUCHERS[code];
  if (!voucher || subtotal < voucher.min) return 0;

  if (voucher.type === "percent") {
    return Math.round((subtotal * voucher.value) / 100);
  }
  return Math.min(voucher.value, subtotal);
}

function FacebookIcon({ size = 16 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M13.5 22v-8.2h2.8l.4-3.2h-3.2V8.5c0-.9.3-1.6 1.6-1.6h1.7V4c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3v2.4H6v3.2h2.8V22h4.7z" />
    </svg>
  );
}

function InstagramIcon({ size = 16 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

function Header({ cartCount }) {
  const [keyword, setKeyword] = useState("");

  const searchProducts = (e) => {
    e.preventDefault();
    const value = keyword.trim();
    if (!value) return;
    window.location.href = "san-pham.html?search=" + encodeURIComponent(value);
  };

  return (
    <header className="header">
      <a className="logo" href={HOME}>
        <span className="logo-icon">
          <Sparkles size={16} />
        </span>
        AGRICHAIN
      </a>

      <form className="search" onSubmit={searchProducts}>
        <span className="search-icon">
          <Search size={18} />
        </span>
        <input
          value={keyword}
          onChange={(e) => setKeyword(e.target.value)}
          placeholder="Tìm kiếm nông sản ..."
        />
        <button type="submit">Tìm kiếm</button>
      </form>

      <span className="avatar" aria-label="Tài khoản" />

      <nav className="nav">
        <div className="dropdown">
          <a href={`${HOME}#products`}>
            Sản phẩm
            <ChevronDown size={14} className="dropdown-arrow" />
          </a>

          <div className="dropdown-menu">
            <a href={`${HOME}#vegetables`}>Rau củ</a>
            <a href={`${HOME}#fruits`}>Trái cây</a>
            <a href={`${HOME}#special`}>Đặc sản vùng miền</a>
            <a href={`${HOME}#organic`}>Nông sản hữu cơ</a>
            <a href={`${HOME}#rice`}>Gạo &amp; ngũ cốc</a>
            <a href={`${HOME}#ocop`}>Sản phẩm OCOP</a>
          </div>
        </div>

        <a href={`${HOME}#trace`}>Truy xuất</a>
        <a href={`${HOME}#news`}>Tin tức</a>
        <a href="#contact">Liên hệ</a>

        <a className="cart" href="#" aria-label="Giỏ hàng">
          <ShoppingCart size={23} />
          <b className="count">{cartCount}</b>
        </a>
      </nav>
    </header>
  );
}

function CartItem({ item, onChangeQuantity, onRemove }) {
  const name = item.name || item.title || "Sản phẩm nông sản";

  return (
    <div className="product-item is-checked">
      <div />

      <div className="product-info">
        <img
          className="product-image"
          src={item.image || item.img || FALLBACK_IMAGE}
          alt={name}
          onError={(e) => {
            e.currentTarget.onerror = null;
            e.currentTarget.src = FALLBACK_IMAGE;
          }}
        />
        <div>
          <div className="product-name">{name}</div>
          <div className="product-category">
            {item.category || "Nông sản sạch"}
          </div>
        </div>
      </div>

      <div className="product-price">{formatMoney(item.price)}</div>

      <div className="quantity-control">
        <button type="button" onClick={() => onChangeQuantity(-1)}>
          −
        </button>
        <span>{item.quantity}</span>
        <button type="button" onClick={() => onChangeQuantity(1)}>
          +
        </button>
      </div>

      <div className="item-total">
        {formatMoney(item.price * item.quantity)}
      </div>

      <button
        type="button"
        className="delete-button"
        title="Xóa sản phẩm"
        onClick={onRemove}
      >
        <Trash2 size={16} />
      </button>
    </div>
  );
}

function Footer() {
  return (
    <footer id="contact">
      <div className="footgrid">
        <div>
          <h3 className="footer-brand">
            <Sparkles size={20} /> AGRICHAIN
          </h3>
          <p>Công ty Cổ phần Agrichain Việt Nam</p>
          <p>
            Địa chỉ: 217B, Nguyễn Văn Cừ, P. An Khánh, Q. Ninh Kiều, TP. Cần Thơ
          </p>
          <p>Điện thoại: 0123 123 456</p>
          <p>Email: info@agrichain.vn</p>
          <div className="social-row">
            <Globe size={16} />
            <FacebookIcon size={16} />
            <InstagramIcon size={16} />
            <Play size={16} />
          </div>
        </div>

        <div>
          <h3>HỖ TRỢ KHÁCH HÀNG</h3>
          <ul>
            <li>
              <ChevronRight size={13} /> Quy trình mua hàng
            </li>
            <li>
              <ChevronRight size={13} /> Điều khoản sử dụng
            </li>
            <li>
              <ChevronRight size={13} /> Chính sách đổi trả
            </li>
            <li>
              <ChevronRight size={13} /> Hướng dẫn truy xuất
            </li>
            <li>
              <ChevronRight size={13} /> Câu hỏi thường gặp (FAQs)
            </li>
          </ul>
        </div>

        <div className="promise">
          <h3>CAM KẾT CỦA CHÚNG TÔI</h3>
          <p>
            Sự hài lòng của khách hàng là ưu tiên hàng đầu. Agrichain cam kết
            mang đến nông sản an toàn, chất lượng vượt trội và tốt cho sức khỏe
            cộng đồng.
          </p>
          <p className="promise-list">
            <span>
              <Check size={13} /> 100% Tự nhiên
            </span>
            <span>
              <Check size={13} /> Truy xuất nguồn gốc
            </span>
            <span>
              <Check size={13} /> Đạt chuẩn VietGAP
            </span>
          </p>
        </div>

        <div>
          <h3>TRUY XUẤT &amp; KẾT NỐI</h3>
          <div className="qr">
            <QrCode size={64} />
          </div>
          <p>Quét mã để truy xuất</p>
          <p>VISA ● MoMo</p>
        </div>
      </div>

      <div className="copy">
        © 2026 Agrichain Việt Nam. Bản quyền thuộc về Agrichain VN. | Phát triển
        bởi Hệ thống Truy xuất Nguồn gốc Agrichain
      </div>
    </footer>
  );
}

function GioHang() {
  const [cart, setCart] = useState(loadCart);
  const [voucherInput, setVoucherInput] = useState("");
  const [appliedVoucher, setAppliedVoucher] = useState("");
  const [message, setMessage] = useState(EMPTY_MESSAGE);

  const totalQuantity = cart.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0,
  );
  // Miễn phí vận chuyển từ 300.000đ
  const shipping = subtotal === 0 || subtotal >= 300000 ? 0 : 25000;
  const discount = calculateDiscount(subtotal, appliedVoucher);
  const total = Math.max(0, subtotal + shipping - discount);

  const shownMessage =
    appliedVoucher && discount === 0
      ? {
          text: "Đơn hàng chưa đạt giá trị tối thiểu của mã.",
          color: COLORS.warning,
        }
      : message;

  const updateCart = (nextCart) => {
    setCart(nextCart);
    localStorage.setItem(CART_KEY, JSON.stringify(nextCart));

    if (nextCart.length === 0) {
      setAppliedVoucher("");
      setVoucherInput("");
      setMessage(EMPTY_MESSAGE);
    }
  };

  const changeQuantity = (index, change) => {
    updateCart(
      cart
        .map((item, i) =>
          i === index ? { ...item, quantity: item.quantity + change } : item,
        )
        .filter((item) => item.quantity > 0),
    );
  };

  const removeItem = (index) => {
    if (
      !window.confirm("Bạn có chắc chắn muốn xóa sản phẩm này khỏi giỏ hàng?")
    ) {
      return;
    }
    updateCart(cart.filter((_, i) => i !== index));
  };

  const applyVoucher = () => {
    const code = voucherInput.trim().toUpperCase();

    if (!code) {
      setMessage({ text: "Vui lòng nhập mã giảm giá.", color: COLORS.error });
      return;
    }

    const voucher = VOUCHERS[code];

    if (!voucher) {
      setAppliedVoucher("");
      setMessage({ text: "Mã giảm giá không hợp lệ.", color: COLORS.error });
      return;
    }

    if (subtotal < voucher.min) {
      setAppliedVoucher("");
      setMessage({
        text: `Đơn hàng cần đạt tối thiểu ${formatMoney(voucher.min)} để sử dụng mã.`,
        color: COLORS.warning,
      });
      return;
    }

    setAppliedVoucher(code);
    setMessage({ text: "Áp dụng mã thành công!", color: COLORS.success });
  };

  const checkout = () => {
    if (cart.length === 0) {
      window.alert("Giỏ hàng của bạn đang trống!");
      return;
    }

    // Lưu thông tin đơn hàng để trang thanh toán sử dụng
    localStorage.setItem(
      ORDER_KEY,
      JSON.stringify({
        items: cart,
        subtotal,
        shipping,
        discount,
        voucher: appliedVoucher,
        total,
      }),
    );
    window.location.href = "thanh-toan.html";
  };

  return (
    <div className="cart-page">
      <Header cartCount={totalQuantity} />

      <main>
        <div className="breadcrumb">
          <a href={HOME}>Trang chủ</a>
          <span> / </span>
          <span>Giỏ hàng</span>
        </div>

        <h1 className="page-title">Giỏ hàng của bạn</h1>

        <div className="cart-layout">
          <section className="product-box">
            <div className="box-heading">
              <h2>Sản phẩm đã chọn</h2>
              <span className="product-count">{totalQuantity} sản phẩm</span>
            </div>

            <div className="product-header">
              <span />
              <span>Sản phẩm</span>
              <span>Đơn giá</span>
              <span className="col-quantity">Số lượng</span>
              <span>Thành tiền</span>
              <span />
            </div>

            <div>
              {cart.length === 0 ? (
                <div className="empty-cart">
                  <div className="empty-icon">
                    <ShoppingCart size={55} />
                  </div>
                  <h3>Giỏ hàng đang trống</h3>
                  <p>Hãy khám phá các sản phẩm nông sản của AGRICHAIN nhé!</p>
                  <a href={`${HOME}#products`} className="shop-button">
                    Khám phá sản phẩm
                  </a>
                </div>
              ) : (
                cart.map((item, index) => (
                  <CartItem
                    key={`${item.id ?? item.name}-${index}`}
                    item={item}
                    onChangeQuantity={(change) => changeQuantity(index, change)}
                    onRemove={() => removeItem(index)}
                  />
                ))
              )}
            </div>

            <a href={`${HOME}#products`} className="continue-shopping">
              <ChevronLeft size={15} /> Tiếp tục mua sắm
            </a>
          </section>

          <div className="right-column">
            <div className="process-box">
              <div className="delivery-steps">
                <span className="step-icon active" title="Xác nhận đơn hàng">
                  <Check size={18} />
                </span>
                <span className="step-arrow">
                  <ArrowRight size={18} />
                </span>
                <span className="step-icon" title="Đóng gói">
                  <Package size={18} />
                </span>
                <span className="step-arrow">
                  <ArrowRight size={18} />
                </span>
                <span className="step-icon" title="Vận chuyển">
                  <Truck size={18} />
                </span>
                <span className="step-arrow">
                  <ArrowRight size={18} />
                </span>
                <span className="step-icon" title="Giao hàng thành công">
                  <PackageCheck size={18} />
                </span>
              </div>
            </div>

            <section className="summary-box">
              <h2>Thông tin đơn hàng</h2>

              <div className="summary-row">
                <span>Tạm tính</span>
                <strong>{formatMoney(subtotal)}</strong>
              </div>

              <div className="summary-row">
                <span>Phí vận chuyển</span>
                <strong>
                  {shipping === 0 && subtotal > 0
                    ? "Miễn phí"
                    : formatMoney(shipping)}
                </strong>
              </div>

              <div className="summary-divider" />

              <div className="voucher-title">Mã giảm giá</div>

              <div className="voucher-form">
                <input
                  type="text"
                  placeholder="Nhập mã giảm giá"
                  value={voucherInput}
                  onChange={(e) => setVoucherInput(e.target.value)}
                />
                <button type="button" onClick={applyVoucher}>
                  Áp dụng
                </button>
              </div>

              <div
                className="voucher-message"
                style={{ color: shownMessage.color }}
              >
                {shownMessage.text}
              </div>

              <div className="summary-row discount-row">
                <span>Giảm giá</span>
                <strong>{formatMoney(discount)}</strong>
              </div>

              <div className="summary-divider" />

              <div className="total-row">
                <span>Tổng thanh toán</span>
                <div className="total-price">{formatMoney(total)}</div>
              </div>

              <button
                type="button"
                className="checkout-button"
                disabled={cart.length === 0}
                onClick={checkout}
              >
                TIẾN HÀNH THANH TOÁN <ArrowRight size={16} />
              </button>

              <p className="secure-note">
                <Lock size={12} /> Thông tin đơn hàng của bạn được bảo mật
              </p>
            </section>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}

export default GioHang;
