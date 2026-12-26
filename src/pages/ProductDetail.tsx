import { useEffect, useRef, useState } from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import {
  ChevronLeft,
  ShoppingCart,
  CheckCircle2,
  Play,
  X,
  Volume2,
  VolumeX,
  AlertTriangle,
  Sparkles,
  ZoomIn,
  HelpCircle,
  Star,
  Minus,
  Plus,
  MessageCircle
} from 'lucide-react';
import { CATEGORIES, CONTACT_INFO, getProductById, PRODUCT_GALLERIES, PRODUCT_RATINGS } from '../data';
import { relatedProducts as findRelated } from '../lib/related';
import { useCart } from '../context/CartContext';
import { applySeo } from '../lib/seo';
import { productMeta } from '../lib/pageMeta';
import { toGaItem, trackShopEvent } from '../lib/analytics';
import { variantSlug, variantsOf } from '../lib/variant';
import { calcOriginalPrice } from '../lib/pricing';
import { thumb, photoSrcSet } from '../lib/thumb';
import { combosOf, comboSaving } from '../lib/combo';
import { PRICE_TABLE_UNITS, PRODUCT_FAQ, PRODUCT_SUMMARY } from '../data/productFaq';
import { ARTICLES } from '../data/articles';
import { GIFT_NOTE, ORDER_INSERTS, PACKAGE_EXTRAS } from '../lib/gift';

// Below this, shipping (from 18.000đ) weighs heavily on the order.
const SMALL_ORDER = 40000;

function formatPrice(price: number): string {
  return `${price.toLocaleString('vi-VN')}đ`;
}

export default function ProductDetail() {
  const { id } = useParams<{ id: string }>();
  const product = id ? getProductById(id) : undefined;
  const { addItem, openCart, buyNow } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [selectedLabel, setSelectedLabel] = useState('');
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [photoIndex, setPhotoIndex] = useState(0);
  const [showStickyBar, setShowStickyBar] = useState(false);
  const buyBoxRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!product) return;
    applySeo(productMeta(product));
    // A link from Google may name one size (?loai=combo-3-goi). Read after the first render, so the
    // page still matches its prebuilt HTML.
    const asked = new URLSearchParams(window.location.search).get('loai');
    const opened = variantsOf(product).find(v => variantSlug(v.label) === asked);
    trackShopEvent('view_item', {
      value: opened?.price ?? product.price,
      items: [toGaItem({ productId: product.id, title: product.title, variantLabel: opened?.label ?? '', unitPrice: opened?.price ?? product.price }, 1)]
    });
    window.scrollTo(0, 0);
    // Reset per-product UI state so leftover selections/video/lightbox from a
    // previous product don't carry over when navigating via "Sản phẩm khác".
    setSelectedLabel(opened?.label ?? '');
    setIsPlaying(false);
    setIsMuted(true);
    setLightboxOpen(false);
    setPhotoIndex(0);
    setQuantity(1);
  }, [id]);

  useEffect(() => {
    const el = buyBoxRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(([entry]) => setShowStickyBar(!entry.isIntersecting));
    observer.observe(el);
    // Room at the foot of the page so the bar never covers the last lines.
    document.body.classList.add('has-buybar');
    return () => {
      observer.disconnect();
      document.body.classList.remove('has-buybar');
    };
  }, [id]);

  if (!id || !product) {
    return <Navigate to="/" replace />;
  }

  const variants = variantsOf(product);
  const activeLabel = selectedLabel || variants[0].label;
  const selectedVariant = variants.find(v => v.label === activeLabel) ?? variants[0];

  const buildCartItem = () => ({
    key: `${product.id}::${selectedVariant.label}`,
    productId: product.id,
    title: product.title,
    image: product.image,
    variantLabel: variants.length > 1 ? selectedVariant.label : '',
    unitPrice: selectedVariant.price,
    weightGrams: selectedVariant.weightGrams
  });

  const relatedProducts = findRelated(product.id);
  const category = CATEGORIES.find(c => c.id === product.category);
  const bestCombo = [...combosOf(product.id)].sort((a, b) => b.saving - a.saving)[0];

  const photos = PRODUCT_GALLERIES[product.id] ?? [product.image];
  const photo = photos[photoIndex] ?? photos[0];
  const hasGallery = photos.length > 1;
  const photoAlt = photoIndex === 0 ? product.title : `${product.title} - ảnh ${photoIndex + 1}`;

  return (
    <div className="pt-32 lg:pt-28 pb-24 px-4 min-h-screen">
      <div className="max-w-6xl mx-auto">
        <Link
          to={category ? `/san-pham?cat=${category.id}` : '/san-pham'}
          className="inline-flex items-center gap-1 text-xs font-bold uppercase tracking-widest text-ayoya-brown/75 hover:text-ayoya-brown transition-colors mb-6"
        >
          <ChevronLeft size={16} />
          {category?.label ?? 'Tất cả sản phẩm'}
        </Link>

        <div className="flex flex-col lg:flex-row gap-10 md:gap-16">
          {/* Media */}
          <div className="flex-1 w-full max-w-2xl mx-auto lg:max-w-none">
            <div className="relative group">
              <div className="absolute -inset-2 sm:-inset-4 bg-ayoya-brown/5 rounded-[40px]" />
              <div className="relative overflow-hidden organic-border aspect-square bg-ayoya-brown/10">
                <AnimatePresence mode="wait" initial={false}>
                  {!isPlaying ? (
                    <motion.div key="image" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="w-full h-full">
                      {product.video ? (
                        <>
                          <img
                            src={photo}
                            srcSet={photoSrcSet(photo)}
                            sizes="(min-width: 1024px) 50vw, 100vw"
                            alt={photoAlt}
                            fetchPriority="high"
                            referrerPolicy="no-referrer"
                            className="w-full h-full object-cover"
                          />
                          {hasGallery ? (
                            // A corner button, so the bottle label in the middle stays readable
                            <button
                              onClick={() => setIsPlaying(true)}
                              className="absolute bottom-4 left-4 flex items-center gap-2 h-11 pl-4 pr-5 rounded-full bg-black/55 backdrop-blur-md text-white text-sm font-bold hover:bg-black/70 transition-colors"
                            >
                              <Play size={16} fill="white" />
                              Xem video
                            </button>
                          ) : (
                            <button
                              onClick={() => setIsPlaying(true)}
                              className="absolute inset-0 flex items-center justify-center group/btn"
                              aria-label="Xem video sản phẩm"
                            >
                              <div className="w-20 h-20 rounded-full bg-white/20 backdrop-blur-md border border-white/30 flex items-center justify-center text-white transform group-hover/btn:scale-110 transition-all duration-500">
                                <Play size={32} fill="white" className="ml-1" />
                              </div>
                            </button>
                          )}
                          <button
                            onClick={() => setLightboxOpen(true)}
                            className="absolute top-4 right-4 w-10 h-10 rounded-full bg-black/30 backdrop-blur-md flex items-center justify-center text-white hover:bg-black/50 transition-colors"
                            aria-label="Phóng to ảnh"
                          >
                            <ZoomIn size={18} />
                          </button>
                        </>
                      ) : (
                        <button
                          onClick={() => setLightboxOpen(true)}
                          className="w-full h-full cursor-zoom-in"
                          aria-label="Phóng to ảnh"
                        >
                          <img
                            src={photo}
                            srcSet={photoSrcSet(photo)}
                            sizes="(min-width: 1024px) 50vw, 100vw"
                            alt={photoAlt}
                            fetchPriority="high"
                            referrerPolicy="no-referrer"
                            className="w-full h-full object-cover"
                          />
                        </button>
                      )}
                    </motion.div>
                  ) : (
                    <motion.div key="video" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="w-full h-full relative">
                      <video src={product.video} autoPlay loop muted={isMuted} playsInline className="w-full h-full object-cover" />
                      <div className="absolute inset-x-0 top-0 p-6 flex justify-end bg-gradient-to-b from-black/40 to-transparent">
                        <button
                          onClick={() => setIsPlaying(false)}
                          className="w-8 h-8 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-white hover:bg-white/40 transition-colors"
                        >
                          <X size={16} />
                        </button>
                      </div>
                      <div className="absolute bottom-6 right-6">
                        <button
                          onClick={() => setIsMuted(!isMuted)}
                          className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-white hover:bg-white/40 transition-colors"
                        >
                          {isMuted ? <VolumeX size={18} /> : <Volume2 size={18} />}
                        </button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
            {hasGallery && (
              <div className="relative mt-5 sm:mt-8 flex justify-center gap-3">
                {photos.map((src, index) => (
                  <button
                    key={src}
                    onClick={() => {
                      setPhotoIndex(index);
                      setIsPlaying(false);
                    }}
                    aria-label={`Xem ảnh ${index + 1}`}
                    aria-pressed={!isPlaying && index === photoIndex}
                    className={`flex-1 max-w-24 aspect-square rounded-2xl overflow-hidden border-2 transition-all ${
                      !isPlaying && index === photoIndex
                        ? 'border-ayoya-brown'
                        : 'border-transparent opacity-70 hover:opacity-100'
                    }`}
                  >
                    <img src={thumb(src)} alt="" loading="lazy" fetchPriority="low" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Content */}
          <div className="flex-1 max-w-xl w-full">
            {product.badges.length > 0 && (
              <div className="flex flex-wrap gap-2 mb-6">
                {product.badges.map(badge => (
                  <span
                    key={badge}
                    className="px-3 py-1 bg-ayoya-green/5 text-ayoya-green text-xs font-bold uppercase tracking-widest rounded-full"
                  >
                    {badge}
                  </span>
                ))}
              </div>
            )}

            <h1 className="text-3xl md:text-4xl font-serif text-ayoya-brown mb-2">{product.title}</h1>
            {product.subtitle && <p className="text-ayoya-gold font-serif italic text-lg mb-4">{product.subtitle}</p>}
            {PRODUCT_SUMMARY[product.id] && (
              <p className="mb-4 text-sm text-ayoya-brown leading-relaxed">{PRODUCT_SUMMARY[product.id]}</p>
            )}

            {PRODUCT_RATINGS[product.id] && (
              <div className="flex items-center gap-1.5 mb-6 text-ayoya-brown/70">
                <Star size={16} className="fill-ayoya-amber text-ayoya-amber" />
                <span className="text-sm">
                  <strong className="text-ayoya-brown">{PRODUCT_RATINGS[product.id].stars.toFixed(1)}</strong> ·{' '}
                  <strong className="text-ayoya-brown">{PRODUCT_RATINGS[product.id].reviewCount.toLocaleString('vi-VN')}</strong> lượt đánh giá trên Shopee & TikTok Shop
                </span>
              </div>
            )}

            <div className="mb-6">
              {!product.noDiscount && (
                <span className="block text-sm text-ayoya-brown/75 line-through">{formatPrice(calcOriginalPrice(selectedVariant.price))}</span>
              )}
              <div className="flex items-baseline gap-2">
                <span className="text-3xl font-serif font-bold text-ayoya-brown">{formatPrice(selectedVariant.price)}</span>
                <span className="text-sm text-ayoya-brown/75">/ {selectedVariant.label}</span>
              </div>
            </div>

            {variants.length > 1 && (
              <div className="flex flex-wrap gap-2 mb-6">
                {variants.map(v => (
                  <button
                    key={v.label}
                    onClick={() => setSelectedLabel(v.label)}
                    className={`px-4 py-2 rounded-full text-xs font-medium border transition-all ${
                      activeLabel === v.label
                        ? 'bg-ayoya-green text-white border-ayoya-green'
                        : 'bg-white text-ayoya-brown border-ayoya-brown/15 hover:border-ayoya-brown/40'
                    }`}
                  >
                    {v.label} ·{' '}
                    {!product.noDiscount && (
                      <>
                        <span className={activeLabel === v.label ? 'text-white/85 line-through' : 'text-ayoya-brown/75 line-through'}>
                          {formatPrice(calcOriginalPrice(v.price))}
                        </span>{' '}
                      </>
                    )}
                    {formatPrice(v.price)}
                    {comboSaving(product.id, v.label) > 0 && (
                      <span className={`ml-1 font-bold ${activeLabel === v.label ? 'text-[#f3dfb6]' : 'text-ayoya-green'}`}>
                        · lợi {formatPrice(comboSaving(product.id, v.label))}
                      </span>
                    )}
                  </button>
                ))}
              </div>
            )}

            <div className="space-y-6">
              {selectedVariant.price < SMALL_ORDER && (
                <div className="rounded-2xl bg-ayoya-amber/10 p-4 text-sm text-ayoya-brown">
                  <p>
                    Đơn đến 1kg chỉ chịu một mức phí ship, nên mua một món nhỏ thì tiền ship dễ cao so với tiền hàng.
                    {bestCombo ? ' Lấy combo sẽ lợi hơn.' : ' Mua kèm món khác trong cùng đơn sẽ lợi hơn.'}
                  </p>
                  {bestCombo ? (
                    <button onClick={() => setSelectedLabel(bestCombo.label)} className="mt-1 min-h-11 text-left font-bold text-ayoya-green underline underline-offset-4">
                      Chọn {bestCombo.label}: {formatPrice(bestCombo.price)}, lợi {formatPrice(bestCombo.saving)}
                    </button>
                  ) : (
                    <Link to="/#thao-moc" className="mt-1 inline-flex min-h-11 items-center font-bold underline underline-offset-4">
                      Xem 3 món bán chạy để mua kèm
                    </Link>
                  )}
                </div>
              )}

              {PACKAGE_EXTRAS[product.id] && (
                <p className="text-sm font-semibold text-ayoya-wood">Trong gói có sẵn: {PACKAGE_EXTRAS[product.id]}.</p>
              )}
              {ORDER_INSERTS[product.id] && <p className="text-sm text-ayoya-brown/80">{ORDER_INSERTS[product.id]}</p>}
              {GIFT_NOTE[product.id] && (
                <p className="text-sm font-semibold text-ayoya-wood">{GIFT_NOTE[product.id]}</p>
              )}

              <div ref={buyBoxRef} className="space-y-3">
                <div className="flex items-center gap-3">
                  <span className="text-xs font-bold uppercase tracking-widest text-ayoya-brown/75">Số lượng</span>
                  <div className="flex items-center rounded-full border border-ayoya-brown/20 bg-white">
                    <button
                      onClick={() => setQuantity(q => Math.max(1, q - 1))}
                      className="w-11 h-11 flex items-center justify-center text-ayoya-brown disabled:opacity-30"
                      disabled={quantity <= 1}
                      aria-label="Giảm số lượng"
                    >
                      <Minus size={14} />
                    </button>
                    <span className="w-8 text-center font-bold" aria-live="polite">{quantity}</span>
                    <button
                      onClick={() => setQuantity(q => Math.min(99, q + 1))}
                      className="w-11 h-11 flex items-center justify-center text-ayoya-brown"
                      aria-label="Tăng số lượng"
                    >
                      <Plus size={14} />
                    </button>
                  </div>
                </div>
                <div className="flex flex-col sm:flex-row gap-3">
                  <button
                    onClick={() => buyNow(buildCartItem(), quantity)}
                    className="flex-1 flex items-center justify-center gap-3 px-8 py-4 bg-ayoya-green text-white rounded-full font-bold uppercase tracking-widest hover:bg-ayoya-brown transition-all shadow-lg"
                  >
                    Mua ngay
                  </button>
                  <button
                    onClick={() => {
                      addItem(buildCartItem(), quantity);
                      openCart();
                    }}
                    className="flex-1 flex items-center justify-center gap-3 px-8 py-4 border border-ayoya-brown text-ayoya-brown rounded-full font-bold uppercase tracking-widest text-sm hover:bg-ayoya-brown/5 transition-all"
                  >
                    Thêm vào giỏ hàng
                    <ShoppingCart size={18} />
                  </button>
                </div>
                <p className="text-xs text-ayoya-brown/75 text-center sm:text-left">
                  Đồng kiểm khi nhận · COD hoặc chuyển khoản · Đổi trả 7 ngày theo{' '}
                  <Link to="/chinh-sach/chinh-sach-doi-tra" className="underline underline-offset-2">chính sách</Link>
                </p>
              </div>

              {product.benefits && (
                <div className="p-6 bg-white rounded-2xl modern-zen-shadow border-l-4 border-ayoya-amber">
                  <p className="text-ayoya-brown/80 leading-relaxed italic">"&nbsp;{product.benefits}&nbsp;"</p>
                </div>
              )}

              <p className="text-ayoya-brown/70 leading-relaxed">{product.description}</p>

              <Link
                to="/san-pham"
                className="flex items-center gap-3 p-4 bg-ayoya-amber/5 rounded-2xl border border-ayoya-amber/20 hover:bg-ayoya-amber/10 transition-colors"
              >
                <HelpCircle size={20} className="text-ayoya-amber flex-shrink-0" />
                <span className="text-sm text-ayoya-brown">
                  Chưa chắc sản phẩm này phù hợp? <span className="font-bold underline">Xem tất cả sản phẩm</span> để chọn đúng món bạn cần.
                </span>
              </Link>
            </div>
          </div>
        </div>

        {/* Detail sections */}
        {(product.ingredients || product.usage || product.warnings || product.origin) && (
          <div className="mt-16 md:mt-24 max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6">
            {product.ingredients && (
              <div className="p-6 bg-white rounded-2xl border border-ayoya-brown/10">
                <div className="flex items-center gap-2 mb-3 text-ayoya-brown">
                  <Sparkles size={18} className="text-ayoya-amber" />
                  <h2 className="font-serif text-lg">Thành phần</h2>
                </div>
                <p className="text-sm text-ayoya-brown/70 leading-relaxed">{product.ingredients}</p>
              </div>
            )}
            {product.usage && (
              <div className="p-6 bg-white rounded-2xl border border-ayoya-brown/10">
                <div className="flex items-center gap-2 mb-3 text-ayoya-brown">
                  <CheckCircle2 size={18} className="text-ayoya-green" />
                  <h2 className="font-serif text-lg">Hướng dẫn sử dụng</h2>
                </div>
                <p className="text-sm text-ayoya-brown/70 leading-relaxed">{product.usage}</p>
              </div>
            )}
            {product.warnings && (
              <div className="p-6 bg-white rounded-2xl border border-ayoya-brick/20">
                <div className="flex items-center gap-2 mb-3 text-ayoya-brick">
                  <AlertTriangle size={18} />
                  <h2 className="font-serif text-lg">Lưu ý & Cảnh báo</h2>
                </div>
                <p className="text-sm text-ayoya-brown/70 leading-relaxed">{product.warnings}</p>
              </div>
            )}
            {product.origin && (
              <div className="p-6 bg-white rounded-2xl border border-ayoya-brown/10">
                <div className="flex items-center gap-2 mb-3 text-ayoya-brown">
                  <CheckCircle2 size={18} className="text-ayoya-brown/75" />
                  <h2 className="font-serif text-lg">Xuất xứ & Bảo quản</h2>
                </div>
                <p className="text-sm text-ayoya-brown/70 leading-relaxed">{product.origin}</p>
              </div>
            )}
          </div>
        )}

        {ARTICLES.filter(a => a.productIds.includes(product.id)).map(a => (
          <p key={a.slug} className="mt-8 max-w-4xl mx-auto">
            <Link to={`/bai-viet/${a.slug}`} className="inline-flex min-h-11 items-center font-bold text-ayoya-green underline underline-offset-4">
              Xem hướng dẫn: {a.title}
            </Link>
          </p>
        ))}

        {PRODUCT_SUMMARY[product.id] && (
          <div className="mt-12 max-w-4xl mx-auto">
            <h2 className="mb-4 font-serif text-xl text-ayoya-brown">Bảng giá</h2>
            <table className="w-full rounded-2xl bg-white border border-ayoya-brown/10 text-sm text-ayoya-brown">
              <thead>
                <tr className="text-left">
                  <th className="px-4 py-3">{PRICE_TABLE_UNITS[product.id]?.option ?? 'Gói'}</th>
                  <th className="px-4 py-3 text-right">Giá</th>
                  <th className="px-4 py-3 text-right">{PRICE_TABLE_UNITS[product.id]?.per ?? 'Tính ra mỗi gói'}</th>
                </tr>
              </thead>
              <tbody>
                {variants.map(v => (
                  <tr key={v.label} className="border-t border-ayoya-brown/10">
                    <td className="px-4 py-3">{v.label}</td>
                    <td className="px-4 py-3 text-right">{formatPrice(v.price)}</td>
                    <td className="px-4 py-3 text-right">{formatPrice(v.price / (PRICE_TABLE_UNITS[product.id]?.counts[v.label] ?? Number(v.label.match(/\d+/)?.[0] ?? 1)))}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="mt-2 text-xs text-ayoya-brown/75">Chưa gồm phí giao, phí hiện ở bước đặt hàng theo khu vực.</p>
          </div>
        )}

        {PRODUCT_FAQ[product.id] && (
          <div className="mt-12 max-w-4xl mx-auto">
            <h2 className="mb-4 font-serif text-xl text-ayoya-brown">Khách hay hỏi</h2>
            <div className="space-y-2">
              {PRODUCT_FAQ[product.id].map(item => (
                <details key={item.question} className="rounded-2xl bg-white border border-ayoya-brown/10 px-4">
                  <summary className="min-h-14 flex items-center py-3 font-semibold text-sm text-ayoya-brown cursor-pointer">
                    {item.question}
                  </summary>
                  <p className="pb-4 text-sm text-ayoya-brown/75 leading-relaxed">{item.answer}</p>
                </details>
              ))}
            </div>
          </div>
        )}

        <p className="mt-10 text-center text-xs text-ayoya-brown/70">
          Nội dung mang tính tham khảo theo kinh nghiệm dân gian — không thay thế tư vấn y tế chuyên môn.
        </p>

        {/* Related products */}
        {relatedProducts.length > 0 && (
          <div className="mt-16 md:mt-24">
            <h2 className="text-2xl md:text-3xl font-serif text-ayoya-brown mb-8 text-center">
              Gợi ý <span className="italic">dùng cùng</span>
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
              {relatedProducts.map(p => (
                <Link
                  key={p.id}
                  to={`/san-pham/${p.id}`}
                  className="group block bg-white rounded-3xl border border-ayoya-brown/5 overflow-hidden hover:modern-zen-shadow transition-shadow"
                >
                  <div className="aspect-square overflow-hidden bg-ayoya-brown/5">
                    <img loading="lazy"
                      src={thumb(p.image)}
                      alt={p.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="p-4">
                    <h3 className="text-sm font-serif text-ayoya-brown leading-snug line-clamp-2">{p.title}</h3>
                    {!p.noDiscount && (
                      <p className="text-xs text-ayoya-brown/75 line-through mt-1">{formatPrice(calcOriginalPrice(p.price))}</p>
                    )}
                    <p className="text-sm font-bold text-ayoya-brown">{formatPrice(p.price)}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>

      <AnimatePresence>
        {lightboxOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxOpen(false)}
            className="fixed inset-0 z-[200] bg-black/80 backdrop-blur-sm flex items-center justify-center p-6"
          >
            <button
              onClick={() => setLightboxOpen(false)}
              className="absolute top-6 right-6 w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors"
              aria-label="Đóng"
            >
              <X size={20} />
            </button>
            <motion.img
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.9 }}
              onClick={e => e.stopPropagation()}
              src={photo}
              alt={photoAlt}
              referrerPolicy="no-referrer"
              className="max-w-full max-h-[85vh] rounded-2xl object-contain shadow-2xl"
            />
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {showStickyBar && (
          <motion.div
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            transition={{ type: 'tween', duration: 0.25 }}
            className="md:hidden fixed inset-x-0 bottom-0 z-40 bg-white border-t border-ayoya-brown/10 px-4 py-3 flex items-center gap-3 shadow-[0_-4px_20px_rgba(0,0,0,0.08)]"
          >
            <div className="flex flex-col min-w-0">
              {!product.noDiscount && (
                <span className="text-xs text-ayoya-brown/75 line-through leading-tight">{formatPrice(calcOriginalPrice(selectedVariant.price) * quantity)}</span>
              )}
              <span className="text-lg font-serif font-bold text-ayoya-brown leading-tight">{formatPrice(selectedVariant.price * quantity)}</span>
              <span className="text-xs text-ayoya-brown/75 leading-tight truncate">
                {quantity > 1 ? `${quantity} × ` : '/ '}
                {selectedVariant.label}
              </span>
            </div>
            <a
              href={CONTACT_INFO.zaloHref}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Hỏi qua Zalo"
              className="ml-auto flex-shrink-0 w-12 h-12 rounded-full border border-ayoya-brown/20 flex items-center justify-center text-ayoya-brick"
            >
              <MessageCircle size={20} />
            </a>
            <button
              onClick={() => buyNow(buildCartItem(), quantity)}
              className="flex-shrink-0 min-h-12 px-7 bg-ayoya-green text-white rounded-full font-bold uppercase tracking-widest text-sm hover:bg-ayoya-brown transition-all"
            >
              Mua ngay
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
