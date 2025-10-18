import axios from 'axios';
import Head from 'next/head';
import Link from 'next/link';
import { formatDistanceToNow } from 'date-fns';
import Loader from '../../components/Loader';
import ErrorState from '../../components/ErrorState';

export default function ItemPage({ item, comments, error }) {
  if (error) {
    return <ErrorState message={error} />;
  }

  if (!item) {
    return <Loader />;
  }

  const timeAgo = formatDistanceToNow(new Date(item.created_at_i * 1000), { addSuffix: true });
  const domain = item.url ? new URL(item.url).hostname : null;

  return (
    <>
      <Head>
        <title>{item.title} - HN Scout</title>
        <meta name="description" content={`Hacker News story: ${item.title}`} />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <div className="min-h-screen bg-gray-50">
        <header className="bg-white shadow-sm">
          <div className="max-w-4xl mx-auto px-4 py-6">
            <Link href="/1" className="text-orange-600 hover:underline">
              ← Back to HN Scout
            </Link>
          </div>
        </header>

        <main className="max-w-4xl mx-auto px-4 py-8">
          <article className="bg-white p-6 rounded-lg shadow-md mb-8">
            <h1 className="text-2xl font-bold text-gray-900 mb-4">{item.title}</h1>

            <div className="flex items-center space-x-4 text-sm text-gray-600 mb-4">
              <span>by <span className="font-medium">{item.author}</span></span>
              <span>{timeAgo}</span>
              <span>{item.points} points</span>
              <span>{item.num_comments} comments</span>
            </div>

            {domain && (
              <div className="mb-4">
                <span className="text-orange-600 font-medium">{domain}</span>
              </div>
            )}

            {item.url && (
              <div className="mb-4">
                <a
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-600 hover:underline"
                >
                  Read full article →
                </a>
              </div>
            )}

            <div>
              <a
                href={`https://news.ycombinator.com/item?id=${item.objectID}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-orange-600 hover:underline"
              >
                View on Hacker News →
              </a>
            </div>
          </article>

          <section>
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Latest Comments</h2>
            {comments.length === 0 ? (
              <p className="text-gray-600">No comments yet.</p>
            ) : (
              <div className="space-y-4">
                {comments.slice(0, 5).map((comment) => (
                  <div key={comment.objectID} className="bg-white p-4 rounded-lg shadow-sm">
                    <div className="flex items-center space-x-2 text-sm text-gray-600 mb-2">
                      <span className="font-medium">{comment.author}</span>
                      <span>{formatDistanceToNow(new Date(comment.created_at_i * 1000), { addSuffix: true })}</span>
                    </div>
                    <div
                      className="text-gray-800 prose prose-sm max-w-none"
                      dangerouslySetInnerHTML={{ __html: comment.comment_text }}
                    />
                  </div>
                ))}
              </div>
            )}
          </section>
        </main>
      </div>
    </>
  );
}

export async function getServerSideProps({ params }) {
  const { id } = params;

  try {
    // Fetch the story
    const storyResponse = await axios.get(`https://hn.algolia.com/api/v1/items/${id}`);
    const item = storyResponse.data;

    // Fetch comments (latest 5)
    const commentsResponse = await axios.get(
      `https://hn.algolia.com/api/v1/search?tags=comment,story_${id}&hitsPerPage=5`
    );
    const comments = commentsResponse.data.hits;

    return {
      props: {
        item,
        comments,
        error: null,
      },
    };
  } catch (error) {
    console.error('Error fetching item:', error);
    return {
      props: {
        item: null,
        comments: [],
        error: 'Failed to load the story. Please try again.',
      },
    };
  }
}
