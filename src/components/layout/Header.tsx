import { Link, useLocation } from 'react-router-dom';
import { TrendingUp, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';
import { PeriodFilter } from '@/components/filters/PeriodFilter';
import { PlatformFilter } from '@/components/filters/PlatformFilter';
import { RegionFilter } from '@/components/filters/RegionFilter';
import { SentimentFilter } from '@/components/filters/SentimentFilter';
import { useFiltersStore } from '@/store/useFiltersStore';

const navItems = [
  { path: '/', label: 'Главная' },
  { path: '/news', label: 'PR' },
  { path: '/perf', label: 'Performance' },
  { path: '/smm', label: 'SMM' },
  { path: '/products', label: 'Коммерция' },
  { path: '/creators', label: 'Блогеры' },
  { path: '/competitors', label: 'Конкуренты' },
  { path: '/research', label: 'Исследования' },
  { path: '/profile', label: '👤' },
];

export function Header() {
  const location = useLocation();
  const { selectedPeriod, setPeriod, selectedPlatform, setPlatform, selectedRegion, setRegion, selectedSentiment, setSentiment } = useFiltersStore();
  const isPromptsPage = location.pathname === '/prompts';

  return (
    <header className="sticky top-0 z-40 bg-white border-b border-tiktok-gray-200 shadow-sm">
      <div className="max-w-[1600px] mx-auto px-8 py-4">
        {/* Top Section: Logo + Navigation */}
        <div className="flex items-center justify-between mb-4">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 bg-gradient-to-br from-tiktok-red to-tiktok-blue rounded-xl flex items-center justify-center group-hover:scale-105 transition-transform shadow-md">
              <TrendingUp className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-tiktok-gray-900 whitespace-nowrap">Trend watching <span className="text-sm font-normal text-tiktok-gray-500">· Аналитика трендов</span></h1>
            </div>
          </Link>

          {/* Navigation */}
          <nav className="flex items-center gap-2">
            {navItems.map((item) => {
              const isActive = location.pathname === item.path;
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  title={item.path === '/profile' ? 'Личный кабинет' : undefined}
                  className={`
                    relative px-4 py-2 rounded-lg text-sm font-medium transition-all
                    ${isActive ? 'text-tiktok-red shadow-sm' : 'text-tiktok-gray-600 hover:text-tiktok-gray-900 hover:bg-tiktok-gray-50'}
                  `}
                >
                  {item.label}
                  {isActive && (
                    <motion.div
                      layoutId="activeTab"
                      className="absolute inset-0 bg-tiktok-red/10 rounded-lg -z-10 border-2 border-tiktok-red/20"
                      transition={{ type: 'spring', bounce: 0.2, duration: 0.6 }}
                    />
                  )}
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Divider */}
        <div className="h-px bg-gradient-to-r from-transparent via-tiktok-gray-200 to-transparent mb-3" />
        
        {/* Global Filters Section */}
        <div className="space-y-3">
          {/* First row: Period + Platform */}
          <div className="flex items-center gap-6">
            <PeriodFilter selected={selectedPeriod} onChange={setPeriod} />
            <div className="h-8 w-px bg-tiktok-gray-300" />
            <PlatformFilter selected={selectedPlatform} onChange={setPlatform} />
          </div>
          
          {/* Second row: Region + Sentiment + Prompts Bank */}
          <div className="flex items-center gap-6">
            <RegionFilter selected={selectedRegion} onChange={setRegion} />
            <div className="h-8 w-px bg-tiktok-gray-300" />
            <SentimentFilter selected={selectedSentiment} onChange={setSentiment} />
            <div className="h-8 w-px bg-tiktok-gray-300" />
            <Link
              to="/prompts"
              title="Банк промптов"
              className={`
                relative p-2 rounded-lg text-sm font-medium transition-all flex items-center justify-center
                ${isPromptsPage 
                  ? 'bg-tiktok-red text-white' 
                  : 'bg-tiktok-gray-100 text-tiktok-gray-700 hover:bg-tiktok-gray-200'
                }
              `}
            >
              <Sparkles className="w-4 h-4" />
              {isPromptsPage && (
                <motion.div
                  layoutId="activePromptsTab"
                  className="absolute inset-0 bg-tiktok-red rounded-lg -z-10"
                  transition={{ type: 'spring', bounce: 0.2, duration: 0.6 }}
                />
              )}
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}


