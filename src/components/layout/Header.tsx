import { Link, useLocation } from 'react-router-dom';
import { TrendingUp } from 'lucide-react';
import { motion } from 'framer-motion';
import { PeriodFilter } from '@/components/filters/PeriodFilter';
import { PlatformFilter } from '@/components/filters/PlatformFilter';
import { RegionFilter } from '@/components/filters/RegionFilter';
import { SentimentFilter } from '@/components/filters/SentimentFilter';
import { useFiltersStore } from '@/store/useFiltersStore';

const navItems = [
  { path: '/', label: 'Главная' },
  { path: '/news', label: 'PR & Digital PR' },
  { path: '/perf', label: 'Performance' },
  { path: '/smm', label: 'SMM & Креатив' },
  { path: '/products', label: 'Закупки' },
  { path: '/creators', label: 'Блогеры' },
  { path: '/research', label: 'Исследования' },
];

export function Header() {
  const location = useLocation();
  const { selectedPeriod, setPeriod, selectedPlatform, setPlatform, selectedRegion, setRegion, selectedSentiment, setSentiment } = useFiltersStore();

  return (
    <header className="sticky top-0 z-40 bg-white border-b border-tiktok-gray-200 shadow-sm">
      <div className="max-w-[1600px] mx-auto px-6">
        {/* Top Navigation */}
        <div className="flex items-center justify-between py-4">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 group">
            <div className="w-10 h-10 bg-gradient-to-br from-tiktok-red to-tiktok-blue rounded-xl flex items-center justify-center group-hover:scale-105 transition-transform">
              <TrendingUp className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-tiktok-gray-900">Trend watching</h1>
              <p className="text-xs text-tiktok-gray-500">Аналитика трендов</p>
            </div>
          </Link>

          {/* Navigation */}
          <nav className="flex items-center gap-1">
            {navItems.map((item) => {
              const isActive = location.pathname === item.path;
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`
                    relative px-4 py-2 rounded-lg text-sm font-medium transition-colors
                    ${isActive ? 'text-tiktok-red' : 'text-tiktok-gray-600 hover:text-tiktok-gray-900 hover:bg-tiktok-gray-50'}
                  `}
                >
                  {item.label}
                  {isActive && (
                    <motion.div
                      layoutId="activeTab"
                      className="absolute inset-0 bg-tiktok-red/10 rounded-lg -z-10"
                      transition={{ type: 'spring', bounce: 0.2, duration: 0.6 }}
                    />
                  )}
                </Link>
              );
            })}
          </nav>
        </div>
        
        {/* Global Filters */}
        <div className="space-y-3 pb-4 pt-2 border-t border-tiktok-gray-100">
          {/* First row: Period + Platform */}
          <div className="flex items-center gap-6">
            <PeriodFilter selected={selectedPeriod} onChange={setPeriod} />
            <div className="h-6 w-px bg-tiktok-gray-200" />
            <PlatformFilter selected={selectedPlatform} onChange={setPlatform} />
          </div>
          
          {/* Second row: Region + Sentiment */}
          <div className="flex items-center gap-6">
            <RegionFilter selected={selectedRegion} onChange={setRegion} />
            <div className="h-6 w-px bg-tiktok-gray-200" />
            <SentimentFilter selected={selectedSentiment} onChange={setSentiment} />
          </div>
        </div>
      </div>
    </header>
  );
}


