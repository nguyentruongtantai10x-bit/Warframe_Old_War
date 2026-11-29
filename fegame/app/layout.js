import { Barlow, Barlow_Condensed } from "next/font/google";
import Link from "next/link";
import "./tokens.css";
import "./globals.css";

const barlow = Barlow({
  variable: "--font-barlow",
  subsets: ["vietnamese", "latin"],
  weight: ["400", "500", "600"],
});

const barlowCondensed = Barlow_Condensed({
  variable: "--font-barlow-condensed",
  subsets: ["vietnamese", "latin"],
  weight: ["500", "600", "700"],
});

export const metadata = {
  title: "WARFRAME: THE OLD WAR",
  description: "WARFRAME: THE OLD WAR — game hành động 2D với ba Warframe Prime.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="vi" className={`${barlow.variable} ${barlowCondensed.variable}`}>
      <body>
        <header className="site-header">
          <div className="site-header-inner">
            <Link href="/" className="brand">
              WARFRAME
            </Link>
            <nav className="site-nav" aria-label="Điều hướng chính">
              <Link href="/#lop">Ba lớp</Link>
              <Link href="/dang-nhap">Đăng nhập</Link>
              <Link href="/tai-khoan">Tài khoản</Link>
            </nav>
          </div>
        </header>

        {children}

        <footer className="site-footer">
          <div className="site-footer-inner">
            <p className="footer-brand">WARFRAME: THE OLD WAR</p>
            <nav className="footer-nav" aria-label="Điều hướng chân trang">
              <Link href="/dang-nhap">Đăng nhập</Link>
              <Link href="/tai-khoan">Tài khoản</Link>
              <Link href="/nguon-anh">Nguồn ảnh</Link>
            </nav>
            <p className="footer-note">Ảnh minh họa do chúng tôi tự vẽ bằng SVG.</p>
          </div>
        </footer>
      </body>
    </html>
  );
}
