import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, HeartHandshake, MapPin, MessageCircle, Shield, Sparkles } from 'lucide-react';
import { ALL_PRODUCTS, CONTACT_INFO, CORE_VALUES, REVIEW_SUMMARY, YOUTUBE_TBN } from '../data';
import { applySeo } from '../lib/seo';
import { ABOUT_META } from '../lib/pageMeta';
import { BINH_DINH_COVER } from '../data/binhDinh';
import { smallImage } from '../lib/article';
import { rich } from '../components/ArticleBody';

// The new ward and province names, with the old ones beside them for returning customers. The map
// searches by the new address alone.
const WORKSHOP_MAP = '285 Bùi Đức Sơn, Phường Hoài Nhơn Tây, Gia Lai';
const WORKSHOP =
  '285 Bùi Đức Sơn, Phường Hoài Nhơn Tây, tỉnh Gia Lai (trước đây là Phường Hoài Hảo, Thị xã Hoài Nhơn, Bình Định)';

const PLACES = [
  {
    title: 'Cơ sở chế biến và đóng gói, Bình Định',
    address: WORKSHOP,
    map: WORKSHOP_MAP,
    note: 'Thảo dược được chọn lọc, phối chế theo công thức gia đình và đóng gói tại đây trước khi gửi đi khắp cả nước. Nhang, nụ trầm và nụ quế được làm tại Long An.'
  },
  {
    title: 'Showroom giao dịch, TP.HCM',
    address: CONTACT_INFO.address,
    map: CONTACT_INFO.address,
    note: 'Khách khu vực TP.HCM có thể ghé xem sản phẩm trực tiếp và được tư vấn tận nơi.'
  }
];

const TIMELINE = [
  { year: '1983', text: 'Bác tôi lập võ đường Hồng Khanh. Gia đình tự bào chế rượu xoa bóp, nhang, nụ trầm và quế.' },
  { year: '2020', text: 'Làm thêm thảo mộc xông nhà, xông tắm, ngâm chân, đồ phong thủy và thờ cúng.' },
  { year: '2022', text: 'Đưa sản phẩm gia đình lên TikTok Shop và Shopee dưới tên AYOYA.' },
  {
    year: 'Hiện tại',
    text: `${ALL_PRODUCTS.length} sản phẩm, ${REVIEW_SUMMARY.tiktokSold} sản phẩm đã bán riêng trên TikTok Shop.`
  }
];

const STEPS = [
  { image: '/photos/xuong-phoi-800.webp', label: 'Phơi thảo mộc', alt: 'Sân phơi thảo mộc trên các nong tre' },
  { image: '/photos/xuong-chon-800.webp', label: 'Chọn lọc', alt: 'Chọn lọc thảo mộc khô trên nong' },
  { image: '/photos/xuong-dong-goi-800.webp', label: 'Đóng gói', alt: 'Cân và đóng gói thảo mộc vào túi giấy' }
];

const STATS = [
  { value: REVIEW_SUMMARY.tiktokSold, label: 'sản phẩm đã bán trên TikTok Shop' },
  { value: `${REVIEW_SUMMARY.shopRating}/5`, label: 'điểm đánh giá gian hàng' },
  {
    value: (REVIEW_SUMMARY.tiktokReviews + REVIEW_SUMMARY.shopeeReviews).toLocaleString('vi-VN'),
    label: 'lượt đánh giá trên TikTok Shop và Shopee'
  },
  { value: '40+ năm', label: 'giữ bài thuốc gia đình từ lò võ' }
];

const VIDEO = 'v1776477706/7737362006875_lxnlau';
const VALUE_ICONS = { Shield, Sparkles, HeartHandshake };

const mapEmbedSrc = (address: string) => `https://www.google.com/maps?q=${encodeURIComponent(address)}&output=embed`;

const H2 = 'text-2xl font-bold leading-tight md:text-3xl';

export default function AboutPage() {
  useEffect(() => {
    applySeo(ABOUT_META);
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="px-5 pt-32 pb-20 lg:pt-28">
      <div className="mx-auto max-w-5xl">
        <p className="mb-5 text-sm text-ayoya-brown/70">
          <Link to="/" className="underline underline-offset-4">Trang chủ</Link> / Chuyện nhà võ
        </p>

        <div className="mx-auto max-w-3xl text-center">
          <p className="eyebrow justify-center">Võ đường Hồng Khanh, từ năm 1983</p>
          <h1 className="text-[clamp(1.9rem,3.6vw,2.75rem)] font-bold leading-tight">Từ lò võ Bình Định đến AYOYA hôm nay</h1>
          <p className="mt-4 leading-relaxed">
            Hơn 40 năm trước, một lò võ cổ truyền ở Bình Định bắt đầu tự tay bào chế rượu xoa bóp và trầm hương cho người trong
            lò. Hôm nay, người con của lò võ ấy, Tuấn Kiệt, tiếp tục công việc đó dưới cái tên AYOYA.
          </p>
        </div>

        <img src="/photos/san-tap-900.webp" srcSet="/photos/san-tap-900.webp 900w, /photos/san-tap-1672.webp 1672w" sizes="(min-width: 1064px) 1024px, 100vw" alt="Sân tập võ" className="mt-8 aspect-[16/9] w-full rounded-2xl object-cover" />

        <section className="mt-12 grid items-start gap-8 md:grid-cols-[.8fr_1.2fr]">
          <img
            loading="lazy"
            src="/products/nguyen-tuan-kiet-founder.jpg"
            alt="Nguyễn Tuấn Kiệt, người sáng lập AYOYA Shop"
            className="aspect-[4/5] w-full rounded-2xl object-cover"
          />
          <div className="space-y-4 leading-relaxed">
            <h2 className={H2}>Người viết những dòng này cho bạn</h2>
            <p>
              Tôi là Tuấn Kiệt. Gia đình tôi gắn bó với võ đường Hồng Khanh tại Bình Định từ năm 1983. Ngày đó, sau mỗi buổi
              luyện tập cường độ cao, người trong lò dùng chính bài thuốc xoa bóp gia truyền để xoa những vùng cơ khớp mỏi. Cùng
              với đó là nhang, nụ trầm hương và quế do gia đình tự tay chế biến để dùng trong nhà và biếu người quen.
            </p>
            <p>
              Năm 2020, gia đình mở rộng thêm các dòng thảo mộc xông nhà, xông tắm, ngâm chân, cùng vật phẩm phong thủy và thờ
              cúng, vẫn theo đúng tinh thần ban đầu: nguyên liệu thật, chế biến thủ công.
            </p>
            <p>
              Năm 2022, tôi quyết định đưa những gì gia đình gìn giữ suốt gần 40 năm lên TikTok Shop và Shopee, dưới thương hiệu
              AYOYA. Từ đó đến nay, tôi vẫn trực tiếp chọn từng vị thảo dược, đóng gói từng đơn và trả lời từng tin nhắn của
              khách, không qua trung gian, không thuê đội chăm sóc khách hàng bên ngoài. Với tôi, đó là cách giữ đúng chất lượng
              và giữ đúng lời hứa.
            </p>
            <p>
              Ngoài việc ở shop, tôi còn làm video cổ học tinh hoa và truyện audio trên kênh{' '}
              <a href={YOUTUBE_TBN} target="_blank" rel="noopener noreferrer" className="font-bold text-ayoya-green underline underline-offset-4">
                YouTube Tri Bất Ngôn
              </a>.
            </p>
          </div>
        </section>

        <section className="mt-14 grid items-center gap-8 md:grid-cols-2">
          <div className="space-y-4 leading-relaxed">
            <p className="eyebrow">Báu vật đất võ</p>
            <h2 className={H2}>Tại sao lại là dầu xoa bóp võ thuật cổ truyền Bình Định?</h2>
            <p>
              Câu chuyện bắt đầu từ những lò võ truyền thống ở Bình Định. Sau những giờ tập nặng, người trong lò dùng bài thuốc
              xoa bóp gia truyền để chăm sóc cơ thể.
            </p>
            <p>
              Chúng tôi giữ bài thuốc ấy, đi cùng sự tận tâm: trực tiếp chọn từng vị thảo dược phơi khô dưới nắng, đến khâu đóng
              gói tỉ mỉ như một món quà từ đất mẹ.
            </p>
            <Link to="/san-pham/dau-vo" className="inline-flex min-h-11 items-center gap-2 font-bold text-ayoya-green underline underline-offset-4">
              Xem dầu xoa bóp <ArrowRight size={16} />
            </Link>
          </div>
          <img
            loading="lazy"
            src="/photos/truyen-day-800.webp"
            srcSet="/photos/truyen-day-640.webp 640w, /photos/truyen-day-800.webp 800w, /photos/truyen-day-1448.webp 1448w"
            sizes="(min-width: 768px) 500px, 100vw"
            alt="Thầy chỉnh thế roi cho học trò trong sân võ"
            className="aspect-[4/3] w-full rounded-2xl object-cover"
          />
        </section>

        <section className="mt-14 grid items-center gap-6 rounded-2xl bg-ayoya-sand p-5 md:grid-cols-2 md:p-8">
          <img
            loading="lazy"
            src={smallImage(BINH_DINH_COVER.src)}
            alt={BINH_DINH_COVER.alt}
            width={BINH_DINH_COVER.width}
            height={BINH_DINH_COVER.height}
            className="aspect-[16/10] w-full rounded-2xl object-cover"
          />
          <div>
            <p className="eyebrow">Miền đất quê nhà</p>
            <h2 className={H2}>Đất Võ Bình Định</h2>
            <p className="mt-2 text-sm font-semibold">Lịch sử, văn hóa, cảnh sắc và con người</p>
            <p className="mt-3 leading-relaxed">Nơi tôi ghi lại những câu chuyện về miền đất võ, quê hương của tôi.</p>
            <Link to="/dat-vo-binh-dinh" className="btn mt-4">Khám phá miền đất Bình Định</Link>
            <p className="mt-3 text-xs text-ayoya-brown/70">{rich(BINH_DINH_COVER.caption ?? '')}</p>
          </div>
        </section>

        <section className="mt-14">
          <h2 className={`${H2} text-center`}>Dòng thời gian</h2>
          <dl className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {TIMELINE.map(item => (
              <div key={item.year} className="rounded-2xl border border-ayoya-sand bg-ayoya-white p-5">
                <dt className="font-serif text-2xl font-bold text-ayoya-green">{item.year}</dt>
                <dd className="mt-2 text-sm leading-relaxed">{item.text}</dd>
              </div>
            ))}
          </dl>
          <img loading="lazy" src="/photos/binh-khi-700.webp" alt="Giá binh khí trong võ đường" className="mt-6 aspect-[16/9] w-full rounded-2xl object-cover" />
        </section>

        <section className="mt-14">
          <h2 className={`${H2} text-center`}>Từ sân phơi đến gói thảo mộc</h2>
          <p className="mx-auto mt-3 max-w-2xl text-center leading-relaxed">
            Nhiều nơi chỉ nói "nguồn gốc thiên nhiên" chung chung. AYOYA kể cụ thể từng bước.
          </p>
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {STEPS.map(step => (
              <figure key={step.label}>
                <img loading="lazy" src={step.image} alt={step.alt} className="aspect-[4/3] w-full rounded-2xl object-cover" />
                <figcaption className="mt-2 text-center text-sm">{step.label}</figcaption>
              </figure>
            ))}
          </div>
          <video
            className="mx-auto mt-8 aspect-video w-full max-w-3xl rounded-2xl bg-black object-cover"
            controls
            playsInline
            preload="none"
            poster={`https://res.cloudinary.com/dfb8mvzhc/video/upload/so_2,q_auto,w_720,c_limit/${VIDEO}.jpg`}
          >
            <source src={`https://res.cloudinary.com/dfb8mvzhc/video/upload/q_auto:eco,w_720,c_limit/${VIDEO}.mp4`} />
            Trình duyệt của bạn không hỗ trợ xem video.
          </video>
        </section>

        <section className="mt-14 grid gap-4 md:grid-cols-3">
          {CORE_VALUES.map(value => {
            const Icon = VALUE_ICONS[value.icon as keyof typeof VALUE_ICONS];
            return (
              <div key={value.title} className="rounded-2xl border border-ayoya-sand bg-ayoya-white p-6 text-center">
                <Icon size={30} strokeWidth={1.5} className="mx-auto text-ayoya-green" />
                <h3 className="mt-3 font-bold tracking-widest">{value.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ayoya-brown/75">{value.description}</p>
              </div>
            );
          })}
        </section>

        <section className="mt-14">
          <h2 className={`${H2} text-center`}>Con số biết nói</h2>
          <div className="mt-6 grid grid-cols-2 gap-4 text-center lg:grid-cols-4">
            {STATS.map(stat => (
              <div key={stat.label} className="rounded-2xl border border-ayoya-sand bg-ayoya-white px-3 py-5">
                <p className="font-serif text-2xl font-bold text-ayoya-green md:text-3xl">{stat.value}</p>
                <p className="mt-2 text-xs text-ayoya-brown/75">{stat.label}</p>
              </div>
            ))}
          </div>
          <p className="mt-3 text-center text-xs text-ayoya-brown/70">Số liệu gian hàng trên sàn, ghi nhận ngày {REVIEW_SUMMARY.checkedAt}.</p>
        </section>

        <section className="mt-14">
          <h2 className={`${H2} text-center`}>Chúng tôi ở đâu</h2>
          <div className="mt-6 grid gap-5 md:grid-cols-2">
            {PLACES.map(place => (
              <div key={place.address} className="overflow-hidden rounded-2xl border border-ayoya-sand bg-ayoya-white">
                <iframe
                  title={`Bản đồ ${place.title}`}
                  src={mapEmbedSrc(place.map)}
                  className="aspect-[16/10] w-full"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
                <div className="p-5">
                  <h3 className="flex items-start gap-2 font-bold">
                    <MapPin size={17} className="mt-1 flex-shrink-0 text-ayoya-green" />
                    {place.title}
                  </h3>
                  <p className="mt-1 text-sm text-ayoya-brown/75">{place.address}</p>
                  <p className="mt-2 text-sm leading-relaxed">{place.note}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <div className="mt-12 flex flex-wrap justify-center gap-3">
          <Link to="/san-pham" className="btn">Khám phá sản phẩm</Link>
          <a href={CONTACT_INFO.zaloHref} target="_blank" rel="noopener noreferrer" className="btn btn-ghost gap-2">
            <MessageCircle size={16} /> Nhắn Zalo cho Kiệt
          </a>
        </div>
      </div>
    </div>
  );
}
