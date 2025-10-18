import Link from 'next/link';

export default function Pagination({ currentPage, totalPages }) {
  const pages = [];
  const startPage = Math.max(1, currentPage - 2);
  const endPage = Math.min(totalPages, currentPage + 2);

  for (let i = startPage; i <= endPage; i++) {
    pages.push(i);
  }

  return (
    <div className="flex justify-center items-center space-x-2 mt-8">
      {currentPage > 1 && (
        <Link
          href={`/${currentPage - 1}`}
          className="px-3 py-2 bg-orange-500 text-white rounded hover:bg-orange-600 transition-colors"
        >
          Previous
        </Link>
      )}

      {pages.map((page) => (
        <Link
          key={page}
          href={`/${page}`}
          className={`px-3 py-2 rounded transition-colors ${
            page === currentPage
              ? 'bg-orange-500 text-white'
              : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
          }`}
        >
          {page}
        </Link>
      ))}

      {currentPage < totalPages && (
        <Link
          href={`/${currentPage + 1}`}
          className="px-3 py-2 bg-orange-500 text-white rounded hover:bg-orange-600 transition-colors"
        >
          Next
        </Link>
      )}
    </div>
  );
}
