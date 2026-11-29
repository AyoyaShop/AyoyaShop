import { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ARTICLES } from '../data/articles';
import { applySeo } from '../lib/seo';
import { articleMeta } from '../lib/pageMeta';
import { articleDate } from '../lib/article';
import { Photo, renderBlocks, rich } from '../components/ArticleBody';
import NotFound from './NotFound';

export default function ArticlePage() {
  const { slug } = useParams();
  const article = ARTICLES.find(a => a.slug === slug);

  useEffect(() => {
    if (!article) return;
    applySeo(articleMeta(article));
    window.scrollTo(0, 0);
  }, [article]);

  if (!article) return <NotFound />;

  return (
    <article className="px-5 pt-32 pb-20 lg:pt-28">
      <div className="mx-auto max-w-3xl leading-relaxed">
        <p className="mb-5 text-sm text-ayoya-brown/70">
          <Link to="/" className="underline underline-offset-4">Trang chủ</Link> /{' '}
          <Link to="/bai-viet" className="underline underline-offset-4">Cẩm Nang</Link>
        </p>
        <h1 className="text-[clamp(1.75rem,3.6vw,2.5rem)] leading-tight font-bold">{article.title}</h1>
        <p className="mt-2 text-sm text-ayoya-brown/70">Đăng ngày {articleDate(article.published)}</p>
        {article.lead && <p className="mt-4 text-lg">{rich(article.lead)}</p>}
        <Photo image={article.hero} eager />
        {renderBlocks(article.blocks)}
        <div className="mt-10 border-t border-ayoya-sand pt-4 text-sm text-ayoya-brown/70">
          {article.notes.map(note => (
            <p key={note} className="mb-2">{note}</p>
          ))}
        </div>
      </div>
    </article>
  );
}
