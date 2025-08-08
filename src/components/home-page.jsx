
'use client';

import VideoCard from '@/components/video-card';
import { Flame } from 'lucide-react';
import { Pagination } from '@/components/ui/pagination';
import { useLanguage } from '@/context/language-context';
import { useRouter } from 'next/navigation';

export default function HomePage({ videos, currentPage, totalPages }) {
  const { t } = useLanguage();
  const router = useRouter();

  const handlePageChange = (page) => {
    router.push(`/?page=${page}`);
  };

  return (
    <div className="container max-w-screen-2xl mx-auto px-4 py-8">
      <section className="mb-12">
        <div className="flex items-center gap-3 mb-6">
          <Flame className="w-8 h-8 text-primary" />
          <h1 className="text-2xl md:text-3xl font-bold font-headline">{t('all_videos')}</h1>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-x-4 gap-y-8">
          {videos.map((video, index) => (
            <VideoCard key={`${video.id}-${index}`} video={video} />
          ))}
        </div>
      </section>

      {totalPages > 1 && (
        <div className="mt-12">
          <Pagination 
            currentPage={currentPage} 
            totalPages={totalPages} 
            onPageChange={handlePageChange} 
          />
        </div>
      )}
    </div>
  );
}
