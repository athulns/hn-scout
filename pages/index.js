import { useEffect } from 'react';
import { useRouter } from 'next/router';

export default function Index() {
  const router = useRouter();

  useEffect(() => {
    router.push('/1');
  }, [router]);

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center">
      <div className="text-center">
        <div className="text-4xl mb-4">🔄</div>
        <h1 className="text-2xl font-semibold text-gray-900 mb-2">Redirecting to page 1…</h1>
        <p className="text-gray-600">Please wait while we take you to the first page of results.</p>
      </div>
    </div>
  );
}
