
'use client';

import AppSidebar from '@/components/app-sidebar';
import Header from '@/components/header';
import PageTransition from '@/components/page-transition';
import { useSidebar } from '@/components/ui/sidebar';
import { cn } from '@/lib/utils';
import { usePathname } from 'next/navigation';
import { Suspense } from 'react';
import { Skeleton } from './ui/skeleton';

function HeaderSkeleton() {
    return (
        <div className="container max-w-screen-2xl mx-auto flex h-16 items-center">
            <Skeleton className="h-8 w-8 mr-4" />
            <Skeleton className="h-8 w-32 mr-auto" />
            <Skeleton className="h-10 w-64" />
        </div>
    )
}

export default function AppBodyContent({ children }) {
    const { openMobile } = useSidebar();
    const pathname = usePathname();
    const isFuckNowPage = pathname === '/fuck-now';

    if (isFuckNowPage) {
        return (
             <div className="flex-grow flex flex-col h-screen bg-black">
                {children}
            </div>
        )
    }

    return (
        <div className="flex flex-grow min-h-screen">
            <AppSidebar />
            <div className="flex flex-col w-full">
                <Suspense fallback={<HeaderSkeleton />}>
                   <Header />
                </Suspense>
                <div className={cn("transition-all duration-300", { "bg-background/80 backdrop-blur-sm": openMobile })}>
                    <main id="main-content" className="flex-grow transition-all duration-300">
                        <PageTransition>
                            {children}
                        </PageTransition>
                    </main>
                </div>
            </div>
        </div>
    );
}
