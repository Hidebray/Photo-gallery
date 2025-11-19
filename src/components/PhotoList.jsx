// src/components/PhotoList.jsx
import React, { useState, useEffect, useRef, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { Camera, Loader2, AlertCircle, WifiOff } from 'lucide-react';
import PhotoCard from './PhotoCard';
import { generateMockPhotos } from '../utils/mockData';

const PhotoList = () => {
  const navigate = useNavigate();
  const [photos, setPhotos] = useState([]);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [hasMore, setHasMore] = useState(true);
  const [error, setError] = useState(null);
  const [useMockData, setUseMockData] = useState(false);
  
  const observerTarget = useRef(null);
  const retryCount = useRef(0);
  const PHOTOS_PER_PAGE = 20;

  // Logic Fetch ảnh
  const fetchPhotos = useCallback(async (pageNum) => {
    if (loading || !hasMore) return;

    setLoading(true);
    setError(null);

    try {
      const response = await fetch(
        `https://picsum.photos/v2/list?page=${pageNum}&limit=${PHOTOS_PER_PAGE}`
      );

      if (!response.ok) throw new Error('API Error');

      const data = await response.json();

      if (!data.length) {
        setHasMore(false);
        return;
      }

      setPhotos(prev => {
        const existingIds = new Set(prev.map(p => p.id));
        const newPhotos = data.filter(photo => !existingIds.has(photo.id));
        return [...prev, ...newPhotos];
      });
      
      retryCount.current = 0;

    } catch (err) {
      // Tự động chuyển sang chế độ Demo nếu lỗi quá 3 lần
      if (retryCount.current >= 3 || useMockData) {
        setUseMockData(true);
        const mockPhotos = generateMockPhotos(pageNum, PHOTOS_PER_PAGE);
        setPhotos(prev => [...prev, ...mockPhotos]);
        if (pageNum >= 10) setHasMore(false);
      } else {
        retryCount.current += 1;
        setError('Connection unstable, retrying...');
        setTimeout(() => fetchPhotos(pageNum), 1500);
      }
    } finally {
      setLoading(false);
    }
  }, [loading, hasMore, useMockData]);

  // Gọi lần đầu
  useEffect(() => {
    fetchPhotos(page);
  }, []);

  // Xử lý cuộn vô hạn (Infinite Scroll)
  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => {
        if (entries[0].isIntersecting && hasMore && !loading) {
          setPage(prev => {
             const nextPage = prev + 1;
             fetchPhotos(nextPage);
             return nextPage;
          });
        }
      },
      { threshold: 0.5 }
    );

    if (observerTarget.current) observer.observe(observerTarget.current);
    return () => observer.disconnect();
  }, [hasMore, loading, fetchPhotos]);

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header Hoành tráng */}
      <header className="bg-white border-b border-slate-200 py-16 text-center shadow-sm w-full">
        <div className="max-w-2xl mx-auto px-4">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="p-3 bg-blue-600 rounded-2xl shadow-lg shadow-blue-200">
              <Camera className="w-8 h-8 text-white" />
            </div>
          </div>
          <h1 className="text-4xl font-extrabold text-slate-900 tracking-tight mb-4">
            Visual Gallery
          </h1>
          <p className="text-slate-500 text-lg">
            {useMockData 
              ? 'Demo Mode: Displaying generated samples (Offline)' 
              : 'Explore a collection of stunning photographs powered by Lorem Picsum'}
          </p>
        </div>
      </header>

      {/* FIX QUAN TRỌNG Ở ĐÂY: 
          w-full: Chiếm hết chiều ngang
          max-w-7xl: Giới hạn độ rộng tối đa cho đẹp (khoảng 1280px)
          mx-auto: Căn giữa container
      */}
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        
        {/* Thông báo lỗi / Trạng thái Demo */}
        {error && !useMockData && (
          <div className="mb-8 p-4 bg-amber-50 border border-amber-200 rounded-xl flex items-center justify-center gap-3 text-amber-800 animate-pulse">
            <WifiOff className="w-5 h-5" />
            <span className="font-medium">{error}</span>
          </div>
        )}

        {useMockData && (
          <div className="mb-8 p-4 bg-blue-50 border border-blue-200 rounded-xl flex items-center justify-center gap-3 text-blue-800">
            <AlertCircle className="w-5 h-5" />
            <span className="font-medium">Demo Mode Active: Using local data source.</span>
          </div>
        )}

        {/* LƯỚI ẢNH (GRID) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {photos.map(photo => (
            <PhotoCard 
              key={`${photo.id}-${Math.random()}`} 
              photo={photo} 
              onClick={() => navigate(`/photos/${photo.id}`, { state: { photo } })} 
            />
          ))}
        </div>

        {/* Trạng thái đang tải thêm */}
        {loading && (
          <div className="py-16 flex justify-center items-center gap-3 text-slate-500">
            <Loader2 className="w-8 h-8 animate-spin text-blue-600" />
            <span className="font-medium">Loading more visual treasures...</span>
          </div>
        )}

        {/* Hết danh sách */}
        {!hasMore && (
          <div className="py-16 text-center">
            <div className="inline-block px-4 py-2 bg-slate-100 rounded-full text-slate-500 font-medium">
              You've reached the end
            </div>
          </div>
        )}

        {/* Điểm neo để kích hoạt load thêm */}
        <div ref={observerTarget} className="h-4 w-full" />
      </div>
    </div>
  );
};

export default PhotoList;