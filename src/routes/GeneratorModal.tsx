import { useEffect, useState } from 'react';
import { useNavigate, useParams, useSearchParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Upload, Sparkles, Save, BookOpen, Image as ImageIcon, Video, FileText, Edit2, Check } from 'lucide-react';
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
  const [editedPrompt, setEditedPrompt] = useState('');
  const [isEditingPrompt, setIsEditingPrompt] = useState(false);
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [isGenerated, setIsGenerated] = useState(false);
  const [loading, setLoading] = useState(false);
  const [generateThreeVariants, setGenerateThreeVariants] = useState(false);
  const [selectedFormat, setSelectedFormat] = useState<'image' | 'video' | 'text'>('image');
  const [imageSize, setImageSize] = useState<'1080x1080' | '1920x1080'>('1080x1080');
  const [videoDuration, setVideoDuration] = useState<'15' | '30'>('15');
  const [generatedVariants, setGeneratedVariants] = useState<Array<{ id: string; preview: string }>>([]);
  const [selectedVariant, setSelectedVariant] = useState<string | null>(null);

  useEffect(() => {
    async function loadData() {
      if (postId) {
        const item = await dataClient.getItemById(postId);
        if (item) {
          setSourceItem(item);
          const generatedPrompt = generatePromptFromItem(item);
          setPrompt(generatedPrompt);
          setEditedPrompt(generatedPrompt);
        }
      } else if (ideaParam) {
        const generatedPrompt = generatePromptFromIdea(ideaParam);
        setPrompt(generatedPrompt);
        setEditedPrompt(generatedPrompt);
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
    const promptToUse = isEditingPrompt ? editedPrompt : prompt;
    
    setTimeout(() => {
      if (generateThreeVariants) {
        // Генерируем 3 варианта
        const variants = Array.from({ length: 3 }, (_, i) => ({
          id: `variant_${Date.now()}_${i}`,
          preview: `https://via.placeholder.com/${selectedFormat === 'image' ? (imageSize === '1080x1080' ? '1080x1080' : '1920x1080') : '600x400'}/FF6B6B/FFFFFF?text=Вариант+${i + 1}`,
        }));
        setGeneratedVariants(variants);
        setIsGenerated(true);
        setLoading(false);
        showToast('Сгенерировано 3 варианта!', 'success');
      } else {
        setIsGenerated(true);
        setLoading(false);
        showToast(`${selectedFormat === 'image' ? 'Изображение' : selectedFormat === 'video' ? 'Видео' : 'Текст'} сгенерировано!`, 'success');
      }
    }, 2000);
  };

  const handleSaveToBank = () => {
    const promptToSave = isEditingPrompt ? editedPrompt : prompt;
    showToast('Промпт сохранён в банк промптов!', 'success');
    // В реальном приложении здесь будет сохранение в банк промптов
  };

  const handleSavePrompt = () => {
    if (sourceItem) {
      const promptToSave = isEditingPrompt ? editedPrompt : prompt;
      downloadCSVRow(sourceItem, promptToSave, uploadedFile?.name);
      showToast('Промпт сохранён в Google Sheets!', 'success');
    } else {
      const promptToSave = isEditingPrompt ? editedPrompt : prompt;
      const dummyItem: Item = {
        id: 'generator_' + Date.now(),
        type: 'post',
        platform: 'TT',
        title: ideaParam || 'Генерация контента',
        text: promptToSave,
        author: 'Generator',
        url: '',
        category: 'Generated',
        metrics: { views: 0, reactions_total: 0, trend_score: 0 },
      };
      downloadCSVRow(dummyItem, promptToSave, uploadedFile?.name);
      showToast('Промпт сохранён в Google Sheets!', 'success');
    }
  };

  const handleApplyPromptEdit = () => {
    setPrompt(editedPrompt);
    setIsEditingPrompt(false);
    showToast('Промпт обновлён', 'success');
  };

  const handleClose = () => {
    navigate(-1);
  };

  const handleOpenPromptsBank = () => {
    navigate('/prompts');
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
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-lg font-semibold text-tiktok-gray-900">
                  Промпт
                </h3>
                {!isEditingPrompt && (
                  <button
                    onClick={() => setIsEditingPrompt(true)}
                    className="flex items-center gap-2 text-sm text-tiktok-gray-600 hover:text-tiktok-red transition-colors"
                  >
                    <Edit2 className="w-4 h-4" />
                    Редактировать
                  </button>
                )}
              </div>
              {isEditingPrompt ? (
                <div className="space-y-3">
                  <textarea
                    value={editedPrompt}
                    onChange={(e) => setEditedPrompt(e.target.value)}
                    rows={8}
                    className="input resize-none"
                    placeholder="Опишите желаемый контент..."
                  />
                  <div className="flex gap-2">
                    <button
                      onClick={handleApplyPromptEdit}
                      className="btn-primary flex items-center gap-2 px-4"
                    >
                      <Check className="w-4 h-4" />
                      Применить изменения
                    </button>
                    <button
                      onClick={() => {
                        setIsEditingPrompt(false);
                        setEditedPrompt(prompt);
                      }}
                      className="btn-ghost px-4"
                    >
                      Отмена
                    </button>
                  </div>
                </div>
              ) : (
                <div className="bg-tiktok-gray-50 p-4 rounded-lg border border-tiktok-gray-200">
                  <p className="text-sm text-tiktok-gray-700 whitespace-pre-wrap">
                    {prompt}
                  </p>
                </div>
              )}
            </div>

            {/* Format Selection */}
            <div>
              <h3 className="text-lg font-semibold text-tiktok-gray-900 mb-3">
                Формат генерации
              </h3>
              <div className="grid grid-cols-3 gap-3 mb-4">
                <button
                  onClick={() => setSelectedFormat('image')}
                  className={`p-4 rounded-lg border-2 transition-all ${
                    selectedFormat === 'image'
                      ? 'border-tiktok-red bg-tiktok-red/10'
                      : 'border-tiktok-gray-200 hover:border-tiktok-gray-300'
                  }`}
                >
                  <ImageIcon className={`w-6 h-6 mx-auto mb-2 ${selectedFormat === 'image' ? 'text-tiktok-red' : 'text-tiktok-gray-400'}`} />
                  <div className="text-sm font-medium text-tiktok-gray-900">Изображение</div>
                </button>
                <button
                  onClick={() => setSelectedFormat('video')}
                  className={`p-4 rounded-lg border-2 transition-all ${
                    selectedFormat === 'video'
                      ? 'border-tiktok-red bg-tiktok-red/10'
                      : 'border-tiktok-gray-200 hover:border-tiktok-gray-300'
                  }`}
                >
                  <Video className={`w-6 h-6 mx-auto mb-2 ${selectedFormat === 'video' ? 'text-tiktok-red' : 'text-tiktok-gray-400'}`} />
                  <div className="text-sm font-medium text-tiktok-gray-900">Видео</div>
                </button>
                <button
                  onClick={() => setSelectedFormat('text')}
                  className={`p-4 rounded-lg border-2 transition-all ${
                    selectedFormat === 'text'
                      ? 'border-tiktok-red bg-tiktok-red/10'
                      : 'border-tiktok-gray-200 hover:border-tiktok-gray-300'
                  }`}
                >
                  <FileText className={`w-6 h-6 mx-auto mb-2 ${selectedFormat === 'text' ? 'text-tiktok-red' : 'text-tiktok-gray-400'}`} />
                  <div className="text-sm font-medium text-tiktok-gray-900">Текст</div>
                </button>
              </div>

              {/* Format-specific options */}
              {selectedFormat === 'image' && (
                <div className="flex gap-3">
                  <button
                    onClick={() => setImageSize('1080x1080')}
                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                      imageSize === '1080x1080'
                        ? 'bg-tiktok-red text-white'
                        : 'bg-tiktok-gray-100 text-tiktok-gray-700 hover:bg-tiktok-gray-200'
                    }`}
                  >
                    1080×1080
                  </button>
                  <button
                    onClick={() => setImageSize('1920x1080')}
                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                      imageSize === '1920x1080'
                        ? 'bg-tiktok-red text-white'
                        : 'bg-tiktok-gray-100 text-tiktok-gray-700 hover:bg-tiktok-gray-200'
                    }`}
                  >
                    1920×1080
                  </button>
                </div>
              )}

              {selectedFormat === 'video' && (
                <div className="flex gap-3">
                  <button
                    onClick={() => setVideoDuration('15')}
                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                      videoDuration === '15'
                        ? 'bg-tiktok-red text-white'
                        : 'bg-tiktok-gray-100 text-tiktok-gray-700 hover:bg-tiktok-gray-200'
                    }`}
                  >
                    15 сек
                  </button>
                  <button
                    onClick={() => setVideoDuration('30')}
                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                      videoDuration === '30'
                        ? 'bg-tiktok-red text-white'
                        : 'bg-tiktok-gray-100 text-tiktok-gray-700 hover:bg-tiktok-gray-200'
                    }`}
                  >
                    30 сек
                  </button>
                </div>
              )}

              {/* Generate 3 variants option */}
              <div className="mt-4 flex items-center gap-2">
                <input
                  type="checkbox"
                  id="generate-three"
                  checked={generateThreeVariants}
                  onChange={(e) => setGenerateThreeVariants(e.target.checked)}
                  className="w-4 h-4 text-tiktok-red rounded focus:ring-tiktok-red"
                />
                <label htmlFor="generate-three" className="text-sm text-tiktok-gray-700 cursor-pointer">
                  Сгенерировать 3 варианта одновременно
                </label>
              </div>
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

            {/* Generated Results */}
            {isGenerated && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-4"
              >
                {generateThreeVariants && generatedVariants.length > 0 ? (
                  <>
                    <h4 className="text-lg font-semibold text-tiktok-gray-900">
                      Выберите лучший вариант:
                    </h4>
                    <div className="grid grid-cols-3 gap-4">
                      {generatedVariants.map((variant) => (
                        <motion.div
                          key={variant.id}
                          initial={{ opacity: 0, scale: 0.9 }}
                          animate={{ opacity: 1, scale: 1 }}
                          onClick={() => setSelectedVariant(variant.id)}
                          className={`cursor-pointer rounded-lg overflow-hidden border-2 transition-all ${
                            selectedVariant === variant.id
                              ? 'border-tiktok-red ring-2 ring-tiktok-red/20'
                              : 'border-tiktok-gray-200 hover:border-tiktok-gray-300'
                          }`}
                        >
                          <img
                            src={variant.preview}
                            alt={`Вариант ${variant.id}`}
                            className="w-full h-48 object-cover"
                          />
                          <div className="p-3 bg-white">
                            <div className="text-sm font-medium text-tiktok-gray-900">
                              Вариант {generatedVariants.indexOf(variant) + 1}
                            </div>
                            {selectedVariant === variant.id && (
                              <div className="text-xs text-tiktok-red mt-1 flex items-center gap-1">
                                <Check className="w-3 h-3" />
                                Выбран
                              </div>
                            )}
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  </>
                ) : (
                  <div className="card p-8 text-center bg-gradient-to-br from-tiktok-red/10 to-tiktok-blue/10">
                    <div className="w-16 h-16 bg-tiktok-red/20 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Sparkles className="w-8 h-8 text-tiktok-red" />
                    </div>
                    <h4 className="text-xl font-bold text-tiktok-gray-900 mb-2">
                      {selectedFormat === 'image' ? 'Изображение' : selectedFormat === 'video' ? 'Видео' : 'Текст'} сгенерировано
                    </h4>
                    <p className="text-tiktok-gray-600">
                      Ваш контент готов! В реальном приложении здесь будет отображаться сгенерированный контент.
                    </p>
                  </div>
                )}
              </motion.div>
            )}

            {/* Actions */}
            <div className="flex flex-wrap gap-3 pt-4 border-t border-tiktok-gray-200">
              <button
                onClick={handleGenerate}
                disabled={loading || !prompt.trim() || (isEditingPrompt && !editedPrompt.trim())}
                className="btn-primary flex-1 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed min-w-[150px]"
              >
                {loading ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    Генерация...
                  </>
                ) : (
                  <>
                    <Sparkles className="w-5 h-5" />
                    {generateThreeVariants ? 'Сгенерировать 3 варианта' : 'Сгенерировать'}
                  </>
                )}
              </button>
              {isGenerated && (
                <button
                  onClick={handleSaveToBank}
                  className="btn-secondary flex items-center justify-center gap-2 px-4 border border-purple-200 hover:border-purple-300 bg-gradient-to-r from-purple-50 to-pink-50 hover:from-purple-100 hover:to-pink-100 text-purple-700"
                  title="Сохранить в банк промптов"
                >
                  <BookOpen className="w-5 h-5" />
                  Сохранить в банк
                </button>
              )}
              <button
                onClick={handleSavePrompt}
                disabled={!prompt.trim() && !editedPrompt.trim()}
                className="btn-secondary flex items-center justify-center gap-2 px-4 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <Save className="w-5 h-5" />
                Сохранить промпт
              </button>
              <button
                onClick={handleOpenPromptsBank}
                className="btn-secondary flex items-center justify-center gap-2 px-4 border border-purple-200 hover:border-purple-300 bg-gradient-to-r from-purple-50 to-pink-50 hover:from-purple-100 hover:to-pink-100 text-purple-700"
                title="Открыть банк промптов"
              >
                <BookOpen className="w-5 h-5" />
                Мой банк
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


