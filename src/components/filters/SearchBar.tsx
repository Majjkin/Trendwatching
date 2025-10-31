import { Search, Bookmark } from 'lucide-react';
import { useEffect, useState } from 'react';
import { debounce } from '@/lib/utils';
import { SaveSearchModal, useSavedSearches } from '@/components/search/SavedSearches';
import { useFiltersStore } from '@/store/useFiltersStore';

interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  showSaveButton?: boolean;
}

export function SearchBar({ value, onChange, placeholder = 'Поиск...', showSaveButton = false }: SearchBarProps) {
  const [localValue, setLocalValue] = useState(value);
  const [isSaveModalOpen, setIsSaveModalOpen] = useState(false);
  const { saveSearch } = useSavedSearches();
  const { selectedCategories, selectedPlatform, selectedPeriod, selectedSentiment } = useFiltersStore();

  useEffect(() => {
    setLocalValue(value);
  }, [value]);

  useEffect(() => {
    const debouncedOnChange = debounce(onChange, 300);
    debouncedOnChange(localValue);
  }, [localValue]);

  const handleSave = (name: string, alertsEnabled: boolean) => {
    saveSearch({
      name,
      query: localValue,
      filters: {
        categories: selectedCategories.length > 0 ? selectedCategories : undefined,
        platform: selectedPlatform !== 'ALL' ? selectedPlatform : undefined,
        period: selectedPeriod,
        sentiment: selectedSentiment !== 'ALL' ? selectedSentiment : undefined,
      },
      alertsEnabled,
    });
  };

  return (
    <>
      <div className="relative flex items-center gap-2">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-tiktok-gray-400" />
          <input
            type="text"
            value={localValue}
            onChange={(e) => setLocalValue(e.target.value)}
            placeholder={placeholder}
            className="input pl-11"
          />
        </div>
        {showSaveButton && localValue.trim() && (
          <button
            onClick={() => setIsSaveModalOpen(true)}
            className="flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium bg-tiktok-gray-100 hover:bg-tiktok-gray-200 text-tiktok-gray-700 transition-colors"
            title="Сохранить поиск"
          >
            <Bookmark className="w-4 h-4" />
            Сохранить
          </button>
        )}
      </div>

      <SaveSearchModal
        isOpen={isSaveModalOpen}
        onClose={() => setIsSaveModalOpen(false)}
        onSave={handleSave}
        currentQuery={localValue}
        currentFilters={{
          categories: selectedCategories.length > 0 ? selectedCategories : undefined,
          platform: selectedPlatform !== 'ALL' ? selectedPlatform : undefined,
          period: selectedPeriod,
          sentiment: selectedSentiment !== 'ALL' ? selectedSentiment : undefined,
        }}
      />
    </>
  );
}


