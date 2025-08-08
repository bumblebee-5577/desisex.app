
'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  NavigationMenuItem,
  NavigationMenuTrigger,
  NavigationMenuContent,
} from '@/components/ui/navigation-menu';
import LiveCamsDropdown from './live-cams-dropdown';
import { cn } from '@/lib/utils';
import { useLanguage } from '@/context/language-context';

const LiveCamsNavItem = () => {
  const { t } = useLanguage();
  const pathname = usePathname();
  const isActive = pathname.startsWith('/live-cams');

  return (
    <NavigationMenuItem value="live-cams">
            <NavigationMenuTrigger 
                className={cn(
                "group p-0 m-0 h-auto bg-transparent transition-colors rounded-md text-sm font-medium text-foreground/70 hover:text-foreground",
                "focus:bg-transparent focus:text-foreground data-[active]:bg-transparent data-[state=open]:bg-transparent data-[state=open]:text-foreground",
                { 'bg-secondary text-foreground': isActive }
                )}
            >
              <Link href="/live-cams" passHref legacyBehavior>
                <span className="py-2 px-3">{t('main_nav_live_cams')}</span>
              </Link>
            </NavigationMenuTrigger>
      <NavigationMenuContent className="w-screen">
        <LiveCamsDropdown />
      </NavigationMenuContent>
    </NavigationMenuItem>
  );
};

export default LiveCamsNavItem;
