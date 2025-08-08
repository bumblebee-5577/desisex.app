
import { Suspense } from 'react';
import AlbumsPageClient from './albums-page-client';
import { Skeleton } from '@/components/ui/skeleton';

export default function AlbumsPage() {
  return (
    <Suspense fallback={<AlbumPageSkeleton />}>
      <AlbumsPageClient />
    </Suspense>
  );
}

function AlbumPageSkeleton() {
    return (
        <div className="container max-w-screen-2xl mx-auto px-4 py-8">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
                <div className="md:col-span-3">
                    <Skeleton className="h-48 w-full" />
                </div>
                <div className="md:col-span-9">
                    <Skeleton className="h-8 w-1/3 mb-8" />
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 gap-6">
                        {[...Array(12)].map((_, i) => (
                            <div key={i} className="space-y-2">
                                <Skeleton className="aspect-video w-full" />
                                <Skeleton className="h-4 w-2/3" />
                                <Skeleton className="h-3 w-1/2" />
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
