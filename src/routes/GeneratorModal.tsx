import { useEffect, useState } from 'react';
import { useNavigate, useParams, useSearchParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Upload, Sparkles, Save } from 'lucide-react';
import type { Item } from '@/types';
import { dataClient } from '@/lib/dataClient';
import { Card } from '@/components/cards/Card';
import { downloadCSVRow } from '@/lib/csvExport';
import { showToast } from '@/components/layout/Toast';

export function GeneratorModal() {
  const navigate = useNavigate();
  const { postId } = useParams();
  const [searchParams] = useSearchParams();
  const ideaParam = searchParams.get('idea');

  const [sourceItem, setSourceItem] = useState<Item | null>(null);
  const [prompt, setPrompt] = useState('');
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [isGenerated, setIsGenerated] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    async function loadData() {
      if (postId) {
        const item = await dataClient.getItemById(postId);
        if (item) {
          setSourceItem(item);
          setPrompt(generatePromptFromItem(item));
        }
      } else if (ideaParam) {
        setPrompt(generatePromptFromIdea(ideaParam));
      }
    }
    loadData();
  }, [postId, ideaParam]);

  const generatePromptFromItem = (item: Item): string => {
    return `Создай похожий контент на тему "${item.title}".\n\nОсновные элементы:\n- Категория: ${item.category}\n- Стиль: ${item.platform === 'TT' ? 'динамичный TikTok' : item.platform === 'IG' ? 'визуальный Instagram' : 'информативный Telegram'}\n- Tone of voice: ${item.type === 'news' ? 'деловой, информативный' : 'дружелюбный, вовлекающий'}\n\nОпиши детали контента...`;
  };

  const generatePromptFromIdea = (idea: string): string => {
    return `Создай контент на основе идеи "${idea}".\n\nВизуальные приемы:\n- Мягкий свет\n- Макро кружева\n- Лёгкая зернистость\n\nОпиши композицию, настроение, детали...`;
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 10 * 1024 * 1024) {
        showToast('Файл слишком большой. Максимум 10 МБ', 'error');
        return;
      }
      if (!file.type.match(/^image\/(png|jpeg|jpg)$/)) {
        showToast('Поддерживаются только PNG и JPG', 'error');
        return;
      }
      setUploadedFile(file);
      const reader = new FileReader();
      reader.onload = (e) => setPreviewUrl(e.target?.result as string);
      reader.readAsDataURL(file);
    }
  };

  const handleGenerate = () => {
    setLoading(true);
    setTimeout(() => {
      setIsGenerated(true);
      setLoading(false);
      showToast('Изображение сгенерировано!', 'success');
    }, 2000);
  };

  const handleSavePrompt = () => {
    if (sourceItem) {
      downloadCSVRow(sourceItem, prompt, uploadedFile?.name);
      showToast('Промпт сохранён в Google Sheets!', 'success');
    } else {
      // Create a dummy item for CSV export
      const dummyItem: Item = {
        id: 'generator_' + Date.now(),
        type: 'post',
        platform: 'TT',
        title: ideaParam || 'Генерация контента',
        text: prompt,
        author: 'Generator',
        url: '',
        category: 'Generated',
        metrics: { views: 0, reactions_total: 0, trend_score: 0 },
      };
      downloadCSVRow(dummyItem, prompt, uploadedFile?.name);
      showToast('Промпт сохранён в Google Sheets!', 'success');
    }
  };

  const handleClose = () => {
    navigate(-1);
  };

  const visuals = ['мягкий свет', 'макро кружева', 'лёгкая зернистость', 'естественные цвета', 'минимализм', 'воздушность'];

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4 overflow-y-auto"
        onClick={handleClose}
      >
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.9, opacity: 0 }}
          onClick={(e) => e.stopPropagation()}
          className="bg-white rounded-2xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto"
        >
          {/* Header */}
          <div className="sticky top-0 bg-white border-b border-tiktok-gray-200 px-6 py-4 flex items-center justify-between z-10">
            <h2 className="text-2xl font-bold text-tiktok-gray-900 flex items-center gap-2">
              <Sparkles className="w-6 h-6 text-tiktok-red" />
              Генератор контента
            </h2>
            <button
              onClick={handleClose}
              className="p-2 hover:bg-tiktok-gray-100 rounded-lg transition-colors"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          <div className="p-6 space-y-6">
            {/* Source Post */}
            {sourceItem && (
              <div>
                <h3 className="text-lg font-semibold text-tiktok-gray-900 mb-3">
                  Исходный пост
                </h3>
                <Card item={sourceItem} showActions={false} />
              </div>
            )}

            {/* Visual Techniques */}
            <div>
              <h3 className="text-lg font-semibold text-tiktok-gray-900 mb-3">
                Визуальные приёмы
              </h3>
              <div className="flex flex-wrap gap-2">
                {visuals.map((visual) => (
                  <span
                    key={visual}
                    className="chip cursor-default"
                  >
                    ✨ {visual}
                  </span>
                ))}
              </div>
            </div>

            {/* Prompt */}
            <div>
              <h3 className="text-lg font-semibold text-tiktok-gray-900 mb-3">
                Промпт
              </h3>
              <textarea
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                rows={8}
                className="input resize-none"
                placeholder="Опишите желаемый контент..."
              />
            </div>

            {/* Upload Product */}
            <div>
              <h3 className="text-lg font-semibold text-tiktok-gray-900 mb-3">
                Ваш товар
              </h3>
              <div className="border-2 border-dashed border-tiktok-gray-300 rounded-lg p-6 text-center hover:border-tiktok-red transition-colors">
                <input
                  type="file"
                  id="file-upload"
                  accept="image/png,image/jpeg,image/jpg"
                  onChange={handleFileUpload}
                  className="hidden"
                />
                <label
                  htmlFor="file-upload"
                  className="cursor-pointer flex flex-col items-center"
                >
                  <Upload className="w-12 h-12 text-tiktok-gray-400 mb-2" />
                  <span className="text-sm text-tiktok-gray-600">
                    Загрузите изображение (PNG/JPG, до 10 МБ)
                  </span>
                  {uploadedFile && (
                    <span className="text-sm text-tiktok-red font-medium mt-2">
                      ✓ {uploadedFile.name}
                    </span>
                  )}
                </label>
              </div>
              {previewUrl && (
                <div className="mt-4">
                  <img
                    src={previewUrl}
                    alt="Preview"
                    className="max-w-xs mx-auto rounded-lg shadow-md"
                  />
                </div>
              )}
            </div>

            {/* Generated Result */}
            {isGenerated && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="card p-8 text-center bg-gradient-to-br from-tiktok-red/10 to-tiktok-blue/10"
              >
                <div className="w-16 h-16 bg-tiktok-red/20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Sparkles className="w-8 h-8 text-tiktok-red" />
                </div>
                <h4 className="text-xl font-bold text-tiktok-gray-900 mb-2">
                  Изображение сгенерировано
                </h4>
                <p className="text-tiktok-gray-600">
                  Ваш контент готов! В реальном приложении здесь будет отображаться сгенерированное изображение.
                </p>
              </motion.div>
            )}

            {/* Actions */}
            <div className="flex gap-3 pt-4 border-t border-tiktok-gray-200">
              <button
                onClick={handleGenerate}
                disabled={loading || !prompt.trim()}
                className="btn-primary flex-1 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    Генерация...
                  </>
                ) : (
                  <>
                    <Sparkles className="w-5 h-5" />
                    Сгенерировать
                  </>
                )}
              </button>
              <button
                onClick={handleSavePrompt}
                disabled={!prompt.trim()}
                className="btn-secondary flex-1 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <Save className="w-5 h-5" />
                Сохранить промпт
              </button>
              <button onClick={handleClose} className="btn-ghost px-6">
                Закрыть
              </button>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}


