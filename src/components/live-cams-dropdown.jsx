
"use client";

import Link from 'next/link';
import { Camera, Clock, Search } from 'lucide-react';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Button } from '@/components/ui/button';
import CamModelSection from './cam-model-section';
import camData from '@/data/live-cams.json';

const { sections: modelSections, categories: topCamCategories } = camData;

const GuyIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10" />
        <path d="M12 18v-6" />
        <path d="m9 15 3-3 3 3" />
        <path d="M12 6V3" />
        <path d="m10 5 2-2 2 2" />
    </svg>
);


const LiveCamsDropdown = () => {
  return (
    <div className="w-full bg-black text-white h-[60vh]">
        <ScrollArea className="h-full w-full">
            <div className="px-6 py-6 container max-w-screen-2xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
                {/* Column 1: Links and Categories */}
                <div className="col-span-12 md:col-span-3">
                <Link href="/live-cams">
                    <h3 className="font-bold text-xl text-amber-500 mb-4 hover:underline">Live Cams</h3>
                </Link>
                <div className="flex flex-col gap-3">
                    <Link href="/live-cams" className="flex items-center gap-3 hover:text-accent font-semibold">
                    <Camera className="w-6 h-6" />
                    <span>All Live Cams</span>
                    </Link>
                    <Link href="#" className="flex items-center gap-3 hover:text-accent font-semibold">
                    <Clock className="w-6 h-6" />
                    <span>Recent Models</span>
                    </Link>
                    <Link href="#" className="flex items-center gap-3 hover:text-accent font-semibold">
                    <GuyIcon />
                    <span>Guys</span>
                    </Link>
                </div>
                <hr className="border-stone-800 my-6" />
                <div className="flex flex-col gap-3">
                        <h4 className="flex items-center gap-3 font-semibold">
                            <Search className="w-6 h-6" />
                            <span>Top Cam Categories</span>
                        </h4>
                        <div className="flex flex-wrap gap-2">
                            {topCamCategories.map(category => (
                                <Button key={category.name} variant="secondary" className="bg-stone-800 hover:bg-stone-700 rounded-md h-auto py-1.5 px-3 text-sm">
                                    {category.name}
                                </Button>
                            ))}
                        </div>
                </div>
                </div>

                {/* Column 2: Models Grid */}
                <div className="col-span-12 md:col-span-9">
                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
                        {modelSections.slice(0, 5).map(section => (
                            <CamModelSection key={section.title} section={section} />
                        ))}
                    </div>
                </div>
            </div>
            </div>
        </ScrollArea>
    </div>
  );
};

export default LiveCamsDropdown;
