import { useEffect, useRef, useState } from "react";
import {
  Search,
  ChevronDown,
  ChevronRight,
  ShoppingCart,
  Sparkles,
  Check,
  Globe,
  Play,
  QrCode,
} from "lucide-react";
import "../css/Tintuc.css";

const NEWS = [
  {
    image:
      "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=800&q=85",
    category: "NÔNG NGHIỆP",
    date: "20/12/2026",
    title: "Truy xuất nguồn gốc giúp nâng cao niềm tin với nông sản",
    description:
      "Tìm hiểu cách thông tin minh bạch hỗ trợ người tiêu dùng lựa chọn sản phẩm.",
  },
  {
    image:
      "https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=800&q=85",
    category: "CANH TÁC",
    date: "15/12/2026",
    title: "Hướng đến quy trình canh tác nông nghiệp bền vững",
    description:
      "Những thực hành tốt góp phần cải thiện chất lượng và giảm tác động môi trường.",
  },
  {
    image:
      "https://images.unsplash.com/photo-1560493676-04071c5f467b?auto=format&fit=crop&w=800&q=85",
    category: "NHÀ NÔNG",
    date: "10/12/2026",
    title: "Kết nối nhà nông với thị trường số",
    description:
      "Ứng dụng công nghệ trong quản lý mùa vụ, lô hàng và phân phối nông sản.",
  },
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

function getCartCount() {
  try {
    const cart = JSON.parse(localStorage.getItem("agriCart") || "[]");
    return cart.reduce((total, item) => total + Number(item.qty || 0), 0);
  } catch {
    return 0;
  }
}

function TinTuc() {
  const [query, setQuery] = useState("");
  const [cart, setCart] = useState(0);

  useEffect(() => {
    const updateCart = () => {
      setCart(getCartCount());
    };

    updateCart();

    window.addEventListener("storage", updateCart);
    window.addEventListener("focus", updateCart);

    return () => {
      window.removeEventListener("storage", updateCart);
      window.removeEventListener("focus", updateCart);
    };
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();

    window.location.href =
      "san-pham.html?q=" + encodeURIComponent(query.trim());
  };

  return (
    <div className="news-page">
      {/* HEADER */}
      <header className="header">
        <a className="logo" href="trang-chu">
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
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Tìm kiếm nông sản ..."
          />

          <button type="submit">Tìm kiếm</button>
        </form>

        <span className="avatar" aria-label="Tài khoản" />

        <nav className="nav">
          <div className="dropdown">
            <a href="san-pham">
              Sản phẩm
              <ChevronDown size={14} className="dropdown-arrow" />
            </a>

            <div className="dropdown-menu">
              <a href="san-pham?category=Rau%20củ">Rau củ</a>
              <a href="san-pham?category=Trái%20cây">Trái cây</a>
              <a href="san-pham?category=Đặc%20sản">Đặc sản vùng miền</a>
              <a href="san-pham?category=Nông%20sản%20hữu%20cơ">
                Nông sản hữu cơ
              </a>
              <a href="san-pham?category=Gạo">Gạo &amp; ngũ cốc</a>
              <a href="san-pham?category=OCOP">Sản phẩm OCOP</a>
            </div>
          </div>

          <a href="san-pham#trace">Truy xuất</a>
          <a href="tin-tuc">Tin tức</a>
          <a href="lien-he">Liên hệ</a>

          <a className="cart" href="gio-hang" aria-label="Giỏ hàng">
            <ShoppingCart size={23} />
            <b className="count">{cart}</b>
          </a>
        </nav>
      </header>

      {/* MAIN - TIN TỨC */}
      <main className="news-container">
        <h1 className="page-title">Tin tức nông nghiệp</h1>

        <p className="news-intro">
          Cập nhật kiến thức, câu chuyện nhà nông và thông tin truy xuất nguồn
          gốc.
        </p>

        <div className="news-grid">
          {NEWS.map((news, index) => (
            <article className="card news-card" key={index}>
              <img src={news.image} alt={news.title} />

              <div className="info">
                <span className="news-date">
                  {news.category} · {news.date}
                </span>

                <h2>{news.title}</h2>

                <p>{news.description}</p>

                <a className="small" href="#">
                  Đọc tiếp →
                </a>
              </div>
            </article>
          ))}
        </div>
      </main>

      {/* FOOTER */}
      <footer className="news-footer">
        <div className="footgrid">
          <div>
            <h3 className="footer-brand">
              <Sparkles size={20} />
              AGRICHAIN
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
                <ChevronRight size={13} />
                Quy trình mua hàng
              </li>
              <li>
                <ChevronRight size={13} />
                Điều khoản sử dụng
              </li>
              <li>
                <ChevronRight size={13} />
                Chính sách đổi trả
              </li>
              <li>
                <ChevronRight size={13} />
                Hướng dẫn truy xuất
              </li>
              <li>
                <ChevronRight size={13} />
                Câu hỏi thường gặp (FAQs)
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
                <Check size={13} />
                100% Tự nhiên
              </span>

              <span>
                <Check size={13} />
                Truy xuất nguồn gốc
              </span>

              <span>
                <Check size={13} />
                Đạt chuẩn VietGAP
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
    </div>
  );
}

export default TinTuc;
