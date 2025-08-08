
import photosAndGifsData from '@/data/photosAndGifs.json';
import pornstarData from '@/data/pornstars.json';

export async function getVideos() {
  try {
    const response = await fetch('https://api.panelauthy.xyz/api/v1/admin/excel/data/688de6d71ad74ed8b9b3de00', { cache: 'no-store' });
    if (!response.ok) {
      throw new Error(`API call failed with status: ${response.status}`);
    }
    const apiData = await response.json();
    
    if (!apiData?.data?.rows) {
        console.error("Video data is missing or in an unexpected format:", apiData);
        return [];
    }

    const videos = apiData.data.rows.map(video => {
      const viewsString = String(video.views || '0').replace(/,/g, '');
      const views = parseInt(viewsString, 10);

      return {
        id: video.id,
        meta_title: video.meta_title,
        meta_description: video.meta_description,
        title: video.title || 'Untitled Video',
        slug: video.slug,
        description: video.description,
        thumbnailUrl: video.thumbnailUrl,
        dataAiHint: video.dataAiHint,
        videoSources: [
          { quality: '1080p', url: video.videoSources },
          { quality: '720p', url: video.videoSources },
          { quality: '360p', url: video.videoSources },
        ],
        duration: video.duration || '00:00',
        rating: parseFloat(video.rating) || 0,
        views: !isNaN(views) ? views : 0,
        creator: video.creator || 'Unknown Creator',
        creatorAvatarUrl: `https://i.pravatar.cc/150?u=${video.creator || 'default'}`,
        tags: video.tags ? String(video.tags).split(' | ') : [],
        isFeatured: video.isFeatured === 'true',
        isTrending: video.isTrending === 'true',
        videoUrl: video.videoSources 
      }
    });

    return videos;
  } catch (error) {
    console.error('Failed to fetch videos:', error);
    return []; // Return an empty array on error to prevent crashes
  }
}

export async function getCategories() {
  try {
    const response = await fetch('https://api.panelauthy.xyz/api/v1/admin/excel/data/68945e551ad74ed8b9b4d1f5', { cache: 'no-store' });
     if (!response.ok) {
      throw new Error(`API call failed with status: ${response.status}`);
    }
    const apiData = await response.json();

    if (!apiData?.data?.rows) {
        console.error("Category data is missing or in an unexpected format:", apiData);
        return [];
    }
    
    return apiData.data.rows.map(category => ({
        id: category.id,
        name: category.Name,
        slug: category.slug,
        description: category.LongDescription,
        thumbnailUrl: category.thumbnailUrl,
        dataAiHint: category.dataAiHint,
        videoCount: Math.floor(Math.random() * 100000) + 10000, // Placeholder
        meta_title: category.Meta__UNDERSCORE__Title,
        meta_description: category.Meta__UNDERSCORE__Description,
        meta_keywords: category.Meta__UNDERSCORE__Keywords,
    }));
  } catch (error) {
    console.error('Failed to fetch categories:', error);
    return [];
  }
}

export async function getVideoBySlug(slug) {
  const videos = await getVideos();
  return videos.find((video) => video.slug === slug);
}

export function getPhotosAndGifs() {
    return photosAndGifsData;
}

export function getPhotoOrGifById(id) {
    return photosAndGifsData.find((item) => item.id === id);
}

export function getPornstars() {
    // Combine trending and popular pornstars into one list
    const allPornstars = [...pornstarData.trendingPornstars, ...pornstarData.popularPornstars];
    // Remove duplicates
    const uniquePornstars = allPornstars.filter((pornstar, index, self) =>
        index === self.findIndex((p) => (
            p.id === pornstar.id
        ))
    );
    return uniquePornstars;
}
