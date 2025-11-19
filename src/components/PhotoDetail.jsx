// src/components/PhotoDetail.jsx
import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, useLocation } from 'react-router-dom';
import { ArrowLeft, User, Loader2, ExternalLink, Info } from 'lucide-react';

const PhotoDetail = () => {
  const { id } = useParams(); 
  const navigate = useNavigate();
  const location = useLocation();
  
  // Ưu tiên lấy dữ liệu từ trang trước truyền qua, nếu không có thì null
  const [photo, setPhoto] = useState(location.state?.photo || null);
  const [loading, setLoading] = useState(!photo);

  // Fetch lại dữ liệu nếu user vào trực tiếp bằng link (reload trang)
  useEffect(() => {
    if (!photo) {
      fetch(`https://picsum.photos/id/${id}/info`)
        .then(res => {
          if (!res.ok) throw new Error('Not found');
          return res.json();
        })
        .then(data => {
          setPhoto(data);
          setLoading(false);
        })
        .catch(() => setLoading(false));
    }
  }, [id, photo]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <Loader2 className="w-10 h-10 text-blue-600 animate-spin" />
      </div>
    );
  }

  if (!photo) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center text-slate-500">
        <p className="text-xl font-medium">Photo not found</p>
        <button onClick={() => navigate('/')} className="mt-4 text-blue-600 hover:underline">Go Home</button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 pb-12 animate-in fade-in duration-500">
      {/* Header dính trên cùng */}
      <div className="bg-white/80 backdrop-blur-md border-b border-slate-200 sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <button 
            onClick={() => navigate(-1)} 
            className="flex items-center gap-2 text-slate-600 hover:text-blue-600 hover:bg-blue-50 px-4 py-2 rounded-lg transition-all font-medium"
          >
            <ArrowLeft className="w-5 h-5" />
            <span>Back to Gallery</span>
          </button>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-8">
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-slate-100">
          {/* Ảnh lớn */}
          <div className="relative bg-slate-900 flex justify-center items-center min-h-[400px] max-h-[80vh]">
            <img
              src={`https://picsum.photos/id/${photo.id}/1200/800`}
              alt={photo.author}
              className="max-w-full max-h-[80vh] object-contain"
            />
          </div>

          {/* Thông tin chi tiết */}
          <div className="p-8 md:p-10">
            <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-6 mb-8 border-b border-slate-100 pb-8">
              <div>
                <h1 className="text-3xl md:text-4xl font-bold text-slate-800 mb-3">Untitled Photograph #{photo.id}</h1>
                <div className="flex items-center gap-3 text-slate-600 text-lg">
                  <div className="p-2 bg-slate-100 rounded-full">
                    <User className="w-5 h-5" />
                  </div>
                  <span className="font-medium">{photo.author}</span>
                </div>
              </div>
              <a 
                href={photo.url} 
                target="_blank" 
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-slate-900 text-white rounded-xl hover:bg-blue-600 transition-colors font-medium shadow-lg shadow-blue-900/20"
              >
                View Original <ExternalLink className="w-4 h-4" />
              </a>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              <div className="md:col-span-2 space-y-4">
                <h2 className="text-xl font-bold text-slate-800 flex items-center gap-2">
                  <Info className="w-5 h-5 text-blue-500" /> Description
                </h2>
                <p className="text-slate-600 leading-loose text-lg">
                  This impressive shot by <strong>{photo.author}</strong> captures a unique moment in time. 
                  While the API provides technical metadata, the true value lies in the composition 
                  and lighting demonstrated in this {photo.width}x{photo.height} pixel masterpiece.
                </p>
              </div>
              
              {/* Metadata Card */}
              <div className="bg-slate-50 p-6 rounded-2xl border border-slate-200">
                <h3 className="font-bold text-slate-800 mb-4 uppercase text-sm tracking-wider">Technical Spec</h3>
                <div className="space-y-4 text-sm">
                  <div className="flex justify-between items-center py-2 border-b border-slate-200">
                    <span className="text-slate-500">ID Reference</span>
                    <span className="font-mono bg-white px-2 py-1 rounded border">{photo.id}</span>
                  </div>
                  <div className="flex justify-between items-center py-2 border-b border-slate-200">
                    <span className="text-slate-500">Dimensions</span>
                    <span className="font-medium text-slate-900">{photo.width} × {photo.height}</span>
                  </div>
                  <div className="flex justify-between items-center py-2">
                    <span className="text-slate-500">License</span>
                    <span className="font-medium text-slate-900">Public Domain</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PhotoDetail;