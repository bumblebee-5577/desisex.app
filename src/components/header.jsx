
"use client";

import Link from "next/link";
import { Menu, Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import Logo from "./logo";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { useLanguage } from "@/context/language-context";
import { useState, useEffect, useCallback } from "react";
import { useRouter, usePathname, useSearchParams } from "next/navigation";
import { Button } from "./ui/button";

// Custom hook for debouncing
function useDebounce(value, delay) {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    return () => {
      clearTimeout(handler);
    };
  }, [value, delay]);

  return debouncedValue;
}

const Header = () => {
  const { t } = useLanguage();
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  
  const [searchQuery, setSearchQuery] = useState(searchParams.get('q') || '');
  const debouncedSearchQuery = useDebounce(searchQuery, 300);

  const handleSearchRedirect = useCallback((query) => {
    if (query.trim() !== '') {
      router.push(`/search?q=${encodeURIComponent(query.trim())}`);
    } else if (pathname === '/search') {
      router.push('/');
    }
  }, [router, pathname]);
  
  useEffect(() => {
    // Only trigger search if the debounced query is different from the one in the URL
    // or if the user clears the search on the search page.
    if (debouncedSearchQuery !== (searchParams.get('q') || '') || (debouncedSearchQuery === '' && pathname === '/search')) {
        handleSearchRedirect(debouncedSearchQuery);
    }
  }, [debouncedSearchQuery, searchParams, handleSearchRedirect, pathname]);

  // Update searchQuery state if the URL changes (e.g., browser back/forward)
  useEffect(() => {
    setSearchQuery(searchParams.get('q') || '');
  }, [searchParams]);

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container max-w-screen-2xl mx-auto flex h-16 items-center">
          <SidebarTrigger className="mr-4 text-foreground/70 hover:text-foreground">
            <Menu className="w-6 h-6" />
          </SidebarTrigger>
          
          <div className="mr-4 flex">
            <Logo />
          </div>

          <div className="flex flex-1 items-center justify-end gap-2">
            <div className="flex-1 max-w-sm">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                <Input 
                  placeholder={t('search_placeholder')} 
                  className="bg-secondary border-none h-10 rounded-full pl-10 placeholder:text-muted-foreground"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
            </div>
            <Button asChild className="bg-primary hover:bg-primary/90 text-primary-foreground font-bold rounded-full">
                <Link href="/fuck-now">Reels</Link>
            </Button>
          </div>
      </div>
    </header>
  );
};

export default Header;
