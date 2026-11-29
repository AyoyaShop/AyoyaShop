import { Link } from 'react-router-dom';
import { TOPICS, type Story } from '../data/binhDinh';
import { articleDate, smallImage } from '../lib/article';

// `wide` puts the photo beside the text from tablet width up, for the featured story.
export default function StoryCard({ story, heading: Heading, wide }: { key?: string; story: Story; heading: 'h2' | 'h3'; wide?: boolean }) {
  return (
    <Link to={`/dat-vo-binh-dinh/${story.slug}`} className={`card block overflow-hidden ${wide ? 'md:grid md:grid-cols-2' : ''}`}>
      <img
        src={smallImage(story.hero.src)}
        alt={story.hero.alt}
        width={720}
        height={Math.round((720 * story.hero.height) / story.hero.width)}
        loading="lazy"
        className={`aspect-video h-auto w-full object-cover ${wide ? 'md:h-full' : ''}`}
      />
      <div className={wide ? 'p-4 md:self-center md:p-6' : 'p-4'}>
        <p className="text-xs font-bold uppercase tracking-widest text-ayoya-green">
          {TOPICS.find(topic => topic.id === story.topic)?.title}
        </p>
        <Heading className="mt-1 text-lg leading-snug font-bold">{story.title}</Heading>
        <p className="mt-2 text-sm text-ayoya-brown/75">{story.excerpt}</p>
        <p className="mt-2 text-xs text-ayoya-brown/70">{articleDate(story.published)}</p>
      </div>
    </Link>
  );
}
