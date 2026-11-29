import Image from "next/image";
import Link from "next/link";

const classes = [
  {
    name: "Excalibur Prime",
    art: "/images/lop-excalibur.svg",
    alt: "Biểu tượng kiếm năng lượng của Excalibur Prime",
    text: "Chiến binh cận chiến với Skana. Radial Blind làm mù quân địch, Exalted Blade quét một vòng cung sáng.",
  },
  {
    name: "Mesa Prime",
    art: "/images/lop-mesa.svg",
    alt: "Biểu tượng hai súng Regulators của Mesa Prime",
    text: "Súng đôi Regulators bắn liên tục. Peacemaker khóa mục tiêu, Shatter Shield giảm sát thương.",
  },
  {
    name: "Wisp Prime",
    art: "/images/lop-wisp.svg",
    alt: "Biểu tượng năng lượng của Wisp Prime",
    text: "Súng năng lượng Fulmin. Sol Gate bắn tia xuyên mục tiêu, Reservoirs hồi máu và tăng tốc.",
  },
];

const stats = [
  ["Cấp nhân vật", "1 – 100"],
  ["Máu khởi đầu", "100"],
  ["Tên nhân vật", "2 – 50 ký tự"],
  ["Mật khẩu", "từ 6 ký tự"],
];

const steps = [
  ["Đăng ký", "Tạo tài khoản bằng tên đăng nhập và mật khẩu."],
  ["Đăng nhập", "Nhận token để truy cập nhân vật của riêng bạn."],
  ["Tạo nhân vật", "Đặt tên, chọn lớp rồi bắt đầu hành trình."],
];

export default function Home() {
  return (
    <main>
      <section className="hero">
        <Image
          className="hero-art"
          src="/images/nen-suong.svg"
          alt="Thực thể cơ khí khổng lồ với mắt xanh giữa chiến trường"
          fill
          priority
          unoptimized
          sizes="100vw"
        />
        <div className="wrap hero-inner">
          <div className="hero-rule" aria-hidden="true" />
          <p className="hero-subtitle">THE OLD WAR</p>
          <h1>WARFRAME</h1>
          <p className="hero-lead">
            Ba Warframe Prime, ba cách chiến đấu. Chọn khung hình, dùng chiêu
            năng lượng và vượt qua ba đợt tấn công trong đấu trường.
          </p>
          <div className="hero-actions">
            <Link className="btn" href="/dang-nhap">
              Tạo tài khoản
            </Link>
            <Link className="btn btn-secondary" href="#lop">
              Xem ba Warframe
            </Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap world-grid">
          <div>
            <div className="section-heading">
              <span className="section-index">01 / CHIẾN TRƯỜNG</span>
              <h2>Cuộc chiến cũ chưa từng kết thúc</h2>
              <p className="section-lead">
                Đấu trường rộng 110 đơn vị, nền tảng cao dần và hai loại địch:
                Lancer bắn xa, Charger lao tới cận chiến. Giữ khoảng cách hoặc
                xông vào — mỗi Warframe có một cách riêng.
              </p>
            </div>
            <figure className="figure">
              <div className="figure-frame">
                <Image
                  src="/images/the-gioi-1.svg"
                  alt="Lâu đài cổ nằm giữa sương đêm"
                  fill
                  unoptimized
                  sizes="(max-width: 960px) 100vw, 55vw"
                />
              </div>
              <figcaption>Đấu trường — nơi ba wave đầu tiên bắt đầu.</figcaption>
            </figure>
          </div>
          <div className="world-stack">
            <figure className="figure">
              <div className="figure-frame">
                <Image
                  src="/images/the-gioi-2.svg"
                  alt="Khu rừng bị sương bao quanh"
                  fill
                  unoptimized
                  sizes="(max-width: 960px) 100vw, 35vw"
                />
              </div>
              <figcaption>Thực thể cơ khí — bóng hình phía sau chiến trường.</figcaption>
            </figure>
            <p className="section-lead">
              Mỗi Warframe có hai chiêu năng lượng. Chiêu thứ nhất bật bằng Q,
              chiêu thứ hai bằng E. Năng lượng hồi theo thời gian, nên hãy chọn
              đúng lúc để vung kiếm hoặc mở khoan tia.
            </p>
          </div>
        </div>
      </section>

      <section className="section" id="lop">
        <div className="wrap">
          <div className="section-heading">
            <span className="section-index">02 / BA WARFRAME</span>
            <h2>Chọn cách bạn chiến đấu</h2>
            <p className="section-lead">
              Excalibur Prime cận chiến, Mesa Prime bắn súng đôi, Wisp Prime
              dùng năng lượng tia. Không khung hình nào thay được khung hình
              khác khi đội hình cần người giữ nhịp.
            </p>
          </div>
          <div className="class-grid">
            {classes.map((item) => (
              <article className="class-card" key={item.name}>
                <div className="class-mark">
                  <Image
                    src={item.art}
                    alt={item.alt}
                    fill
                    unoptimized
                    sizes="(max-width: 960px) 100vw, 33vw"
                  />
                </div>
                <h3>{item.name}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap stat-strip">
          <div>
            <div className="section-heading">
              <span className="section-index">03 / CHỈ SỐ</span>
              <h2>Giới hạn thật từ máy chủ</h2>
              <p className="section-lead">
                Những con số này do API kiểm tra, không phải lời hứa trên giấy.
              </p>
            </div>
            <ul className="stat-list">
              {stats.map(([label, value]) => (
                <li key={label}>
                  <span className="stat-label">{label}</span>
                  <span className="stat-value">{value}</span>
                </li>
              ))}
            </ul>
          </div>
          <figure className="figure">
            <div className="figure-frame">
              <Image
                src="/images/chi-so.svg"
                alt="Thanh chỉ số cấp và máu của nhân vật"
                fill
                unoptimized
                sizes="(max-width: 960px) 100vw, 45vw"
              />
            </div>
            <figcaption>Cấp và máu luôn hiển thị rõ trên trang tài khoản.</figcaption>
          </figure>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="section-heading">
            <span className="section-index">04 / BẮT ĐẦU</span>
            <h2>Ba bước vào game</h2>
          </div>
          <div className="steps">
            {steps.map(([title, text], index) => (
              <article className="step" key={title}>
                <div className="step-number" aria-hidden="true">
                  0{index + 1}
                </div>
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
          <figure className="figure steps-figure">
            <div className="figure-frame">
              <Image
                src="/images/ba-buoc.svg"
                alt="Sơ đồ ba bước đăng ký, đăng nhập và tạo nhân vật"
                fill
                unoptimized
                sizes="100vw"
              />
            </div>
          </figure>
          <div className="hero-actions" style={{ marginTop: 40 }}>
            <Link className="btn" href="/dang-nhap">
              Tạo tài khoản
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
