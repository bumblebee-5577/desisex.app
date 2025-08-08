
import Link from 'next/link';
import Image from 'next/image';
import { getCategories } from '@/lib/data';
import { Button } from '@/components/ui/button';
import { ChevronRight } from 'lucide-react';

const popularSearches = [
  "Passionate Sensual Sex", "Real Massage Happy Ending", "Best Porn",
  "Full Porn Movies", "Diva Flawless", "Hollywood Movie Sex Scenes",
  "Naughty America Step Mom", "American", "Two Girls One Boy", "Tamil Aunty"
];

const CategoryDropdown = async () => {
  const allCategories = await getCategories();
  const categories = allCategories.slice(0, 12); // Get top 12 for the grid

  return (
    <div className="w-full bg-black text-white">
        <div className="container max-w-screen-2xl mx-auto p-6">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
            {/* Column 1: Orientation */}
            <div className="md:col-span-2">
              <h3 className="font-bold text-lg mb-4">Orientation</h3>
              <div className="flex flex-col items-start gap-2">
                <Button variant="secondary" className="w-full justify-start bg-stone-800 hover:bg-stone-700">All</Button>
                <Button variant="secondary" className="w-full justify-start bg-stone-800 hover:bg-stone-700">Gay</Button>
                <Button variant="secondary" className="w-full justify-start bg-stone-800 hover:bg-stone-700">Transgender</Button>
              </div>
            </div>

            {/* Column 2: Most Popular */}
            <div className="md:col-span-7 md:border-l md:border-r border-stone-800 md:px-8">
              <Link href="/categories" className="flex items-center font-bold text-lg mb-4 hover:text-accent">
                Most Popular <ChevronRight className="w-5 h-5 ml-1" />
              </Link>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
                {categories.map(category => (
                  <Link href={`/categories/${category.slug}`} key={category.id} className="group">
                    <div className="relative aspect-video w-full overflow-hidden rounded">
                      <Image
                        src={category.thumbnailUrl}
                        alt={category.name}
                        width={150}
                        height={84}
                        className="w-full h-full object-cover"
                        data-ai-hint={category.dataAiHint}
                      />
                    </div>
                    <div className="mt-1.5 text-center">
                      <p className="text-sm font-medium group-hover:text-accent">{category.name}</p>
                      <p className="text-xs text-stone-400">{category.videoCount?.toLocaleString()} Videos</p>
                    </div>
                  </Link>
                ))}
              </div>
            </div>

            {/* Column 3: Popular Searches */}
            <div className="md:col-span-3">
              <h3 className="font-bold text-lg mb-4">Popular Searches</h3>
              <div className="flex flex-wrap gap-2">
                {popularSearches.map(search => (
                  <Button key={search} variant="secondary" className="bg-stone-800 hover:bg-stone-700 rounded-md h-auto py-1.5 px-3 text-sm">
                    {search}
                  </Button>
                ))}
              </div>
            </div>
          </div>
      </div>
    </div>
  );
}

export default CategoryDropdown;
