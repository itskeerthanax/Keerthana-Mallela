import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, ChevronLeft, ChevronRight, ZoomIn } from 'lucide-react';

interface PhotoLightboxModalProps {
  isOpen: boolean;
  images: string[];
  currentIndex: number;
  onClose: () => void;
  onSelectIndex: (index: number) => void;
  title?: string;
}

export const PhotoLightboxModal: React.FC<PhotoLightboxModalProps> = ({
  isOpen,
  images,
  currentIndex,
  onClose,
  onSelectIndex,
  title
}) => {
  if (!isOpen || images.length === 0) return null;

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    onSelectIndex((currentIndex - 1 + images.length) % images.length);
  };

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    onSelectIndex((currentIndex + 1) % images.length);
  };

  return (
    <AnimatePresence>
      <div 
        id="lightbox-backdrop"
        className="fixed inset-0 z-[100] bg-black/90 backdrop-blur-md flex flex-col justify-between p-4 md:p-6"
        onClick={onClose}
      >
        {/* Top bar */}
        <div className="flex items-center justify-between text-white z-10">
          <div className="flex items-center gap-3">
            <span className="text-sm font-medium text-slate-300">
              Evidence Photo {currentIndex + 1} of {images.length}
            </span>
            {title && (
              <span className="hidden sm:inline-block text-xs bg-white/20 px-2 py-0.5 rounded text-white font-mono">
                {title}
              </span>
            )}
          </div>
          <button
            id="lightbox-close-btn"
            onClick={onClose}
            className="p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Main image view */}
        <div className="flex-1 flex items-center justify-center relative my-4 overflow-hidden">
          {images.length > 1 && (
            <button
              id="lightbox-prev-btn"
              onClick={handlePrev}
              className="absolute left-2 md:left-6 p-3 rounded-full bg-black/50 hover:bg-black/80 text-white transition-all z-20 border border-white/10 shadow-lg"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
          )}

          <motion.img
            key={currentIndex}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.2 }}
            src={images[currentIndex]}
            alt={`Evidence image ${currentIndex + 1}`}
            className="max-h-[75vh] max-w-[90vw] object-contain rounded-lg shadow-2xl border border-white/10"
            onClick={(e) => e.stopPropagation()}
          />

          {images.length > 1 && (
            <button
              id="lightbox-next-btn"
              onClick={handleNext}
              className="absolute right-2 md:right-6 p-3 rounded-full bg-black/50 hover:bg-black/80 text-white transition-all z-20 border border-white/10 shadow-lg"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          )}
        </div>

        {/* Thumbnail strip */}
        {images.length > 1 && (
          <div 
            className="flex items-center justify-center gap-2 overflow-x-auto py-2 z-10"
            onClick={(e) => e.stopPropagation()}
          >
            {images.map((img, idx) => (
              <button
                key={idx}
                id={`lightbox-thumb-${idx}`}
                onClick={() => onSelectIndex(idx)}
                className={`w-16 h-12 rounded overflow-hidden border-2 transition-all flex-shrink-0 ${
                  idx === currentIndex ? 'border-primary scale-105 ring-2 ring-blue-400' : 'border-white/30 opacity-60 hover:opacity-100'
                }`}
              >
                <img src={img} alt="thumb" className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
        )}
      </div>
    </AnimatePresence>
  );
};
