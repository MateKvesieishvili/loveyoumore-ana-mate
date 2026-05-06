import { useState } from 'react';
import { sortedMoments, type Moment, type Photo } from '../data/moments';
import { Heart, X, ChevronLeft, ChevronRight, LogOut } from 'lucide-react';

interface GalleryProps {
  onLogout: () => void;
}

export default function Gallery({ onLogout }: GalleryProps) {
  const [openMoment, setOpenMoment] = useState<Moment | null>(null);
  const [lightboxPhoto, setLightboxPhoto] = useState<{ photo: Photo; index: number } | null>(null);

  const formatDate = (iso: string) => {
    return new Date(iso).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
    });
  };

  const openLightbox = (photo: Photo, index: number) => {
    setLightboxPhoto({ photo, index });
  };

  const closeLightbox = () => setLightboxPhoto(null);

  const navigateLightbox = (dir: 1 | -1) => {
    if (!openMoment || !lightboxPhoto) return;
    const next = lightboxPhoto.index + dir;
    if (next < 0 || next >= openMoment.photos.length) return;
    setLightboxPhoto({ photo: openMoment.photos[next], index: next });
  };

  return (
    <div className="min-h-screen bg-[#F8F4EF]">
      {/* Header */}
      <header className="sticky top-0 z-30 bg-[#F8F4EF]/90 backdrop-blur-sm border-b border-[#EDE7DF] px-6 py-4">
        <div className="max-w-5xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="font-serif text-xl tracking-widest text-[#2C2C2C]">A</span>
            <Heart size={12} className="text-[#C9A98A] fill-[#C9A98A]" strokeWidth={0} />
            <span className="font-serif text-xl tracking-widest text-[#2C2C2C]">M</span>
          </div>
          <p className="text-[#9A8F85] text-[10px] tracking-[0.25em] uppercase hidden sm:block">
            Our Archive
          </p>
          <button
            onClick={onLogout}
            className="flex items-center gap-1.5 text-[#9A8F85] hover:text-[#2C2C2C] transition-colors text-xs tracking-widest uppercase"
          >
            <LogOut size={13} strokeWidth={1.5} />
            <span className="hidden sm:inline">Leave</span>
          </button>
        </div>
      </header>

      {/* Folder Grid */}
      <main className="max-w-5xl mx-auto px-6 py-10">
        <h1 className="font-serif text-3xl text-[#2C2C2C] mb-1 tracking-wide">Moments</h1>
        <p className="text-[#9A8F85] text-sm font-light mb-10">
          {sortedMoments.length} chapters, just for us
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {sortedMoments.map((moment) => (
            <button
              key={moment.id}
              onClick={() => setOpenMoment(moment)}
              className="group text-left focus:outline-none"
            >
              <div className="relative overflow-hidden rounded-2xl bg-white shadow-[0_2px_20px_rgba(0,0,0,0.07)] hover:shadow-[0_6px_32px_rgba(0,0,0,0.12)] transition-all duration-300">
                {/* Cover image */}
                <div className="aspect-[4/3] overflow-hidden">
                  <img
                    src={moment.coverPhoto}
                    alt={moment.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>

                {/* Polaroid-style bottom strip */}
                <div className="px-4 py-4 bg-white">
                  <p className="font-serif text-[#2C2C2C] text-base">{moment.title}</p>
                  <div className="flex items-center justify-between mt-1">
                    <p className="text-[#9A8F85] text-xs font-light">{formatDate(moment.date)}</p>
                    <p className="text-[#C9A98A] text-xs font-light">
                      {moment.photos.length} photo{moment.photos.length !== 1 ? 's' : ''}
                    </p>
                  </div>
                </div>
              </div>
            </button>
          ))}
        </div>
      </main>

      {/* Moment Drawer / Modal */}
      {openMoment && (
        <div
          className="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-6"
          onClick={() => setOpenMoment(null)}
        >
          <div
            className="w-full sm:max-w-4xl bg-[#F8F4EF] rounded-t-3xl sm:rounded-3xl max-h-[90vh] overflow-y-auto shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Drawer header */}
            <div className="sticky top-0 bg-[#F8F4EF]/95 backdrop-blur-sm flex items-center justify-between px-6 pt-6 pb-4 border-b border-[#EDE7DF] z-10">
              <div>
                <h2 className="font-serif text-2xl text-[#2C2C2C]">{openMoment.title}</h2>
                <p className="text-[#9A8F85] text-xs mt-0.5">{formatDate(openMoment.date)}</p>
              </div>
              <button
                onClick={() => setOpenMoment(null)}
                className="text-[#9A8F85] hover:text-[#2C2C2C] transition-colors p-1"
              >
                <X size={20} strokeWidth={1.5} />
              </button>
            </div>

            {/* Polaroid grid */}
            <div className="px-6 py-8 flex flex-wrap gap-6 justify-center">
              {openMoment.photos.map((photo, idx) => (
                <button
                  key={photo.id}
                  onClick={() => openLightbox(photo, idx)}
                  className="group focus:outline-none"
                  style={{ transform: `rotate(${photo.rotation}deg)` }}
                >
                  <div className="bg-white shadow-[0_4px_20px_rgba(0,0,0,0.12)] group-hover:shadow-[0_8px_32px_rgba(0,0,0,0.2)] transition-all duration-300 group-hover:scale-105 p-3 pb-8">
                    <div className="w-44 h-44 sm:w-52 sm:h-52 overflow-hidden">
                      <img
                        src={photo.src}
                        alt={photo.caption ?? ''}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    {photo.caption && (
                      <p className="text-center text-[#9A8F85] text-xs font-light mt-2 font-serif italic">
                        {photo.caption}
                      </p>
                    )}
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Lightbox */}
      {lightboxPhoto && openMoment && (
        <div
          className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center"
          onClick={closeLightbox}
        >
          <button
            className="absolute top-5 right-5 text-white/60 hover:text-white transition-colors"
            onClick={closeLightbox}
          >
            <X size={24} strokeWidth={1.5} />
          </button>

          {lightboxPhoto.index > 0 && (
            <button
              className="absolute left-4 sm:left-8 text-white/60 hover:text-white transition-colors"
              onClick={(e) => { e.stopPropagation(); navigateLightbox(-1); }}
            >
              <ChevronLeft size={36} strokeWidth={1} />
            </button>
          )}

          <div
            className="max-w-[90vw] max-h-[85vh] flex flex-col items-center gap-4"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={lightboxPhoto.photo.src}
              alt={lightboxPhoto.photo.caption ?? ''}
              className="max-w-full max-h-[75vh] object-contain rounded shadow-2xl"
            />
            {lightboxPhoto.photo.caption && (
              <p className="text-white/70 text-sm font-serif italic">
                {lightboxPhoto.photo.caption}
              </p>
            )}
          </div>

          {lightboxPhoto.index < openMoment.photos.length - 1 && (
            <button
              className="absolute right-4 sm:right-8 text-white/60 hover:text-white transition-colors"
              onClick={(e) => { e.stopPropagation(); navigateLightbox(1); }}
            >
              <ChevronRight size={36} strokeWidth={1} />
            </button>
          )}
        </div>
      )}
    </div>
  );
}
