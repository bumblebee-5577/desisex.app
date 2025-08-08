
"use client";

import React, { useState, useRef, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { Badge } from "@/components/ui/badge";
import { CheckCircle, MoreVertical } from "lucide-react";
import { useInView } from 'react-intersection-observer';
import { Skeleton } from "./ui/skeleton";

const VideoCard = ({ video, layout = "vertical" }) => {
  const [isHovered, setIsHovered] = useState(false);
  const videoRef = useRef(null);
  const { ref, inView } = useInView({
    triggerOnce: true,
    rootMargin: '200px 0px',
  });

  const startTimeRef = useRef(-1);

  const handleMouseEnter = () => {
    if (inView && video.videoUrl) {
      setIsHovered(true);
    }
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
  };

  useEffect(() => {
    const videoElement = videoRef.current;
    if (videoElement) {
        if (isHovered) {
            // Set the source only when hovering
            if (videoElement.src !== video.videoUrl) {
              videoElement.src = video.videoUrl;
            }
            const playPromise = videoElement.play();
            if (playPromise !== undefined) {
                playPromise.catch(error => {
                    // Ignore AbortError which is common when quickly hovering in and out
                    if (error.name !== 'AbortError') {
                        console.log("Video autoplay prevented on hover.", error.name);
                    }
                });
            }
        } else {
            videoElement.pause();
            videoElement.currentTime = 0;
            startTimeRef.current = -1; // Reset start time on leave
            // Detach the source to stop download
            if (videoElement.src) {
              videoElement.src = '';
              videoElement.load();
            }
        }
    }
  }, [isHovered, video.videoUrl]);


  useEffect(() => {
    const videoElement = videoRef.current;
    if (!videoElement) return;

    const handlePlay = () => {
      if (startTimeRef.current < 0) {
        startTimeRef.current = videoElement.currentTime;
      }
    };

    const handleTimeUpdate = () => {
        // Loop the video after 15 seconds
        if (startTimeRef.current >= 0 && videoElement.currentTime >= startTimeRef.current + 15) {
            videoElement.currentTime = startTimeRef.current; // Loop back to the start
        }
    };
    
    videoElement.addEventListener('play', handlePlay);
    videoElement.addEventListener('timeupdate', handleTimeUpdate);

    return () => {
        if(videoElement) {
            videoElement.removeEventListener('play', handlePlay);
            videoElement.removeEventListener('timeupdate', handleTimeUpdate);
        }
    }

  }, [isHovered]);


  const formatViews = (viewCount) => {
    if (!viewCount) return '0';
    if (viewCount >= 1000000) {
      return `${(viewCount / 1000000).toFixed(1)}M`;
    }
    if (viewCount >= 1000) {
        return `${Math.round(viewCount/1000)}K`;
    }
    return viewCount.toString();
  };
  
  if (layout === 'horizontal') {
    return (
      <div ref={ref} className="group flex gap-4">
        <Link href={`/watch/${video.slug}`} className="block relative w-40 md:w-48 aspect-video overflow-hidden rounded-lg bg-card flex-shrink-0">
          {inView ? (
            <>
              <Image
                src={video.thumbnailUrl}
                alt={video.title}
                width={320}
                height={180}
                className="h-full w-full object-cover"
                data-ai-hint={video.dataAiHint}
              />
              <Badge
                variant="secondary"
                className="absolute bottom-1 right-1 bg-black/75 text-white border-none text-xs"
              >
                {video.duration}
              </Badge>
            </>
          ) : (
            <Skeleton className="h-full w-full" />
          )}
        </Link>
        <div className="flex-grow">
           <Link href={`/watch/${video.slug}`}>
            <h3 className="font-medium text-sm leading-snug text-foreground group-hover:text-primary transition-colors line-clamp-2">
              {video.title}
            </h3>
          </Link>
          <div className="flex items-center gap-2 text-xs text-muted-foreground mt-1">
              <span className="hover:text-foreground">{video.creator}</span>
              <CheckCircle className="w-3 h-3 text-primary" />
          </div>
          <div className="flex items-center gap-1 text-xs text-muted-foreground">
            <span>{formatViews(video.views)} views</span>
          </div>
        </div>
      </div>
    );
  }

  const videoUrl = video.videoUrl;

  return (
    <div
      ref={ref}
      className="group"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <Link href={`/watch/${video.slug}`} className="block relative aspect-video w-full overflow-hidden rounded-lg bg-card">
        {inView ? (
            <>
                <Image
                    src={video.thumbnailUrl}
                    alt={video.title}
                    width={600}
                    height={400}
                    className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-300 ${isHovered && videoUrl ? 'opacity-0' : 'opacity-100'}`}
                    data-ai-hint={video.dataAiHint}
                />
                {videoUrl && (
                    <video
                        ref={videoRef}
                        className="absolute inset-0 h-full w-full object-cover"
                        muted
                        playsInline
                        preload="metadata" // Only load metadata initially
                    />
                )}
                <Badge
                    variant="secondary"
                    className="absolute bottom-2 right-2 bg-black/75 text-white border-none text-xs px-1.5 py-0.5"
                >
                    {video.duration}
                </Badge>
            </>
        ) : (
             <Skeleton className="h-full w-full" />
        )}
      </Link>
      <div className="flex gap-3 pt-3">
        <div className="flex-grow">
          <Link href={`/watch/${video.slug}`}>
            <h3 className="font-bold text-sm md:text-base leading-snug text-foreground group-hover:text-primary transition-colors line-clamp-2">
              {video.title}
            </h3>
          </Link>
          <div className="text-xs md:text-sm text-muted-foreground mt-1">
            <div className="flex items-center gap-1.5">
              <span>{video.creator}</span>
              <CheckCircle className="w-4 h-4 text-primary" />
            </div>
            <span>{formatViews(video.views)} views</span>
          </div>
        </div>
        <button type="button" className="flex-shrink-0 opacity-0 group-hover:opacity-100 transition-opacity text-muted-foreground hover:text-foreground">
            <MoreVertical className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
};

export default VideoCard;
