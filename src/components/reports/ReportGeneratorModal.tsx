import { useState } from 'react';
import { motion } from 'framer-motion';
import { FileText, Download, Calendar, BarChart2, X, FileDown, FileSpreadsheet, File, CheckCircle } from 'lucide-react';
import { showToast } from '@/components/layout/Toast';

export type ReportFormat = 'pdf' | 'excel' | 'csv';
export type ReportPeriod = '1day' | '7days' | '30days' | '90days' | 'custom';

export interface ReportConfig {
  name: string;
  format: ReportFormat;
  period: ReportPeriod;
  customStartDate?: string;
  customEndDate?: string;
  includeMetrics: boolean;
  includeCharts: boolean;
  includeRawData: boolean;
  filters?: {
    categories?: string[];
    platforms?: string[];
    sentiment?: string;
  };
}

interface ReportGeneratorModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentFilters?: ReportConfig['filters'];
}

export function ReportGeneratorModal({ isOpen, onClose, currentFilters }: ReportGeneratorModalProps) {
  const [config, setConfig] = useState<ReportConfig>({
    name: '',
    format: 'pdf',
    period: '7days',
    includeMetrics: true,
    includeCharts: true,
    includeRawData: false,
    filters: currentFilters,
  });

  const [isGenerating, setIsGenerating] = useState(false);

  if (!isOpen) return null;

  const handleGenerate = async () => {
    if (!config.name.trim()) {
      showToast('Введите название отчета', 'error');
      return;
    }

    setIsGenerating(true);

    // Имитация генерации отчета
    setTimeout(() => {
      setIsGenerating(false);
      showToast(`Отчет "${config.name}" сгенерирован!`, 'success');
      
      // Имитация скачивания
      const formatLabels = {
        pdf: 'PDF',
        excel: 'Excel',
        csv: 'CSV',
      };
      
      const link = document.createElement('a');
      link.href = '#';
      link.download = `${config.name}.${config.format === 'pdf' ? 'pdf' : config.format === 'excel' ? 'xlsx' : 'csv'}`;
      link.click();
      
      onClose();
    }, 2000);
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="card max-w-2xl w-full max-h-[90vh] overflow-y-auto"
      >
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-lg flex items-center justify-center">
              <FileText className="w-6 h-6 text-white" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-tiktok-gray-900">Генерация отчета</h3>
              <p className="text-sm text-tiktok-gray-600">Создайте отчет с аналитикой и метриками</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-tiktok-gray-400 hover:text-tiktok-gray-600"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="space-y-6">
          {/* Название отчета */}
          <div>
            <label className="block text-sm font-medium text-tiktok-gray-700 mb-2">
              Название отчета
            </label>
            <input
              type="text"
              value={config.name}
              onChange={(e) => setConfig({ ...config, name: e.target.value })}
              placeholder="Например: Отчет по трендам за неделю"
              className="input w-full"
              autoFocus
            />
          </div>

          {/* Формат */}
          <div>
            <label className="block text-sm font-medium text-tiktok-gray-700 mb-3">
              Формат отчета
            </label>
            <div className="grid grid-cols-3 gap-3">
              {(['pdf', 'excel', 'csv'] as ReportFormat[]).map((format) => {
                const icons = {
                  pdf: FileDown,
                  excel: FileSpreadsheet,
                  csv: File,
                };
                const labels = {
                  pdf: 'PDF',
                  excel: 'Excel',
                  csv: 'CSV',
                };
                const Icon = icons[format];
                const isSelected = config.format === format;

                return (
                  <button
                    key={format}
                    onClick={() => setConfig({ ...config, format })}
                    className={`p-4 border-2 rounded-lg transition-all flex flex-col items-center justify-center h-full ${
                      isSelected
                        ? 'border-tiktok-red bg-tiktok-red/5'
                        : 'border-tiktok-gray-200 hover:border-tiktok-gray-300'
                    }`}
                  >
                    <Icon className={`w-6 h-6 mb-2 ${isSelected ? 'text-tiktok-red' : 'text-tiktok-gray-600'}`} />
                    <div className={`text-sm font-medium text-center ${isSelected ? 'text-tiktok-red' : 'text-tiktok-gray-700'}`}>
                      {labels[format]}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Период */}
          <div>
            <label className="block text-sm font-medium text-tiktok-gray-700 mb-3">
              Период
            </label>
            <div className="grid grid-cols-4 gap-2">
              {(['1day', '7days', '30days', '90days'] as const).map((period) => {
                const labels: Record<'1day' | '7days' | '30days' | '90days', string> = {
                  '1day': 'День',
                  '7days': 'Неделя',
                  '30days': 'Месяц',
                  '90days': '3 месяца',
                };
                const isSelected = config.period === period;

                return (
                  <button
                    key={period}
                    onClick={() => setConfig({ ...config, period: period as ReportPeriod })}
                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors text-center ${
                      isSelected
                        ? 'bg-tiktok-red text-white'
                        : 'bg-tiktok-gray-100 text-tiktok-gray-700 hover:bg-tiktok-gray-200'
                    }`}
                  >
                    {labels[period]}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Опции содержимого */}
          <div>
            <label className="block text-sm font-medium text-tiktok-gray-700 mb-3">
              Содержимое отчета
            </label>
            <div className="space-y-2">
              {[
                { key: 'includeMetrics', label: 'Включить метрики', icon: BarChart2 },
                { key: 'includeCharts', label: 'Включить графики', icon: BarChart2 },
                { key: 'includeRawData', label: 'Включить сырые данные', icon: FileText },
              ].map((option) => {
                const Icon = option.icon;
                const isChecked = config[option.key as keyof ReportConfig] as boolean;

                return (
                  <label
                    key={option.key}
                    className="flex items-center gap-3 p-3 bg-tiktok-gray-50 rounded-lg hover:bg-tiktok-gray-100 cursor-pointer transition-colors"
                  >
                    <input
                      type="checkbox"
                      checked={isChecked}
                      onChange={(e) =>
                        setConfig({ ...config, [option.key]: e.target.checked })
                      }
                      className="w-4 h-4 text-tiktok-red rounded focus:ring-tiktok-red focus:ring-2 flex-shrink-0"
                    />
                    <Icon className="w-5 h-5 text-tiktok-gray-600 flex-shrink-0" />
                    <span className="text-sm text-tiktok-gray-700">{option.label}</span>
                  </label>
                );
              })}
            </div>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-3 pt-4 border-t border-tiktok-gray-200">
            <button 
              onClick={onClose} 
              className="btn-secondary flex-1 py-2.5 px-4 text-sm font-medium"
            >
              Отмена
            </button>
            <button
              onClick={handleGenerate}
              disabled={isGenerating || !config.name.trim()}
              className="btn-primary flex-1 flex items-center justify-center gap-2 py-2.5 px-4 text-sm font-medium disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isGenerating ? (
                <>
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  Генерация...
                </>
              ) : (
                <>
                  <Download className="w-4 h-4" />
                  Сгенерировать отчет
                </>
              )}
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

