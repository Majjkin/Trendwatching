import type { Item } from '@/types';
import { formatDate } from './utils';

export function downloadCSVRow(item: Item, promptText?: string, attachedProduct?: string) {
  const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
  
  const columns = [
    'date',
    'type',
    'title',
    'platform',
    'author_or_source',
    'url',
    'category',
    'views',
    'reactions_total',
    item.platform === 'TT' || item.platform === 'IG' ? 'reposts' : null,
    item.platform === 'TT' || item.platform === 'IG' ? 'comments' : null,
    'trend_score',
    promptText ? 'prompt_text' : null,
    attachedProduct ? 'attached_product' : null,
    'notes'
  ].filter(Boolean);

  const values = [
    formatDate(new Date().toISOString()),
    item.type,
    `"${item.title.replace(/"/g, '""')}"`,
    item.platform,
    `"${item.author.replace(/"/g, '""')}"`,
    item.url,
    item.category,
    item.metrics.views,
    item.metrics.reactions_total,
    item.platform === 'TT' || item.platform === 'IG' ? (item.metrics.reposts || 0) : null,
    item.platform === 'TT' || item.platform === 'IG' ? (item.metrics.comments || 0) : null,
    item.metrics.trend_score,
    promptText ? `"${promptText.replace(/"/g, '""')}"` : null,
    attachedProduct ? `"${attachedProduct}"` : null,
    '""'
  ].filter((_v, i) => columns[i] !== null);

  const csvContent = columns.join(',') + '\n' + values.join(',');
  
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const link = document.createElement('a');
  const url = URL.createObjectURL(blob);
  
  link.setAttribute('href', url);
  link.setAttribute('download', `saved_${timestamp}.csv`);
  link.style.visibility = 'hidden';
  
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}


