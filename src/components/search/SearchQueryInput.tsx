import { Search, Sparkles } from 'lucide-react';

interface SearchQueryInputProps {
  value: string;
  onChange: (value: string) => void;
  onSearch: () => void;
  examples: string[];
  onExampleClick: (example: string) => void;
}

export function SearchQueryInput({ value, onChange, onSearch, examples, onExampleClick }: SearchQueryInputProps) {
  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      onSearch();
    }
  };

  return (
    <div className="space-y-6">
      <div className="text-center">
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-br from-purple-100 to-pink-100 mb-4">
          <Search className="w-8 h-8 text-purple-600" />
        </div>
        <h2 className="text-2xl font-bold text-tiktok-gray-900 mb-2">Что вы хотите найти?</h2>
      </div>

      <div className="relative">
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onKeyPress={handleKeyPress}
          placeholder="Какие форматы видео работают в fashion?"
          className="w-full h-16 px-6 pr-16 text-lg rounded-xl border-2 border-tiktok-gray-200 focus:border-tiktok-red focus:outline-none transition-colors bg-tiktok-gray-50 focus:bg-white"
          autoFocus
        />
        <button
          onClick={onSearch}
          className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 flex items-center justify-center rounded-lg bg-tiktok-red text-white hover:bg-tiktok-red/90 transition-colors"
        >
          <Search className="w-5 h-5" />
        </button>
      </div>

      {examples.length > 0 && (
        <div className="space-y-2">
          <p className="text-sm font-medium text-tiktok-gray-600 flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-purple-600" />
            Примеры запросов:
          </p>
          <div className="space-y-2">
            {examples.map((example, index) => (
              <button
                key={index}
                onClick={() => onExampleClick(example)}
                className="w-full text-left px-4 py-3 rounded-lg bg-tiktok-gray-50 hover:bg-purple-50 hover:text-purple-700 text-sm text-tiktok-gray-600 transition-all border border-transparent hover:border-purple-200"
              >
                • {example}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

