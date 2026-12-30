import { useEffect, useRef, useState } from "react";
import {
  Search,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ShoppingCart,
  Wheat,
  Sprout,
  Apple,
  Fish,
  Gift,
  Menu,
  QrCode,
  Sparkles,
  Check,
  Globe,
  Play,
} from "lucide-react";
import "../css/trangchu.css";

const DEAL_PRODUCTS = [
  {
    id: "deal-1",
    name: "Dừa Dâu Cà Mau đạt chứng nhận OCOP",
    image:
      "https://images.unsplash.com/photo-1559181567-c3190ca9959b?auto=format&fit=crop&w=600&q=85",
    price: "50.000đ",
    oldPrice: "60.000đ",
  },
  {
    id: "deal-2",
    name: "Dừa Dâu Cà Mau đạt chứng nhận OCOP",
    image:
      "https://images.unsplash.com/photo-1559181567-c3190ca9959b?auto=format&fit=crop&w=600&q=85",
    price: "50.000đ",
    oldPrice: "60.000đ",
  },
  {
    id: "deal-3",
    name: "Cam sành loại 2",
    image:
      "https://images.unsplash.com/photo-1547514701-42782101795e?auto=format&fit=crop&w=600&q=85",
    price: "50.000đ",
    oldPrice: "60.000đ",
  },
  {
    id: "deal-4",
    name: "Đu đủ chín tự nhiên",
    image:
      "https://images.unsplash.com/photo-1517282009859-f000ec3b26fe?auto=format&fit=crop&w=600&q=85",
    price: "50.000đ",
    oldPrice: "60.000đ",
  },
];

const PRODUCTS = [
  {
    id: "p1",
    name: "Dừa Dâu Cà Mau đạt chứng nhận OCOP",
    image:
      "https://images.unsplash.com/photo-1559181567-c3190ca9959b?auto=format&fit=crop&w=600&q=85",
    price: "50.000đ",
    oldPrice: "60.000đ",
  },
  {
    id: "p2",
    name: "Cam sành loại 2",
    image:
      "https://images.unsplash.com/photo-1547514701-42782101795e?auto=format&fit=crop&w=600&q=85",
    price: "50.000đ",
    oldPrice: "60.000đ",
  },
  {
    id: "p3",
    name: "Sầu Riêng Musangking",
    image:
      "https://images.unsplash.com/photo-1526318472351-c75fcf070305?auto=format&fit=crop&w=600&q=85",
    price: "50.000đ",
    oldPrice: "60.000đ",
  },
  {
    id: "p4",
    name: "Rau xanh hữu cơ",
    image:
      "https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=600&q=85",
    price: "50.000đ",
    oldPrice: "60.000đ",
  },
  {
    id: "p5",
    name: "Nông sản tươi sạch",
    image:
      "https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=600&q=85",
    price: "50.000đ",
    oldPrice: "60.000đ",
  },
];

const CATEGORIES = [
  { href: "#rice", label: "Gạo, các sản phẩm từ gạo", Icon: Wheat },
  { href: "#coffee", label: "Cà phê, trà, cacao", Icon: Sprout },
  { href: "#vegetables", label: "Hàng nông sản tươi", Icon: Apple },
  { href: "#seafood", label: "Thủy hải sản", Icon: Fish },
  { href: "#special", label: "Đặc sản vùng miền", Icon: Gift },
  { href: "#products", label: "Tất cả danh mục", Icon: Menu, isAll: true },
];

const SECTIONS = [
  { id: "vegetables", title: "Sản phẩm nổi bật" },
  { id: "special", title: "Đặc sản" },
  { id: "fruits", title: "Trái cây tươi" },
  { id: "organic", title: "Nông sản hữu cơ" },
  { id: "rice", title: "Gạo & ngũ cốc" },
  { id: "ocop", title: "Sản phẩm OCOP" },
  { id: "coffee", title: "Cà phê, trà & cacao" },
  { id: "seafood", title: "Thủy hải sản" },
];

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

function Trangchu() {
  const [query, setQuery] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [cart, setCart] = useState(0);
  const [showToast, setShowToast] = useState(false);

  const dealsRef = useRef(null);
  const timerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const handleAddCart = () => {
    setCart((prev) => prev + 1);
    setShowToast(true);
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => {
      setShowToast(false);
    }, 1600);
  };

  const handleSearch = (e) => {
    e.preventDefault();
    setSearchTerm(query.toLowerCase().trim());
  };

  const scrollDeals = (direction) => {
    const container = dealsRef.current;
    if (!container) return;
    const firstCard = container.querySelector(".card");
    const amount = firstCard ? firstCard.offsetWidth + 14 : 250;
    container.scrollBy({
      left: direction * amount,
      behavior: "smooth",
    });
  };

  const matchSearch = (name) =>
    !searchTerm || name.toLowerCase().includes(searchTerm);

  const renderCard = (product, key) => (
    <article
      key={key}
      className="card"
      style={{ display: matchSearch(product.name) ? "flex" : "none" }}
    >
      <img src={product.image} alt={product.name} />
      <div className="info">
        <div className="name">{product.name}</div>
        <div className="prices">
          <b className="price">{product.price}</b>
          <del className="old">{product.oldPrice}</del>
        </div>
        <div className="buyrow">
          <button type="button" className="buy" onClick={handleAddCart}>
            Mua ngay
          </button>
          <ShoppingCart size={19} />
        </div>
      </div>
    </article>
  );

  return (
    <div className="daily-page">
      {/* HEADER */}
      <header className="header">
        <a className="logo" href="#">
          <span className="logo-icon">
            <Sparkles size={16} />
          </span>
          AGRICHAIN
        </a>

        <form className="search" onSubmit={handleSearch}>
          <span className="search-icon">
            <Search size={18} />
          </span>
          <input
            id="q"
            value={query}
            onChange={(e) => {
              const val = e.target.value;
              setQuery(val);
              if (!val.trim()) setSearchTerm("");
            }}
            placeholder="Tìm kiếm nông sản ..."
          />
          <button type="submit">Tìm kiếm</button>
        </form>

        <span className="avatar" aria-label="Tài khoản" />

        <nav className="nav">
          <div className="dropdown">
            <a href="#products">
              Sản phẩm
              <ChevronDown size={14} className="dropdown-arrow" />
            </a>

            <div className="dropdown-menu">
              <a href="#vegetables">Rau củ</a>
              <a href="#fruits">Trái cây</a>
              <a href="#special">Đặc sản vùng miền</a>
              <a href="#organic">Nông sản hữu cơ</a>
              <a href="#rice">Gạo &amp; ngũ cốc</a>
              <a href="#ocop">Sản phẩm OCOP</a>
            </div>
          </div>

          <a href="#trace">Truy xuất</a>
          <a href="#news">Tin tức</a>
          <a href="#contact">Liên hệ</a>

          <a className="cart" href="#cart" aria-label="Giỏ hàng">
            <ShoppingCart size={23} />
            <b className="count" id="count">
              {cart}
            </b>
          </a>
        </nav>
      </header>

      {/* BANNER */}
      <section className="hero">
        <div className="hero-content">
          <h1>
            NÔNG SẢN SẠCH
            <br />
            &amp; TƯƠI NGON
          </h1>

          <p>Từ Nông Trại Đến Bàn Ăn · 100% Tự Nhiên &amp; An Toàn</p>

          <span className="pill">TƯƠI MỚI MỖI NGÀY</span>
          <span className="pill">MUA NGAY ❯</span>

          <div className="dots">● ● ●</div>
        </div>
      </section>

      {/* THANH DANH MỤC */}
      <section className="category-strip">
        <div className="category-container">
          {CATEGORIES.map(({ href, label, Icon, isAll }) => (
            <a key={href} href={href} className="category-item">
              <div
                className={`category-icon ${isAll ? "all-category-icon" : ""}`}
              >
                <Icon size={26} />
              </div>
              <span className="category-name">{label}</span>
            </a>
          ))}
        </div>
      </section>

      {/* MAIN */}
      <main id="products">
        {/* ƯU ĐÃI */}
        <section className="deals" ref={dealsRef}>
          <div className="deal-label">
            <span>
              ƯU ĐÃI
              <br />
              CỦA THÁNG
            </span>
          </div>

          <button
            type="button"
            className="arrow left"
            onClick={() => scrollDeals(-1)}
            aria-label="Cuộn sang trái"
          >
            <ChevronLeft size={22} />
          </button>

          {DEAL_PRODUCTS.map((product) => renderCard(product, product.id))}

          <button
            type="button"
            className="arrow right"
            onClick={() => scrollDeals(1)}
            aria-label="Cuộn sang phải"
          >
            <ChevronRight size={22} />
          </button>
        </section>

        {/* CÁC MỤC SẢN PHẨM */}
        {SECTIONS.map((sec) => (
          <section className="section" id={sec.id} key={sec.id}>
            <h2>{sec.title}</h2>
            <div className="grid">
              {PRODUCTS.map((product) =>
                renderCard(product, `${sec.id}-${product.id}`),
              )}
            </div>
          </section>
        ))}
      </main>

      {/* FOOTER */}
      <footer id="contact">
        <div className="footgrid">
          <div>
            <h3 className="footer-brand">
              <Sparkles size={20} /> AGRICHAIN
            </h3>
            <p>Công ty Cổ phần Agrichain Việt Nam</p>
            <p>
              Địa chỉ: 217B, Nguyễn Văn Cừ, P. An Khánh, Q. Ninh Kiều, TP. Cần
              Thơ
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
              mang đến nông sản an toàn, chất lượng vượt trội và tốt cho sức
              khỏe cộng đồng.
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
          © 2026 Agrichain Việt Nam. Bản quyền thuộc về Agrichain VN. | Phát
          triển bởi Hệ thống Truy xuất Nguồn gốc Agrichain
        </div>
      </footer>

      {showToast && <div className="toast">Đã thêm sản phẩm vào giỏ hàng!</div>}
    </div>
  );
}

export default Trangchu;
