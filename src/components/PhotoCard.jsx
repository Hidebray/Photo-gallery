// src/components/PhotoCard.jsx
import React, { useState } from 'react';
import { User, Loader2, Camera } from 'lucide-react';

const PhotoCard = ({ photo, onClick }) => {
  const [imageLoaded, setImageLoaded] = useState(false);
  const [imageError, setImageError] = useState(false);

  return (
    <div 
      onClick={onClick} 
      className="group cursor-pointer bg-white rounded-xl overflow-hidden shadow-md hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 border border-gray-100"
    >
      {/* Khung chứa ảnh (Giữ tỷ lệ vuông) */}
      <div className="relative aspect-square bg-slate-100 overflow-hidden">
        {/* Loading Spinner */}
        {!imageLoaded && !imageError && (
          <div className="absolute inset-0 flex items-center justify-center z-10">
            <Loader2 className="w-8 h-8 text-blue-500 animate-spin" />
          </div>
        )}
        
        {/* Error State */}
        {imageError ? (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-slate-100 text-slate-400">
            <Camera className="w-12 h-12 mb-2 opacity-50" />
            <span className="text-xs font-medium">Image broken</span>
          </div>
        ) : (
          <img
            src={`https://picsum.photos/id/${photo.id}/400/400`}
            alt={`By ${photo.author}`}
            className={`w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 ${imageLoaded ? 'opacity-100' : 'opacity-0'}`}
            onLoad={() => setImageLoaded(true)}
            onError={() => setImageError(true)}
            loading="lazy"
          />
        )}
        
        {/* Lớp phủ đen mờ khi hover */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      </div>

      {/* Thông tin tác giả */}
      <div className="p-4 flex items-center gap-3 text-slate-700 bg-white relative z-20">
        <div className="p-2 bg-blue-50 rounded-full text-blue-600">
          <User className="w-4 h-4" />
        </div>
        <span className="text-sm font-semibold truncate">{photo.author}</span>
      </div>
    </div>
  );
};

export default PhotoCard;