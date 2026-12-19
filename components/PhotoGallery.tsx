"use client";

import { useState } from "react";

interface PhotoGalleryProps {
  photos: string[];
}

const PhotoGallery = ({ photos }: PhotoGalleryProps) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const previousPhoto = () => {
    setCurrentIndex((index) => (index - 1 + photos.length) % photos.length);
  };

  const nextPhoto = () => {
    setCurrentIndex((index) => (index + 1) % photos.length);
  };

  return (
    <div className="relative flex h-64 items-center justify-center rounded-xl bg-gray-200 md:h-96">
      <span className="text-lg text-gray-500">
        {photos[currentIndex]}
      </span>

      <button
        type="button"
        onClick={previousPhoto}
        className="absolute left-3 rounded-full bg-white px-4 py-2 text-sm font-medium shadow"
      >
        Previous
      </button>

      <button
        type="button"
        onClick={nextPhoto}
        className="absolute right-3 rounded-full bg-white px-4 py-2 text-sm font-medium shadow"
      >
        Next
      </button>

      <span className="absolute bottom-3 right-3 rounded-lg bg-gray-900 px-3 py-1 text-sm text-white">
        {currentIndex + 1} / {photos.length}
      </span>
    </div>
  );
};

export default PhotoGallery;
