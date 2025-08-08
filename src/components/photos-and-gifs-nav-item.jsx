
'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  NavigationMenuItem,
  NavigationMenuTrigger,
  NavigationMenuContent,
} from '@/components/ui/navigation-menu';
import { cn } from '@/lib/utils';
import { useLanguage } from '@/context/language-context';
import PhotosAndGifsDropdown from './photos-and-gifs-dropdown';

const PhotosAndGifsNavItem = () => {
  const pathname = usePathname();
  const isActive = pathname.startsWith('/photos-and-gifs') || pathname.startsWith('/albums') || pathname.startsWith('/gifs');
  const { t } = useLanguage();

  return (
    <NavigationMenuItem value="photos-and-gifs">
            <NavigationMenuTrigger 
                className={cn(
                "group p-0 m-0 h-auto bg-transparent transition-colors rounded-md text-sm font-medium text-foreground/70 hover:text-foreground",
                "focus:bg-transparent focus:text-foreground data-[active]:bg-transparent data-[state=open]:bg-transparent data-[state=open]:text-foreground",
                { 'bg-secondary text-foreground': isActive }
                )}
            >
              <Link href="/photos-and-gifs" passHref legacyBehavior>
                 <span className="py-2 px-3">{t('main_nav_photos_gifs')}</span>
              </Link>
            </NavigationMenuTrigger>
      <NavigationMenuContent>
        <PhotosAndGifsDropdown />
      </NavigationMenuContent>
    </NavigationMenuItem>
  );
};

export default PhotosAndGifsNavItem;
