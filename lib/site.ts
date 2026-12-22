/**
 * Thông tin doanh nghiệp – nguồn dữ liệu DUY NHẤT cho toàn site.
 *
 * Trước đây địa chỉ, hotline và email được chép tay ở Header, Footer, trang liên
 * hệ và trang giới thiệu, dẫn tới tình trạng mỗi nơi một địa chỉ khác nhau.
 * Mọi thay đổi thông tin công ty từ nay chỉ sửa tại file này.
 */

export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || 'https://cangiare.com';

export const BUSINESS = {
  name: 'Cân Vạn Thịnh Phát',
  /** Tên pháp lý đầy đủ, đúng theo trang giới thiệu của canvanthinhphat.com */
  legalName:
    'Công ty TNHH Sản Xuất Thương Mại Dịch Vụ Cân Điện Tử Vạn Thịnh Phát',
  /** Mã số thuế — thông tin bắt buộc công bố, tăng độ tin cậy (tiêu chí 9) */
  taxCode: '0316441699',

  address: {
    street: '605 Quốc lộ 13',
    ward: 'Phường Hiệp Bình',
    city: 'TP. Hồ Chí Minh',
    country: 'Việt Nam',
    /** Địa chỉ đầy đủ một dòng, dùng để hiển thị. */
    full: '605 Quốc lộ 13, Phường Hiệp Bình, TP. Hồ Chí Minh, Việt Nam',
  },

  /**
   * Hotline chính của công ty, dùng cho nút gọi, link Zalo và mã QR Zalo.
   * Đổi số ở đây là toàn bộ website cập nhật theo; nhớ chạy lại
   * `node scripts/gen-zalo-qr.mjs` để sinh mã QR Zalo mới.
   */
  phones: ['0369.759.187'],

  email: 'canvanthinhphat@gmail.com',

  openingHours: [
    { label: 'Thứ 2 – Thứ 6', time: '8:00 – 17:30' },
    { label: 'Thứ 7', time: '8:00 – 12:00' },
  ],

  social: {
    facebook: 'https://www.facebook.com/share/199wuzrdpL/?mibextid=wwXIfr',
  },

  /**
   * Mã QR Zalo trỏ tới hotline chính.
   * File tĩnh sinh sẵn bằng `node scripts/gen-zalo-qr.mjs` — không gọi dịch
   * vụ QR bên ngoài lúc chạy nên không phụ thuộc mạng bên thứ ba (tiêu chí 7).
   * Chạy lại script này mỗi khi đổi hotline chính.
   */
  zaloQr: '/zalo-qr.svg',

  maps: {
    embed:
      'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d9735.328153114564!2d106.71712638288983!3d10.850012652328257!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3175294ccb9340d5%3A0x8c132b508576bcf8!2zQ8OibiBW4bqhbiBUaOG7i25oIFBow6F0!5e1!3m2!1svi!2sus!4v1758380395114!5m2!1svi!2sus',
    directions:
      'https://www.google.com/maps/search/?api=1&query=605+Quoc+lo+13+Phuong+Hiep+Binh+TP+Ho+Chi+Minh',
  },

  /**
   * Thông tin chuyển khoản.
   * Chỉ hiển thị ở trang "Hướng dẫn mua hàng", KHÔNG để ở Footer mọi trang —
   * canvanthinhphat.com cũng không công bố công khai số tài khoản.
   */
  bank: {
    name: 'Ngân hàng TMCP Á Châu (ACB)',
    shortName: 'ACB',
    accountNumber: '199911115118',
    /**
     * Tên chủ tài khoản — lấy đúng như app ngân hàng hiển thị khi chuyển tiền
     * tới số này. Viết KHÔNG DẤU và IN HOA: chuẩn VietQR chỉ nhận ký tự ASCII,
     * có dấu sẽ làm hỏng mã QR.
     */
    accountHolder: 'CTY TNHH SXTMDV CAN DIEN TU VAN THINH PHAT',
    /**
     * Mã ngân hàng theo chuẩn VietQR (Napas) — dùng để sinh ảnh QR động.
     * 970416 = ACB. Sinh QR từ API thay vì nhúng ảnh tĩnh: khi đổi số tài
     * khoản chỉ cần sửa ở file này, mã QR tự cập nhật theo, không lo QR cũ
     * trỏ sai tài khoản.
     */
    bin: '970416',
  },

  /** Số năm hoạt động, theo mô tả trên canvanthinhphat.com ("hơn 4 năm"). */
  yearsInBusiness: 4,

  /**
   * Lưu ý về giá, đúng theo chính sách công bố trên website công ty.
   * Phải nói rõ để khách không hiểu nhầm khi nhận báo giá (tiêu chí 9).
   */
  priceNote: 'Giá trên website chưa bao gồm VAT',

  /**
   * Slogan chính thức, lấy nguyên văn từ trang giới thiệu canvanthinhphat.com.
   * Nhấn vào ĐỘ CHÍNH XÁC — giá trị cốt lõi của ngành đo lường (tiêu chí 1).
   */
  slogan: 'Nói đến cân điện tử là nói đến độ chính xác',

  /**
   * Cơ quan quản lý giám sát hoạt động.
   * Nêu rõ giúp khách yên tâm về tính pháp lý của tem kiểm định (tiêu chí 9).
   */
  regulators: [
    'Chi cục Tiêu chuẩn Đo lường Chất lượng TP. Hồ Chí Minh',
    'Sở Khoa học và Công nghệ các tỉnh',
    'Tổng cục Tiêu chuẩn Đo lường Chất lượng Việt Nam',
  ],
} as const;

/** Hotline chính, dạng hiển thị: "0369.759.187". */
export const PRIMARY_PHONE = BUSINESS.phones[0];

/** Link chat Zalo dựng từ hotline chính. */
export const ZALO_URL = `https://zalo.me/${PRIMARY_PHONE.replace(/\./g, '')}`;

/** Chuyển "0369.759.187" thành "0369759187" để dùng trong href="tel:". */
export function telHref(phone: string): string {
  return `tel:${phone.replace(/\./g, '')}`;
}

/**
 * Sinh ảnh mã QR chuyển khoản theo chuẩn VietQR / Napas 247.
 *
 * Khách quét mã bằng app ngân hàng là điền sẵn số tài khoản, tên người nhận và
 * (nếu truyền) cả số tiền + nội dung — giảm hẳn sai sót khi gõ tay 14 chữ số
 * (tiêu chí 8: giảm ma sát trong luồng tác vụ).
 *
 * Dùng API sinh ảnh động thay vì file ảnh tĩnh: đổi số tài khoản ở BUSINESS.bank
 * là QR tự đổi theo, tránh trường hợp ảnh QR cũ vẫn trỏ về tài khoản đã bỏ.
 */
export function buildVietQrUrl(options?: { amount?: number; message?: string }) {
  const { bin, accountNumber, accountHolder } = BUSINESS.bank;
  const params = new URLSearchParams();
  params.set('accountName', accountHolder);
  if (options?.amount) params.set('amount', String(options.amount));
  if (options?.message) params.set('addInfo', options.message);

  // "compact2" hiển thị kèm logo ngân hàng và thông tin tài khoản dưới mã QR
  return `https://img.vietqr.io/image/${bin}-${accountNumber}-compact2.png?${params.toString()}`;
}

/** Số tài khoản chia nhóm cho dễ đọc và dễ đối chiếu: 1903 6255 5380 18 */
export function formatAccountNumber(acc: string): string {
  return acc.replace(/(\d{4})(?=\d)/g, '$1 ').trim();
}

/**
 * Structured data theo Schema.org.
 * Giúp Google hiển thị đúng địa chỉ, giờ mở cửa và số điện thoại ngay trên kết
 * quả tìm kiếm — tăng độ tin cậy và tỷ lệ nhấp (tiêu chí 9).
 */
export function buildLocalBusinessJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Store',
    name: BUSINESS.name,
    legalName: BUSINESS.legalName,
    url: SITE_URL,
    /* Logo dạng PNG (không dùng SVG): Google chỉ đọc được ảnh raster cho
     * biểu tượng và logo doanh nghiệp. Đường dẫn tuyệt đối vì dữ liệu có
     * cấu trúc được đọc ngoài ngữ cảnh trang. */
    logo: `${SITE_URL}/icon.png`,
    image: `${SITE_URL}/icon.png`,
    telephone: BUSINESS.phones.map((p) => p.replace(/\./g, '')),
    email: BUSINESS.email,
    address: {
      '@type': 'PostalAddress',
      streetAddress: BUSINESS.address.street,
      addressLocality: BUSINESS.address.ward,
      addressRegion: BUSINESS.address.city,
      addressCountry: 'VN',
    },
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
        opens: '08:00',
        closes: '17:30',
      },
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Saturday'],
        opens: '08:00',
        closes: '12:00',
      },
    ],
    sameAs: [BUSINESS.social.facebook],
    priceRange: 'VND',
    // Mã số thuế giúp Google xác thực đây là doanh nghiệp có đăng ký
    taxID: BUSINESS.taxCode,
    vatID: BUSINESS.taxCode,
  };
}

/**
 * Tên website (schema.org/WebSite) — chỉ đặt ở trang chủ.
 *
 * Không có khai báo này, Google tự lấy tên miền làm tên trang: kết quả tìm
 * kiếm hiện "cangiare.com" thay vì "Cân Vạn Thịnh Phát". Tên công ty ở dòng
 * đầu kết quả vừa dễ nhận ra, vừa nói với Google trang này LÀ thương hiệu đó.
 * `alternateName` để Google vẫn hiểu khi khách gõ tắt hay gõ không dấu.
 */
export function buildWebSiteJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: BUSINESS.name,
    alternateName: ['Vạn Thịnh Phát', 'Can Van Thinh Phat', 'VTP', 'cangiare.com'],
    url: `${SITE_URL}/`,
  };
}

/**
 * Chuyển nội dung HTML (mô tả sản phẩm, bài viết) thành chữ thuần cho thẻ SEO.
 *
 * Thẻ HTML phải thay bằng DẤU CÁCH chứ không xoá thẳng: "<p>OCS HY</p><p>Cung
 * Cấp</p>" xoá thẳng thành "OCS HYCung Cấp" — Google đọc thành chữ dính liền.
 * Mô tả chép từ WordPress còn đầy "&nbsp;", "&amp;" nên phải giải mã luôn.
 */
export function htmlToText(html?: string | null): string {
  if (!html) return '';
  return html
    .replace(/<(script|style)[^>]*>[\s\S]*?<\/\1>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;/gi, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/&quot;/gi, '"')
    .replace(/&#0*39;|&apos;/gi, "'")
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number(n)))
    .replace(/&#x([0-9a-f]+);/gi, (_, h) => String.fromCodePoint(parseInt(h, 16)))
    .replace(/\s+/g, ' ')
    .trim();
}

/**
 * Chuỗi JSON để đặt vào <script type="application/ld+json">.
 *
 * Đổi "<" thành \u003c (JSON vẫn đọc ra đúng ký tự đó): mô tả có chữ
 * "&lt;/script&gt;" sau khi htmlToText giải mã sẽ thành "</script>" thật và
 * đóng thẻ script giữa chừng — vỡ trang, hoặc chèn được mã lạ vào trang.
 */
export function jsonLdString(data: unknown): string {
  return JSON.stringify(data).replace(/</g, '\\u003c');
}

/** Cắt chữ ở ranh giới từ, không cắt đôi một chữ tiếng Việt. */
export function truncateText(text: string, max: number): string {
  if (text.length <= max) return text;
  const cut = text.slice(0, max - 1);
  const lastSpace = cut.lastIndexOf(' ');
  return `${(lastSpace > max * 0.6 ? cut.slice(0, lastSpace) : cut).replace(/[\s,.;:–-]+$/, '')}…`;
}

/** Đường dẫn ảnh tuyệt đối — dữ liệu có cấu trúc được đọc ngoài ngữ cảnh trang. */
export function absoluteUrl(url: string): string {
  return url.startsWith('/') ? `${SITE_URL}${url}` : url;
}

/** Mã sản phẩm, đúng như dòng "Mã SP: CAN-0168" hiển thị trên trang chi tiết. */
export function productSku(id: number | string): string {
  return `CAN-${String(id).padStart(4, '0')}`;
}

/**
 * Đọc giá trong database ("1.400.000", "1.400.000 VNĐ", "Liên hệ") ra số.
 *
 * Trả về null khi là giá liên hệ. Có hai con số ("1.400.000 – 2.000.000") thì
 * trả về khoảng giá. Chỉ nhận số từ 1.000đ trở lên để không nhầm "5 Tấn" hay
 * "Model 30" thành giá.
 */
export function parsePriceVnd(price?: string | null): { low: number; high: number } | null {
  if (!price) return null;
  const numbers = (price.match(/\d{1,3}(?:[.,]\d{3})+|\d{4,}/g) || [])
    .map((n) => Number(n.replace(/[.,]/g, '')))
    .filter((n) => n >= 1000);
  if (numbers.length === 0) return null;
  return { low: Math.min(...numbers), high: Math.max(...numbers) };
}

/**
 * Mô tả (meta description) riêng cho từng sản phẩm.
 *
 * Trước đây lấy 120 ký tự đầu của phần mô tả — mà mô tả chép từ WordPress mở
 * đầu bằng cùng một đoạn "Cân Điện Tử Chính Hãng Technology OEM… Cung Cấp
 * COCQ…" ở hầu hết sản phẩm, nên Google thấy hàng trăm trang cùng một mô tả.
 * Nay ghép từ tên + thông số + giá: mỗi trang một mô tả, có đúng tên sản phẩm
 * khách gõ (Google in đậm chỗ trùng), và có giá ngay trên kết quả tìm kiếm.
 */
export function buildProductMetaDescription(product: {
  name: string;
  description?: string | null;
  capacity?: string | null;
  accuracy?: string | null;
  manufacturer?: string | null;
  origin?: string | null;
  price?: string | null;
}): string {
  const specs = [
    product.capacity && `mức cân ${htmlToText(product.capacity)}`,
    product.accuracy && `độ chia ${htmlToText(product.accuracy)}`,
    product.manufacturer && `hãng ${htmlToText(product.manufacturer)}`,
    product.origin && `xuất xứ ${htmlToText(product.origin)}`,
  ].filter(Boolean);

  const price = parsePriceVnd(product.price);
  const priceText = price
    ? `Giá ${price.low === price.high ? '' : 'từ '}${price.low.toLocaleString('vi-VN')}đ.`
    : 'Liên hệ báo giá.';

  const lead = specs.length
    ? `${product.name}: ${specs.join(', ')}.`
    : `${product.name}. ${truncateText(htmlToText(product.description), 80)}`;

  return truncateText(
    `${lead} ${priceText} Chính hãng, bảo hành 12 tháng, kiểm định, giao tận nơi TP.HCM.`,
    160
  );
}

/**
 * Dữ liệu có cấu trúc cho một sản phẩm (schema.org/Product).
 *
 * Giúp Google hiển thị sản phẩm kèm ảnh, giá và tình trạng hàng ngay trên
 * trang kết quả tìm kiếm, thay vì chỉ một dòng link chữ.
 *
 * Giá: chỉ khai khi sản phẩm CÓ giá thật trong database. Sản phẩm "Liên hệ báo
 * giá" thì bỏ hẳn `offers` — trước đây khai price "0" cho mọi sản phẩm, Google
 * có thể hiện "0 ₫"/"Miễn phí" ngay dưới tên sản phẩm, vừa sai vừa làm khách
 * mất lòng tin. Giá khai đúng con số hiển thị trên trang (chưa gồm VAT, ghi rõ
 * bằng valueAddedTaxIncluded) vì Google đối chiếu hai chỗ với nhau.
 *
 * Cố ý KHÔNG khai chính sách đổi trả / phí giao hàng: đổi trả chỉ áp dụng khi
 * lỗi kỹ thuật, miễn phí giao chỉ với đơn từ 3 triệu ở vài tỉnh — khai dạng
 * schema thì Google hiện gọn thành "Đổi trả miễn phí 15 ngày", "Giao hàng miễn
 * phí", rộng hơn chính sách thật.
 */
export function buildProductJsonLd(product: {
  id: number | string;
  name: string;
  description?: string | null;
  image?: string | null;
  images?: string[] | null;
  brand?: string | null;
  capacity?: string | null;
  categoryName?: string | null;
  price?: string | null;
}) {
  const url = `${SITE_URL}/product/${product.id}`;
  const images = Array.from(
    new Set([product.image, ...(product.images || [])].filter((u): u is string => !!u?.trim()))
  ).map((u) => absoluteUrl(u.trim()));
  const description = truncateText(htmlToText(product.description), 500);
  const price = parsePriceVnd(product.price);
  const seller = { '@type': 'Organization', name: BUSINESS.name, url: SITE_URL };

  return {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.name,
    url,
    sku: productSku(product.id),
    ...(images.length ? { image: images } : {}),
    ...(description ? { description } : {}),
    ...(product.brand ? { brand: { '@type': 'Brand', name: product.brand } } : {}),
    ...(product.categoryName ? { category: product.categoryName } : {}),
    ...(product.capacity
      ? {
          additionalProperty: [
            {
              '@type': 'PropertyValue',
              name: 'Mức cân tối đa',
              value: product.capacity,
            },
          ],
        }
      : {}),
    ...(price
      ? {
          offers:
            price.low === price.high
              ? {
                  '@type': 'Offer',
                  url,
                  price: price.low,
                  priceCurrency: 'VND',
                  priceSpecification: {
                    '@type': 'UnitPriceSpecification',
                    price: price.low,
                    priceCurrency: 'VND',
                    valueAddedTaxIncluded: false,
                  },
                  availability: 'https://schema.org/InStock',
                  itemCondition: 'https://schema.org/NewCondition',
                  seller,
                }
              : {
                  '@type': 'AggregateOffer',
                  url,
                  lowPrice: price.low,
                  highPrice: price.high,
                  priceCurrency: 'VND',
                  availability: 'https://schema.org/InStock',
                  itemCondition: 'https://schema.org/NewCondition',
                  seller,
                },
        }
      : {}),
  };
}

/**
 * Dữ liệu có cấu trúc cho bài viết (schema.org/BlogPosting).
 *
 * Cho Google biết đây là bài viết của Cân Vạn Thịnh Phát, đăng ngày nào, ảnh
 * đại diện nào — để kết quả tìm kiếm hiện kèm ảnh và ngày đăng.
 */
export function buildArticleJsonLd(article: {
  id: number | string;
  title: string;
  description?: string | null;
  image?: string | null;
  datePublished: Date | string;
  dateModified: Date | string;
}) {
  const url = `${SITE_URL}/news/${article.id}`;
  const org = {
    '@type': 'Organization',
    name: BUSINESS.name,
    url: SITE_URL,
    logo: { '@type': 'ImageObject', url: `${SITE_URL}/icon.png` },
  };
  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: truncateText(article.title, 110),
    url,
    mainEntityOfPage: { '@type': 'WebPage', '@id': url },
    ...(article.image ? { image: [absoluteUrl(article.image)] } : {}),
    ...(article.description ? { description: article.description } : {}),
    datePublished: new Date(article.datePublished).toISOString(),
    dateModified: new Date(article.dateModified).toISOString(),
    inLanguage: 'vi-VN',
    author: org,
    publisher: org,
  };
}

/**
 * Đường dẫn phân cấp (schema.org/BreadcrumbList).
 *
 * Google dùng nó để hiển thị "Trang chủ › Cân bàn › Tên sản phẩm" thay cho
 * đường link dài khó đọc, giúp khách biết mình sẽ vào đâu trước khi bấm.
 */
export function buildBreadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: `${SITE_URL}${item.path}`,
    })),
  };
}
