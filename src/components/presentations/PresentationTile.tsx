import { Download, Eye, FileText, TrendingUp } from 'lucide-react';
import { motion } from 'framer-motion';
import type { Presentation } from '@/types';
import { formatDate } from '@/lib/utils';

interface PresentationTileProps {
  presentation: Presentation;
  title?: string;
  subtitle?: string;
}

export function PresentationTile({ presentation, title = 'Свежая презентация', subtitle }: PresentationTileProps) {
  const handleDownload = () => {
    console.log('Downloading:', presentation.fileUrl);
    window.open(presentation.fileUrl, '_blank');
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-tiktok-red to-tiktok-blue p-8 text-white shadow-xl"
    >
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{ backgroundImage: 'radial-gradient(circle at 20% 50%, white 1px, transparent 1px)', backgroundSize: '30px 30px' }}></div>
      </div>

      <div className="relative z-10">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <TrendingUp className="w-6 h-6" />
              <h2 className="text-2xl font-bold">{title}</h2>
            </div>
            {subtitle && (
              <p className="text-white/80 text-sm">{subtitle}</p>
            )}
          </div>
          <span className="px-4 py-2 bg-white/20 backdrop-blur-sm rounded-full text-sm font-medium">
            {presentation.category}
          </span>
        </div>

        {/* Content */}
        <div className="space-y-4">
          <h3 className="text-3xl font-bold leading-tight">
            {presentation.title}
          </h3>

          <p className="text-white/90 text-lg leading-relaxed">
            {presentation.description}
          </p>

          {/* Meta */}
          <div className="flex flex-wrap items-center gap-6 text-sm">
            <div className="flex items-center gap-2">
              <span className="font-medium">Автор:</span>
              <span>{presentation.author}</span>
            </div>
            <div className="flex items-center gap-2">
              <FileText className="w-4 h-4" />
              <span>{presentation.metrics.slides} слайдов</span>
            </div>
            <div className="flex items-center gap-2">
              <Eye className="w-4 h-4" />
              <span>{presentation.metrics.views.toLocaleString()} просмотров</span>
            </div>
            <div className="flex items-center gap-2">
              <Download className="w-4 h-4" />
              <span>{presentation.metrics.downloads.toLocaleString()} скачиваний</span>
            </div>
          </div>

          {/* Tags */}
          <div className="flex flex-wrap gap-2 pt-2">
            {presentation.tags.map((tag, index) => (
              <span
                key={index}
                className="px-3 py-1 bg-white/20 backdrop-blur-sm rounded-full text-sm"
              >
                #{tag}
              </span>
            ))}
          </div>

          {/* Action buttons */}
          <div className="flex items-center gap-4 pt-4">
            <button
              onClick={handleDownload}
              className="px-6 py-3 bg-white text-tiktok-red font-bold rounded-lg hover:bg-white/90 transition-colors flex items-center gap-2"
            >
              <Download className="w-5 h-5" />
              Скачать презентацию
            </button>
            <div className="text-sm text-white/70">
              Обновлено {formatDate(presentation.updatedAt)}
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

