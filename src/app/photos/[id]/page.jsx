
import { getPhotoOrGifById } from '@/lib/data';
import { notFound } from 'next/navigation';
import PhotoPageClient from './photo-page-client';
import SimilarContent from './similar-content';
import photosAndGifsData from '@/data/photosAndGifs.json';

export async function generateMetadata({ params }) {
  const item = getPhotoOrGifById(params.id);
  if (!item) {
    return {
      title: 'Content Not Found',
    };
  }

  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://desisex.app';
  const canonicalUrl = `${siteUrl}/photos/${item.id}`;

  return {
    title: `${item.title} on DesiSex.app`,
    description: `View the ${item.type} titled "${item.title}" and more on DesiSex.app.`,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title: `${item.title} on DesiSex.app`,
      description: `View the ${item.type} titled "${item.title}".`,
      type: 'website',
      url: canonicalUrl,
      images: [
        {
          url: item.thumbnailUrl,
          width: 200,
          height: 112,
          alt: item.title,
        },
      ],
    },
  };
}

export default function PhotoPage({ params }) {
  const { id } = params;
  const item = getPhotoOrGifById(id);

  if (!item) {
    notFound();
  }

  // Filter for similar content (same type, different id)
  const similarItems = photosAndGifsData.filter(
    (content) => content.type === item.type && content.id !== item.id
  ).slice(0, 12); // Get up to 12 similar items

  return (
    <div className="container max-w-screen-xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-8">
                <PhotoPageClient item={item} />
            </div>
            <div className="lg:col-span-4">
                {/* You can add related content or ads here if you want */}
            </div>
        </div>
        <div className="mt-12">
            <SimilarContent items={similarItems} title={`Similar ${item.type === 'album' ? 'Albums' : 'GIFs'}`} />
        </div>
    </div>
  );
}
