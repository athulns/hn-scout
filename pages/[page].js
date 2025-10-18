import { useState } from 'react';
import axios from 'axios';
import Head from 'next/head';
import PostCard from '../components/PostCard';
import Pagination from '../components/Pagination';
import Loader from '../components/Loader';
import ErrorState from '../components/ErrorState';


export default function Page({ posts, currentPage, totalPages, error }) {
  const [loading, setLoading] = useState(false);

  const handleRetry = async () => {
    setLoading(true);
    try {
      // In a real app, you'd refetch data here
      window.location.reload();
    } finally {
      setLoading(false);
    }
  };

  if (error) {
    return <ErrorState message={error} onRetry={handleRetry} />;
  }

  if (loading) {
    return <Loader />;
  }

  return (
    <>
      <Head>
        <title>{`HN Scout - Page ${currentPage}`}</title>
        <meta name="description" content="Discover the best Hacker News stories with quality scoring" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <div className="min-h-screen bg-gray-50">
        <header className="bg-white shadow-sm">
          <div className="max-w-4xl mx-auto px-4 py-6">
            <h1 className="text-3xl font-bold text-gray-900">HN Scout</h1>
            <p className="text-gray-600 mt-1">Discover quality Hacker News stories</p>
          </div>
        </header>

        <main className="max-w-4xl mx-auto px-4 py-8">
          {posts.length === 0 ? (
            <div className="text-center py-16">
              <div className="text-6xl mb-4">📭</div>
              <h2 className="text-2xl font-semibold text-gray-900 mb-2">No stories found</h2>
              <p className="text-gray-600">Try a different page or check back later.</p>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {posts.map((post) => (
                  <PostCard
                    key={post.objectID}
                    title={post.title}
                    url={post.url}
                    author={post.author}
                    points={post.points}
                    num_comments={post.num_comments}
                    time={post.created_at_i}
                    score={post.qualityScore}
                    id={post.objectID}
                  />
                ))}
              </div>
              <Pagination currentPage={currentPage} totalPages={totalPages} />
            </>
          )}
        </main>
      </div>
    </>
  );
}

export async function getServerSideProps({ params }) {
  const page = parseInt(params.page) || 1;

  if (page < 1) {
    return {
      redirect: {
        destination: '/1',
        permanent: false,
      },
    };
  }

  try {
    const response = await axios.get(`https://hn.algolia.com/api/v1/search?tags=story&page=${page - 1}&hitsPerPage=20`);
    const posts = response.data.hits.map(post => {
      const hours = (Date.now() / 1000 - post.created_at_i) / 3600;
      const score = (post.points || 0) * 0.6 + (post.num_comments || 0) * 0.3 - hours * 0.1;
      return { ...post, qualityScore: Math.max(0, score) };
    }).sort((a, b) => b.qualityScore - a.qualityScore);
    const totalPages = Math.ceil(response.data.nbHits / 20);

    if (page > totalPages) {
      return {
        redirect: {
          destination: `/${totalPages}`,
          permanent: false,
        },
      };
    }

    return {
      props: {
        posts,
        currentPage: page,
        totalPages,
        error: null,
      },
    };
  } catch (error) {
    console.error('Error fetching data:', error);
    return {
      props: {
        posts: [],
        currentPage: page,
        totalPages: 0,
        error: 'Failed to load stories. Please try again.',
      },
    };
  }
}
