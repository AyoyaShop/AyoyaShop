import { Fragment, ReactNode } from 'react';
import { Link } from 'react-router-dom';
import type { ArticleBlock, ArticlePhoto } from '../data/articles';
import { smallImage } from '../lib/article';

const linkClass = 'font-semibold text-ayoya-green underline underline-offset-4';

export function rich(text: string): ReactNode {
  // Splitting on the link pattern gives: text, label, address, text, label, address, ..., text.
  const parts = text.split(/\[([^\]]+)\]\(([^)\s]+)\)/);
  return parts.map((part, i) => {
    if (i % 3 === 0) return <Fragment key={i}>{part}</Fragment>;
    if (i % 3 === 2) return null;
    const href = parts[i + 1];
    return href.startsWith('/') ? (
      <Link key={i} to={href} className={linkClass}>{part}</Link>
    ) : (
      <a key={i} href={href} target="_blank" rel="noopener noreferrer" className={linkClass}>{part}</a>
    );
  });
}

export function Photo({ image, eager }: { image: ArticlePhoto; eager?: boolean }) {
  const img = (
    <img
      src={image.src}
      srcSet={`${smallImage(image.src)} 720w, ${image.src} 1280w`}
      sizes="(min-width: 768px) 720px, calc(100vw - 40px)"
      alt={image.alt}
      width={image.width}
      height={image.height}
      loading={eager ? 'eager' : 'lazy'}
      fetchPriority={eager ? 'high' : 'auto'}
      decoding="async"
      className={image.caption ? 'h-auto w-full rounded-2xl' : 'my-6 h-auto w-full rounded-2xl'}
    />
  );
  if (!image.caption) return img;
  return (
    <figure className="my-6">
      {img}
      <figcaption className="mt-2 text-xs text-ayoya-brown/70">{rich(image.caption)}</figcaption>
    </figure>
  );
}

// Consecutive list items become one list.
export function renderBlocks(blocks: ArticleBlock[]): ReactNode[] {
  const out: ReactNode[] = [];
  let items: ReactNode[] = [];
  const closeList = () => {
    if (!items.length) return;
    out.push(<ul key={`list-${out.length}`} className="mb-4 list-disc space-y-1.5 pl-5">{items}</ul>);
    items = [];
  };
  blocks.forEach((block, i) => {
    if (block.type === 'li') {
      items.push(<li key={i}>{rich(block.text)}</li>);
      return;
    }
    closeList();
    if (block.type === 'table') {
      const [head, ...rows] = block.rows;
      out.push(
        <div key={i} className="mb-5 overflow-x-auto rounded-xl border border-ayoya-sand bg-ayoya-white">
          <table className="w-full text-left text-[13px] sm:text-sm">
            <thead className="bg-ayoya-sand">
              <tr>{head.map(cell => <th key={cell} scope="col" className="px-1.5 py-2 align-top font-bold sm:px-3">{cell}</th>)}</tr>
            </thead>
            <tbody>
              {rows.map(row => (
                <tr key={row[0]} className="border-t border-ayoya-sand">
                  {row.map((cell, c) => <td key={c} className={`px-1.5 py-2 align-top sm:px-3 ${c === 0 ? 'font-semibold' : ''}`}>{cell}</td>)}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    } else if (block.type === 'img') out.push(<div key={i}><Photo image={block} /></div>);
    else if (block.type === 'h2') out.push(<h2 key={i} className="mt-10 mb-3 text-2xl font-bold">{block.text}</h2>);
    else if (block.type === 'h3') out.push(<h3 key={i} className="mt-6 mb-2 text-lg font-bold">{block.text}</h3>);
    else if (block.type === 'quote')
      out.push(<blockquote key={i} className="mb-4 border-l-4 border-ayoya-amber bg-ayoya-white py-3 pr-3 pl-4 whitespace-pre-line italic">{block.text}</blockquote>);
    else out.push(<p key={i} className="mb-4">{rich(block.text)}</p>);
  });
  closeList();
  return out;
}
