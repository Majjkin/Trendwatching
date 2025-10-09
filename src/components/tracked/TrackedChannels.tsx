import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { CheckSquare, Square } from 'lucide-react';
import type { TrackedChannel } from '@/types';
import { useFiltersStore } from '@/store/useFiltersStore';

interface TrackedChannelsProps {
  channels: TrackedChannel[];
  onChannelsChange?: (channelIds: string[]) => void;
}

export function TrackedChannels({ channels, onChannelsChange }: TrackedChannelsProps) {
  const { trackedChannels, toggleTrackedChannel, setTrackedChannels } = useFiltersStore();
  const [localSelected, setLocalSelected] = useState<string[]>(trackedChannels);

  // Initialize all channels as selected on first render if no saved state
  useEffect(() => {
    if (trackedChannels.length === 0 && channels.length > 0) {
      const allChannelIds = channels.map((c) => c.id);
      setTrackedChannels(allChannelIds);
      setLocalSelected(allChannelIds);
      onChannelsChange?.(allChannelIds);
    }
  }, []);

  useEffect(() => {
    setLocalSelected(trackedChannels);
    onChannelsChange?.(trackedChannels);
  }, [trackedChannels, onChannelsChange]);

  const handleToggle = (channelId: string) => {
    toggleTrackedChannel(channelId);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="card p-6"
    >
      <h3 className="text-lg font-semibold text-tiktok-gray-900 mb-4">
        Отслеживаемые каналы
      </h3>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
        {channels.map((channel) => {
          const isChecked = localSelected.includes(channel.id);
          return (
            <motion.button
              key={channel.id}
              onClick={() => handleToggle(channel.id)}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className={`
                flex items-center gap-2 px-3 py-2 rounded-lg border transition-colors
                ${
                  isChecked
                    ? 'bg-tiktok-red/10 border-tiktok-red text-tiktok-red'
                    : 'bg-tiktok-gray-50 border-tiktok-gray-200 text-tiktok-gray-600 hover:bg-tiktok-gray-100'
                }
              `}
            >
              {isChecked ? (
                <CheckSquare className="w-4 h-4 flex-shrink-0" />
              ) : (
                <Square className="w-4 h-4 flex-shrink-0" />
              )}
              <span className="text-sm font-medium truncate">{channel.name}</span>
            </motion.button>
          );
        })}
      </div>
    </motion.div>
  );
}


