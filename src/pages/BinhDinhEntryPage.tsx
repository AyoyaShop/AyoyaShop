import { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { STORIES, activeTopics, storiesOf, type Story, type Topic } from '../data/binhDinh';
import { applySeo } from '../lib/seo';
import { storyMeta, topicMeta } from '../lib/pageMeta';
import { articleDate } from '../lib/article';
import { Photo, renderBlocks, rich } from '../components/ArticleBody';
import StoryCard from '../components/StoryCard';
import NotFound from './NotFound';

const crumbClass = 'underline underline-offset-4';

function Crumbs() {
  return (
    <p className="mb-5 text-sm text-ayoya-brown/70">
      <Link to="/" className={crumbClass}>Trang chủ</Link> / <Link to="/ve-chung-toi" className={crumbClass}>Chuyện nhà võ</Link> /{' '}
      <Link to="/dat-vo-binh-dinh" className={crumbClass}>Đất Võ Bình Định</Link>
    </p>
  );
}

// A plain way back to the section, easier to see and tap than the line of links above the title.
function BackButton({ className = '' }: { className?: string }) {
  return (
    <div className={className}>
      <Link to="/dat-vo-binh-dinh" className="btn btn-ghost gap-2">
        <ArrowLeft size={18} /> Quay lại Đất Võ Bình Định
      </Link>
    </div>
  );
}

function TopicView({ topic }: { topic: Topic }) {
  useEffect(() => {
    applySeo(topicMeta(topic));
    window.scrollTo(0, 0);
  }, [topic]);

  return (
    <div className="px-5 pt-32 pb-20 lg:pt-28">
      <div className="mx-auto max-w-5xl">
        <Crumbs />
        <BackButton className="mb-6" />
        <h1 className="text-[clamp(1.75rem,3.6vw,2.5rem)] leading-tight font-bold">{topic.title}</h1>
        <p className="mt-2 text-ayoya-brown/75">{topic.description}</p>
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {storiesOf(topic.id).map(story => <StoryCard key={story.slug} story={story} heading="h2" />)}
        </div>
      </div>
    </div>
  );
}

function StoryView({ story }: { story: Story }) {
  useEffect(() => {
    applySeo(storyMeta(story));
    window.scrollTo(0, 0);
  }, [story]);

  return (
    <article className="px-5 pt-32 pb-20 lg:pt-28">
      <div className="mx-auto max-w-3xl leading-relaxed">
        <Crumbs />
        <BackButton className="mb-6" />
        <h1 className="text-[clamp(1.75rem,3.6vw,2.5rem)] leading-tight font-bold">{story.title}</h1>
        <p className="mt-2 text-sm text-ayoya-brown/70">Đăng ngày {articleDate(story.published)}</p>
        {story.lead && <p className="mt-4 text-lg">{rich(story.lead)}</p>}
        <Photo image={story.hero} eager />
        {renderBlocks(story.blocks)}
        <div className="mt-10 border-t border-ayoya-sand pt-4 text-sm text-ayoya-brown/70">
          {story.notes.map(note => (
            <p key={note} className="mb-2">{note}</p>
          ))}
        </div>
        <BackButton className="mt-8 text-center" />
      </div>
    </article>
  );
}

// One address level holds both topic lists and stories; a topic without stories has no page.
export default function BinhDinhEntryPage() {
  const { slug } = useParams();
  const topic = activeTopics().find(t => t.id === slug);
  if (topic) return <TopicView topic={topic} />;
  const story = STORIES.find(s => s.slug === slug);
  return story ? <StoryView story={story} /> : <NotFound />;
}
