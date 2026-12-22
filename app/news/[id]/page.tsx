import { prisma } from '@/lib/prisma';
import Link from 'next/link';
import { ArrowLeft, AlertCircle } from 'lucide-react';
import NewsDetailClient from './NewsDetailClient';
import { Metadata } from 'next';
import {
  buildArticleJsonLd,
  jsonLdString,
  buildBreadcrumbJsonLd,
  htmlToText,
  truncateText,
  absoluteUrl,
  BUSINESS,
  SITE_URL,
} from '@/lib/site';

/**
 * Mô tả riêng cho từng bài.
 *
 * Phần lớn bài dùng chung một đoạn tóm tắt "DỊCH VỤ CÔNG NGHỆ HIỆN ĐẠI – DỊCH
 * VỤ CHUYÊN NGHIỆP –…", nên đặt tiêu đề bài (có tên phường/quận khách hay gõ)
 * lên đầu để mỗi trang một mô tả khác nhau. Không có tóm tắt thì lấy đoạn đầu
 * nội dung.
 */
function buildNewsDescription(news: { title: string; excerpt: string | null; content: string }) {
  const body = htmlToText(news.excerpt) || htmlToText(news.content);
  return truncateText(body ? `${news.title}. ${body}` : news.title, 160);
}

export const dynamic = 'force-dynamic';

interface NewsDetailPageProps {
  params: Promise<{
    id: string;
  }>;
}

export async function generateMetadata({ params }: NewsDetailPageProps): Promise<Metadata> {
  const { id } = await params;
  try {
    const news = await prisma.news.findUnique({
      where: { id: parseInt(id) }
    });
    // Bài nháp cũng hiện "không tồn tại" nên không cho Google lập chỉ mục.
    if (!news || !news.published) {
      return { title: 'Không tìm thấy bài viết', robots: { index: false, follow: true } };
    }
    const description = buildNewsDescription(news);
    const images = news.image ? [{ url: absoluteUrl(news.image), alt: news.title }] : undefined;
    return {
      /* Chỉ tiêu đề bài — template ở layout gốc tự thêm "| Cân Vạn Thịnh
       * Phát". Bản cũ thêm cả "- Tin tức Vạn Thịnh Phát" nên tên công ty lặp
       * hai lần và Google cắt mất đuôi tiêu đề. */
      title: news.title,
      description,
      // Bắt buộc tự khai: không khai thì Next lấy canonical của layout cha.
      alternates: { canonical: `/news/${news.id}` },
      openGraph: {
        type: 'article',
        locale: 'vi_VN',
        siteName: BUSINESS.name,
        title: news.title,
        description,
        url: `${SITE_URL}/news/${news.id}`,
        publishedTime: news.createdAt.toISOString(),
        modifiedTime: news.updatedAt.toISOString(),
        ...(images ? { images } : {}),
      },
      twitter: {
        card: 'summary_large_image',
        title: news.title,
        description,
        ...(images ? { images: images.map((i) => i.url) } : {}),
      },
    };
  } catch {
    return { title: 'Tin tức chi tiết - Vạn Thịnh Phát' };
  }
}

export default async function NewsDetailPage({ params }: NewsDetailPageProps) {
  const { id } = await params;
  const newsId = parseInt(id);

  if (isNaN(newsId)) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center px-4">
        <div className="text-center max-w-md w-full bg-white p-10 rounded-2xl shadow-xl border border-slate-100 animate-scale-in">
          <div className="inline-flex p-4 bg-red-50 text-red-500 rounded-full mb-6">
            <AlertCircle className="w-12 h-12" />
          </div>
          <h1 className="text-2xl font-extrabold text-slate-900 mb-2">Bài viết không tồn tại</h1>
          <p className="text-slate-500 mb-6 text-sm">ID bài viết không hợp lệ.</p>
          <Link
            href="/news"
            className="inline-flex items-center gap-2 px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl transition-colors shadow-lg shadow-blue-500/20"
          >
            <ArrowLeft className="w-4 h-4" />
            Về danh sách tin tức
          </Link>
        </div>
      </div>
    );
  }

  // Tải trực tiếp dữ liệu từ database trên server
  const news = await prisma.news.findUnique({
    where: { id: newsId }
  });

  if (!news || !news.published) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center px-4">
        <div className="text-center max-w-md w-full bg-white p-10 rounded-2xl shadow-xl border border-slate-100 animate-scale-in">
          <div className="inline-flex p-4 bg-red-50 text-red-500 rounded-full mb-6">
            <AlertCircle className="w-12 h-12" />
          </div>
          <h1 className="text-2xl font-extrabold text-slate-900 mb-2">Bài viết không tồn tại</h1>
          <p className="text-slate-500 mb-6 text-sm">Bài viết bạn đang tìm kiếm có thể đã bị xóa hoặc chưa được xuất bản.</p>
          <Link
            href="/news"
            className="inline-flex items-center gap-2 px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl transition-colors shadow-lg shadow-blue-500/20"
          >
            <ArrowLeft className="w-4 h-4" />
            Về danh sách tin tức
          </Link>
        </div>
      </div>
    );
  }

  // Tải các bài viết liên quan (bài viết mới nhất được xuất bản khác)
  const relatedNewsRaw = await prisma.news.findMany({
    where: {
      published: true,
      id: { not: news.id }
    },
    orderBy: { createdAt: 'desc' },
    take: 4
  });

  // Serialize dữ liệu để truyền qua Client component boundary an toàn
  const newsSerialized = {
    ...news,
    createdAt: news.createdAt.toISOString(),
    updatedAt: news.updatedAt.toISOString(),
  };

  const relatedNewsSerialized = relatedNewsRaw.map(item => ({
    ...item,
    createdAt: item.createdAt.toISOString(),
    updatedAt: item.updatedAt.toISOString(),
  }));

  // Dữ liệu có cấu trúc: bài viết + đường dẫn "Trang chủ › Tin tức › Tên bài".
  const articleJsonLd = buildArticleJsonLd({
    id: news.id,
    title: news.title,
    description: buildNewsDescription(news),
    image: news.image,
    datePublished: news.createdAt,
    dateModified: news.updatedAt,
  });
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: 'Trang chủ', path: '/' },
    { name: 'Tin tức', path: '/news' },
    { name: news.title, path: `/news/${news.id}` },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLdString(articleJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLdString(breadcrumbJsonLd) }}
      />
      <NewsDetailClient
        news={newsSerialized}
        relatedNews={relatedNewsSerialized}
      />
    </>
  );
}
