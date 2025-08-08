
'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  NavigationMenuItem,
  NavigationMenuTrigger,
  NavigationMenuContent,
} from '@/components/ui/navigation-menu';
import CategoryDropdown from './category-dropdown';
import { cn } from '@/lib/utils';
import { useLanguage } from '@/context/language-context';

const CategoryNavItem = () => {
  const pathname = usePathname();
  const isActive = pathname.startsWith('/categories');
  const { t } = useLanguage();

  return (
    <NavigationMenuItem value="categories">
        <NavigationMenuTrigger 
            className={cn(
            "group p-0 m-0 h-auto bg-transparent transition-colors rounded-md text-sm font-medium text-foreground/70 hover:text-foreground",
            "focus:bg-transparent focus:text-foreground data-[active]:bg-transparent data-[state=open]:bg-transparent data-[state=open]:text-foreground",
             { 'bg-secondary text-foreground': isActive }
            )}
        >
          <Link href="/categories" passHref legacyBehavior>
            <span className="py-2 px-3">{t('main_nav_categories')}</span>
          </Link>
        </NavigationMenuTrigger>
      <NavigationMenuContent>
        <CategoryDropdown />
      </NavigationMenuContent>
    </NavigationMenuItem>
  );
};

export default CategoryNavItem;
