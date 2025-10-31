import { useEffect, useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { User, Star, Sparkles, TrendingUp } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import type { UserProfile, Recommendation, Creator } from '@/types';
import { dataClient } from '@/lib/dataClient';
import { CreatorTable } from '@/components/creators/CreatorTable';
import { RecommendationCard } from '@/components/profile/RecommendationCard';
import { ProfileAnalyticsSummary } from '@/components/analytics/ProfileAnalyticsSummary';
import { UserStats } from '@/components/profile/UserStats';
import { PersonalRecommendations } from '@/components/profile/PersonalRecommendations';

export function ProfilePage() {
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [recommendations, setRecommendations] = useState<Recommendation[]>([]);
  const [allCreators, setAllCreators] = useState<Creator[]>([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    async function loadData() {
      try {
        const [profileData, recommendationsData, creatorsData] = await Promise.all([
          dataClient.getUserProfile(),
          dataClient.getRecommendations(),
          dataClient.getCreators(),
        ]);
        setProfile(profileData);
        setRecommendations(recommendationsData);
        setAllCreators(creatorsData);
      } catch (error) {
        console.error('Failed to load profile:', error);
      } finally {
        setLoading(false);
      }
    }
    loadData();
  }, []);

  // Favorite creators
  const favoriteCreators = useMemo(() => {
    if (!profile) return [];
    return allCreators.filter((creator) => profile.favoriteCreators.includes(creator.id));
  }, [allCreators, profile]);

  // Stats from favorites
  const favoriteStats = useMemo(() => {
    if (favoriteCreators.length === 0) return { avgGrowth: 0, totalReach: 0, avgEngagement: 0 };

    const avgGrowth =
      favoriteCreators.reduce((sum, c) => sum + c.metrics.relativeGrowth, 0) /
      favoriteCreators.length;

    const totalReach = favoriteCreators.reduce((sum, c) => sum + c.metrics.avgReach, 0);

    const avgEngagement =
      favoriteCreators.reduce((sum, c) => sum + c.metrics.medianERV, 0) / favoriteCreators.length;

    return {
      avgGrowth: avgGrowth.toFixed(1),
      totalReach: totalReach.toLocaleString(),
      avgEngagement: avgEngagement.toFixed(1),
    };
  }, [favoriteCreators]);

  const handleViewCreator = (creatorId: string) => {
    navigate('/creators', { state: { scrollToId: creatorId } });
  };

  // Profile analytics mock data
  const profileAnalytics = {
    personalKPI: 112,
    kpiChange: 8.5,
    personalROI: 3.8,
    roiChange: 0.4,
    teamRating: 8.7,
    ratingChange: 0.3,
    activeCampaigns: 5,
    completedThisMonth: 12,
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-tiktok-red border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-tiktok-gray-600">Загрузка...</p>
        </div>
      </div>
    );
  }

  if (!profile) {
    return (
      <div className="text-center py-12">
        <p className="text-tiktok-gray-500">Профиль не найден</p>
      </div>
    );
  }

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-8">
      {/* Profile Header */}
      <div className="card p-10 bg-gradient-to-br from-tiktok-red/5 to-tiktok-blue/5">
        <div className="flex items-center gap-6">
          <div className="w-24 h-24 rounded-full bg-gradient-to-br from-tiktok-red to-tiktok-blue flex items-center justify-center text-white text-3xl font-bold">
            {profile.name.charAt(0)}
          </div>
          <div className="flex-1">
            <div className="flex items-center gap-3 mb-2">
              <h1 className="text-3xl font-bold text-tiktok-gray-900">{profile.name}</h1>
              <span className="px-3 py-1 bg-tiktok-red/10 text-tiktok-red text-sm font-medium rounded-full">
                {profile.role}
              </span>
            </div>
            <p className="text-tiktok-gray-600">
              Добро пожаловать в ваш личный кабинет! Здесь вы найдёте избранных блогеров и
              персональные рекомендации.
            </p>
          </div>
        </div>
      </div>

      {/* Stats - Избранные блогеры */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="card p-6">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-lg bg-tiktok-red/10 flex items-center justify-center">
              <Star className="w-5 h-5 text-tiktok-red" />
            </div>
            <div>
              <div className="text-2xl font-bold text-tiktok-gray-900">
                {favoriteCreators.length}
              </div>
              <div className="text-sm text-tiktok-gray-600">Избранных блогеров</div>
            </div>
          </div>
        </div>

        <div className="card p-6">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-lg bg-green-100 flex items-center justify-center">
              <TrendingUp className="w-5 h-5 text-green-600" />
            </div>
            <div>
              <div className="text-2xl font-bold text-green-600">+{favoriteStats.avgGrowth}%</div>
              <div className="text-sm text-tiktok-gray-600">Средний рост избранных</div>
            </div>
          </div>
        </div>

        <div className="card p-6">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-lg bg-purple-100 flex items-center justify-center">
              <Sparkles className="w-5 h-5 text-purple-600" />
            </div>
            <div>
              <div className="text-2xl font-bold text-purple-600">
                {favoriteStats.avgEngagement}%
              </div>
              <div className="text-sm text-tiktok-gray-600">Средняя вовлечённость</div>
            </div>
          </div>
        </div>
      </div>

      {/* User Activity Stats */}
      <UserStats />

      {/* Recommendations - Блогеры */}
      {recommendations.filter(r => r.type === 'creator').length > 0 && (
        <div>
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 bg-gradient-to-br from-tiktok-red to-tiktok-blue rounded-lg flex items-center justify-center">
              <Sparkles className="w-6 h-6 text-white" />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-tiktok-gray-900">Рекомендации блогеров</h2>
              <p className="text-sm text-tiktok-gray-600">
                На основе анализа ваших избранных блогеров
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
            {recommendations
              .filter((rec) => rec.type === 'creator')
              .map((rec) => (
                <RecommendationCard
                  key={rec.id}
                  recommendation={rec}
                  onViewCreator={handleViewCreator}
                />
              ))}
          </div>
        </div>
      )}

      {/* Recommendations - Тренды и Контент */}
      <PersonalRecommendations />

      {/* Favorite Creators */}
      <div>
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 bg-gradient-to-br from-yellow-400 to-yellow-600 rounded-lg flex items-center justify-center">
            <Star className="w-6 h-6 text-white" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-tiktok-gray-900">Избранное</h2>
            <p className="text-sm text-tiktok-gray-600">
              Ваши избранные блогеры для сотрудничества
            </p>
          </div>
        </div>

        {favoriteCreators.length > 0 ? (
          <CreatorTable creators={favoriteCreators} />
        ) : (
          <div className="card p-12 text-center">
            <Star className="w-16 h-16 text-tiktok-gray-300 mx-auto mb-4" />
            <p className="text-tiktok-gray-500 text-lg">
              У вас пока нет избранных блогеров. Добавьте блогеров на странице "Блогеры".
            </p>
          </div>
        )}
      </div>

      {/* Profile Analytics - Аналитика */}
      <ProfileAnalyticsSummary data={profileAnalytics} />
    </motion.div>
  );
}

