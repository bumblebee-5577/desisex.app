
'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { ChevronDown, Plus } from 'lucide-react';
import PornstarCard from '@/components/pornstar-card';
import pornstarData from '@/data/pornstars.json';
import { Pagination } from '@/components/ui/pagination';
import TrendingPornstars from '@/components/trending-pornstars';

const ITEMS_PER_PAGE = 14;

const FilterDropdown = ({ title, options }) => (
  <DropdownMenu>
    <DropdownMenuTrigger asChild>
      <Button variant="ghost" className="text-white hover:bg-stone-800 hover:text-white">
        {title}
        <ChevronDown className="w-4 h-4 ml-1" />
      </Button>
    </DropdownMenuTrigger>
    <DropdownMenuContent className="bg-stone-900 border-stone-800 text-white">
      {options.map((option) => (
        <DropdownMenuItem key={option} className="hover:!bg-stone-700 focus:!bg-stone-700">
          {option}
        </DropdownMenuItem>
      ))}
    </DropdownMenuContent>
  </DropdownMenu>
);

export default function PornstarsPageClient() {
  const { trendingPornstars, popularPornstars } = pornstarData;
  const [currentPage, setCurrentPage] = useState(1);

  const totalPages = Math.ceil(popularPornstars.length / ITEMS_PER_PAGE);
  const paginatedPornstars = popularPornstars.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );

  const handlePageChange = (page) => {
    setCurrentPage(page);
  };

  return (
    <div className="container max-w-screen-2xl mx-auto py-8 text-white">
      
      {/* <TrendingPornstars pornstars={trendingPornstars} /> */}

      {/* Most Popular Section */}
      <section>
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-4 gap-4">
          <h2 className="text-xl md:text-2xl font-bold">This Month's Most Popular Pornstars And Models</h2>
          <div className="flex items-center gap-1 flex-wrap">
            <FilterDropdown title="Most Popular" options={["Most Popular", "Trending", "Latest"]} />
            <FilterDropdown title="Pornstars and Models" options={["Pornstars", "Models", "Amateurs"]} />
            <FilterDropdown title="Monthly" options={["All Time", "Yearly", "Monthly", "Weekly"]} />
            <Button variant="ghost" className="text-white hover:bg-stone-800 hover:text-white">
              <Plus className="w-4 h-4 mr-1" />
              More Filters
            </Button>
          </div>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-7 gap-x-4 gap-y-8">
          {paginatedPornstars.map((pornstar) => (
            <PornstarCard key={pornstar.id} pornstar={pornstar} />
          ))}
        </div>

        {totalPages > 1 && (
          <div className="mt-12">
            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              onPageChange={handlePageChange}
            />
          </div>
        )}
      </section>
    </div>
  );
}
