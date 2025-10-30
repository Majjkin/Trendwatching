import { Download, Eye, FileText } from 'lucide-react';
import { motion } from 'framer-motion';
import type { Presentation } from '@/types';
import { formatDate } from '@/lib/utils';

interface PresentationCardProps {
  presentation: Presentation;
}

export function PresentationCard({ presentation }: PresentationCardProps) {
  const handleDownload = () => {
    // В реальном приложении здесь будет загрузка файла
    console.log('Downloading:', presentation.fileUrl);
    window.open(presentation.fileUrl, '_blank');
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="card p-6 hover:shadow-lg transition-shadow"
    >
      <div className="flex items-start justify-between gap-4">
        {/* Left side - content */}
        <div className="flex-1 min-w-0">
          {/* Category badge */}
          <span className="inline-block px-3 py-1 bg-tiktok-red/10 text-tiktok-red text-xs font-medium rounded-full mb-3">
            {presentation.category}
          </span>

          {/* Title */}
          <h3 className="text-xl font-bold text-tiktok-gray-900 mb-2 line-clamp-2">
            {presentation.title}
          </h3>

          {/* Description */}
          <p className="text-sm text-tiktok-gray-600 mb-4 line-clamp-2">
            {presentation.description}
          </p>

          {/* Meta info */}
          <div className="flex flex-wrap items-center gap-4 text-sm text-tiktok-gray-500 mb-4">
            <div className="flex items-center gap-1">
              <span className="font-medium">Автор:</span>
              <span>{presentation.author}</span>
            </div>
            <div className="flex items-center gap-1">
              <FileText className="w-4 h-4" />
              <span>{presentation.metrics.slides} слайдов</span>
            </div>
            <div className="flex items-center gap-1">
              <span>Обновлено: {formatDate(presentation.updatedAt)}</span>
            </div>
          </div>

          {/* Tags */}
          <div className="flex flex-wrap gap-2">
            {presentation.tags.map((tag, index) => (
              <span
                key={index}
                className="px-2 py-1 bg-tiktok-gray-100 text-tiktok-gray-700 text-xs rounded"
              >
                #{tag}
              </span>
            ))}
          </div>
        </div>

        {/* Right side - stats and download */}
        <div className="flex flex-col items-end gap-4 shrink-0">
          {/* Stats */}
          <div className="text-right space-y-2">
            <div className="flex items-center gap-2 text-sm text-tiktok-gray-600">
              <Eye className="w-4 h-4" />
              <span>{presentation.metrics.views.toLocaleString()}</span>
            </div>
            <div className="flex items-center gap-2 text-sm font-medium text-tiktok-red">
              <Download className="w-4 h-4" />
              <span>{presentation.metrics.downloads.toLocaleString()}</span>
            </div>
          </div>

          {/* Download button */}
          <button
            onClick={handleDownload}
            className="btn-primary flex items-center gap-2 whitespace-nowrap"
          >
            <Download className="w-4 h-4" />
            Скачать
          </button>
        </div>
      </div>
    </motion.div>
  );
}

