import Link from 'next/link';
import { formatDistanceToNow } from 'date-fns';

export default function PostCard({ title, url, author, points, num_comments, time, score, id }) {
  const timeAgo = formatDistanceToNow(new Date(time * 1000), { addSuffix: true });
  const domain = url ? new URL(url).hostname : 'news.ycombinator.com';
  const thumbnail = `https://www.google.com/s2/favicons?sz=64&domain_url=${domain}`;

  return (
    <div className="bg-white rounded-lg shadow hover:shadow-lg hover:-translate-y-1 transition-transform p-4">
      <div className="flex items-start space-x-4">
        <img
          src={thumbnail}
          alt="Thumbnail"
          className="w-16 h-16 rounded-lg object-cover flex-shrink-0"
          onError={(e) => { e.target.src = 'https://news.ycombinator.com/y18.gif'; }}
        />
        <div className="flex-1 min-w-0">
          <h2 className="text-lg font-bold text-gray-900 mb-2 truncate">
            <Link href={`/item/${id}`} className="hover:text-orange-600">
              {title}
            </Link>
          </h2>
          <p className="text-sm text-gray-500 mb-2">{domain}</p>
          <div className="text-sm text-gray-600 mb-2">
            by <span className="font-medium">{author}</span> {timeAgo}
          </div>
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4 text-sm text-gray-500">
              <span>{points} points</span>
              <span>{num_comments} comments</span>
            </div>
            <span className="inline-block bg-orange-500 text-white text-xs font-semibold px-2 py-1 rounded-full">
              {score.toFixed(1)}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
