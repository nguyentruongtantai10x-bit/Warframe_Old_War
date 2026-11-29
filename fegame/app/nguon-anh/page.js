const images = [
  ["nen-suong.svg", "Nền hero: thực thể cơ khí và chiến trường"],
  ["the-gioi-1.svg", "Đấu trường"],
  ["the-gioi-2.svg", "Thực thể cơ khí"],
  ["lop-excalibur.svg", "Biểu tượng Excalibur Prime"],
  ["lop-mesa.svg", "Biểu tượng Mesa Prime"],
  ["lop-wisp.svg", "Biểu tượng Wisp Prime"],
  ["chi-so.svg", "Thanh cấp và máu"],
  ["ba-buoc.svg", "Sơ đồ ba bước"],
];

export default function NguonAnhPage() {
  return (
    <main className="account-page">
      <div className="wrap">
        <div className="section-heading">
          <span className="section-index">NGUỒN ẢNH</span>
          <h1>Ảnh minh họa</h1>
          <p className="section-lead">
            Tất cả ảnh trên web này được vẽ bằng SVG cho bài lab. Không dùng ảnh
            chụp màn hình hay artwork của game thương mại.
          </p>
        </div>
        <ul className="source-list">
          {images.map(([file, description]) => (
            <li key={file}>
              <code>/images/{file}</code>
              <span>{description}</span>
              <span>Tác giả: nhóm làm bài · Giấy phép: tác phẩm gốc cho bài lab</span>
            </li>
          ))}
        </ul>
      </div>
    </main>
  );
}
