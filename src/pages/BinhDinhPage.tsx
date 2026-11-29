import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Landmark, MapPin, ScrollText, Swords } from 'lucide-react';
import { BINH_DINH_COVER, STORIES, TOPICS, activeTopics, type TopicId } from '../data/binhDinh';
import { applySeo } from '../lib/seo';
import { BINH_DINH_META } from '../lib/pageMeta';
import { smallImage } from '../lib/article';
import { rich } from '../components/ArticleBody';
import StoryCard from '../components/StoryCard';

const ICONS: Record<TopicId, typeof Swords> = {
  'dat-vo': Swords,
  'lich-su': ScrollText,
  'di-san-van-hoa': Landmark,
  'danh-thang-am-thuc': MapPin
};

const H2 = 'text-2xl font-bold leading-tight md:text-3xl';

export default function BinhDinhPage() {
  useEffect(() => {
    applySeo(BINH_DINH_META);
    window.scrollTo(0, 0);
  }, []);

  const [featured, ...others] = STORIES;
  const topics = activeTopics();

  return (
    <div className="px-5 pt-32 pb-20 lg:pt-28">
      <div className="mx-auto max-w-5xl">
        <p className="mb-5 text-sm text-ayoya-brown/70">
          <Link to="/" className="underline underline-offset-4">Trang chủ</Link> /{' '}
          <Link to="/ve-chung-toi" className="underline underline-offset-4">Chuyện nhà võ</Link> / Đất Võ Bình Định
        </p>

        <figure>
          <img
            src={BINH_DINH_COVER.src}
            srcSet={`${smallImage(BINH_DINH_COVER.src)} 720w, ${BINH_DINH_COVER.src} 1280w`}
            sizes="(min-width: 1064px) 1024px, calc(100vw - 40px)"
            alt={BINH_DINH_COVER.alt}
            width={BINH_DINH_COVER.width}
            height={BINH_DINH_COVER.height}
            fetchPriority="high"
            className="aspect-[16/9] h-auto w-full rounded-2xl object-cover"
          />
          <figcaption className="mt-2 text-xs text-ayoya-brown/70">{rich(BINH_DINH_COVER.caption ?? '')}</figcaption>
        </figure>

        <div className="mt-8 text-center">
          <h1 className="text-[clamp(2rem,4vw,3rem)] font-bold leading-tight">Đất Võ Bình Định</h1>
          <p className="mt-2 text-ayoya-brown/75">Lịch sử, văn hóa, cảnh sắc và con người</p>
        </div>

        <section className="mx-auto mt-10 max-w-3xl leading-relaxed">
          <h2 className={H2}>Một vùng đất, nhiều câu chuyện</h2>
          <p className="mt-3">
            Bình Định là vùng đất tôi sinh ra và lớn lên. Đây là nơi tôi ghi lại những câu chuyện về lịch sử, võ cổ truyền, di sản,
            danh thắng, ẩm thực và con người xứ Nẫu.
          </p>
          <p className="mt-3 text-sm text-ayoya-brown/70">
            Từ ngày 1/7/2025, tỉnh Bình Định và tỉnh Gia Lai được sắp xếp thành tỉnh Gia Lai mới. Ở đây, Bình Định là tên một vùng
            đất lịch sử, văn hóa.
          </p>
        </section>

        <section className="mt-12">
          <h2 className={H2}>Khám phá theo chủ đề</h2>
          <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {TOPICS.filter(topic => topics.includes(topic)).map(topic => {
              const Icon = ICONS[topic.id];
              return (
                <Link key={topic.id} to={`/dat-vo-binh-dinh/${topic.id}`} className="card p-5">
                  <Icon size={26} strokeWidth={1.5} className="text-ayoya-green" />
                  <h3 className="mt-3 text-lg font-bold">{topic.title}</h3>
                  <p className="mt-1 text-sm text-ayoya-brown/75">{topic.short}</p>
                </Link>
              );
            })}
          </div>
        </section>

        {featured && (
          <section className="mt-12">
            <h2 className={`${H2} mb-5`}>Bài viết nổi bật</h2>
            <StoryCard story={featured} heading="h3" wide />
          </section>
        )}

        {others.length > 0 && (
          <section className="mt-12">
            <h2 className={`${H2} mb-5`}>Khám phá Đất Võ Bình Định</h2>
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {others.map(story => <StoryCard key={story.slug} story={story} heading="h3" />)}
            </div>
          </section>
        )}

        <section className="mt-14 rounded-2xl bg-ayoya-sand p-6 md:p-8">
          <h2 className="text-2xl font-bold leading-tight">Từ truyền thống đất võ đến câu chuyện gia đình</h2>
          <p className="mt-3 leading-relaxed">
            Từ ký ức về võ đường gia đình, một bài thuốc xoa bóp được gìn giữ qua thời gian đã thành nguồn cảm hứng cho Dầu Xoa Bóp
            Võ Thuật Cổ Truyền Bình Định của AYOYA.
          </p>
          <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2 font-bold text-ayoya-green">
            <Link to="/ve-chung-toi" className="inline-flex min-h-11 items-center gap-2 underline underline-offset-4">
              Đọc câu chuyện nhà võ <ArrowRight size={16} />
            </Link>
            <Link to="/san-pham/dau-vo" className="inline-flex min-h-11 items-center gap-2 underline underline-offset-4">
              Tìm hiểu dầu xoa bóp <ArrowRight size={16} />
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
