
'use client';

import Link from 'next/link';
import { ChevronRight, FileImage, Gift, Upload, Dot } from 'lucide-react';
import { Button } from '@/components/ui/button';
import photosAndGifsData from '@/data/photosAndGifs.json';
import popularTags from '@/data/popular-tags.json';
import PhotosAndGifsContentCard from './photos-and-gifs-content-card';

const discoverLinks = [
    { title: 'Porn GIFs', icon: FileImage, href: '/gifs' },
    { title: 'Top Rated GIFs', icon: FileImage, href: '/gifs?sort=top-rated' },
    { title: 'Most Viewed GIFs', icon: FileImage, href: '/gifs?sort=most-viewed' },
    { title: 'All Photo Albums', icon: Dot, href: '/albums', iconColor: 'text-green-500' },
    { title: 'Top Rated Albums', icon: Dot, href: '/albums?sort=top-rated', iconColor: 'text-green-500' },
    { title: 'Most Viewed Albums', icon: Dot, href: '/albums?sort=most-viewed', iconColor: 'text-green-500' },
    { title: 'Upload Photos', icon: Upload, href: '#' },
];

const PhotosAndGifsDropdown = () => {
    const gifs = photosAndGifsData.filter(item => item.type === 'gif').slice(0, 4);
    const albums = photosAndGifsData.filter(item => item.type === 'album').slice(0, 4);

  return (
    <div className="w-full bg-black text-white">
        <div className="container max-w-screen-2xl mx-auto p-6">
            <div className="grid grid-cols-12 gap-8">
                {/* Discover Column */}
                <div className="col-span-2">
                    <h3 className="font-bold text-lg mb-4">Discover Photos & Gifs</h3>
                    <div className="flex flex-col gap-3">
                        {discoverLinks.map(link => (
                            <Link key={link.title} href={link.href} className="flex items-center gap-2 hover:text-accent font-semibold text-sm">
                                <link.icon className={`w-5 h-5 ${link.iconColor || ''}`} />
                                <span>{link.title}</span>
                            </Link>
                        ))}
                    </div>
                </div>

                {/* Content Grid */}
                <div className="col-span-10 grid grid-cols-5 gap-x-6">
                    <div className="col-span-2 flex flex-col gap-4">
                         <Link href={'/gifs'} className="flex items-center font-bold text-lg hover:text-accent">
                            Top Gifs <ChevronRight className="w-5 h-5 ml-1" />
                        </Link>
                        <div className="grid grid-cols-2 gap-4">
                            {gifs.map(item => (
                                <PhotosAndGifsContentCard key={item.id} item={item} type={item.type} />
                            ))}
                        </div>
                    </div>
                    
                    <div className="col-span-2 flex flex-col gap-4">
                        <Link href={'/albums'} className="flex items-center font-bold text-lg hover:text-accent">
                            Top Albums <ChevronRight className="w-5 h-5 ml-1" />
                        </Link>
                        <div className="grid grid-cols-2 gap-4">
                             {albums.map(item => (
                                <PhotosAndGifsContentCard key={item.id} item={item} type={item.type} />
                            ))}
                        </div>
                    </div>

                    {/* Popular Tags Column */}
                    <div className="flex flex-col gap-4">
                         <h3 className="font-bold text-lg">Popular Tags</h3>
                         <div className="flex flex-wrap gap-2">
                            {popularTags.map(tag => (
                                <Button key={tag} variant="secondary" className="bg-stone-800 hover:bg-stone-700 rounded-md h-auto py-1.5 px-3 text-sm">
                                    {tag}
                                </Button>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
  );
};

export default PhotosAndGifsDropdown;
