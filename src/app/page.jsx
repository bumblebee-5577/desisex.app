
import HomePage from '@/components/home-page';
import { getVideos } from '@/lib/data';
import { Suspense } from 'react';
import { Skeleton } from '@/components/ui/skeleton';

export const metadata = {
  title: 'DesiSex.app | Featured Adult Videos & Free Porn',
  description: 'Your top destination for the latest and greatest adult videos. Browse a huge library of free porn movies updated daily. Watch now on DesiSex.app.',
};

async function HomeContent({ currentPage }) {
    const allVideos = await getVideos();
    const VIDEOS_PER_PAGE = 24;
    const totalPages = Math.ceil(allVideos.length / VIDEOS_PER_PAGE);

    const startIndex = (currentPage - 1) * VIDEOS_PER_PAGE;
    const endIndex = startIndex + VIDEOS_PER_PAGE;
    const currentVideos = allVideos.slice(startIndex, endIndex);
    
    return <HomePage videos={currentVideos} currentPage={currentPage} totalPages={totalPages} />;
}

function HomePageWrapper({searchParams}) {
    const currentPage = Number(searchParams?.page) || 1;
    return <HomeContent currentPage={currentPage} />
}

export default function Home({ searchParams }) {
  return (
    <Suspense fallback={<HomePageSkeleton />}>
        <HomePageWrapper searchParams={searchParams} />
    </Suspense>
  );
}

function HomePageSkeleton() {
    return (
        <div className="container max-w-screen-2xl mx-auto px-4 py-8">
            <section className="mb-12">
                <Skeleton className="h-8 w-48 mb-6" />
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-x-4 gap-y-8">
                    {[...Array(24)].map((_, i) => (
                        <div key={i} className="space-y-2">
                            <Skeleton className="aspect-video w-full" />
                            <Skeleton className="h-4 w-2/3" />
                            <Skeleton className="h-3 w-1/2" />
                        </div>
                    ))}
                </div>
            </section>
        </div>
    );
}
