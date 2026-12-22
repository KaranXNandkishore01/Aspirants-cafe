export function formatFileSize(bytes) {
  if (!bytes || Number.isNaN(bytes)) return '0 KB';
  const kb = bytes / 1024;
  if (kb < 1024) return `${Math.round(kb)} KB`;
  const mb = kb / 1024;
  return `${mb.toFixed(1)} MB`;
}

export function formatDate(dateString) {
  if (!dateString) return '';
  const date = new Date(dateString);
  if (Number.isNaN(date.getTime())) return dateString;
  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

export function formatNumber(num) {
  if (typeof num !== 'number') return '0';
  if (num >= 1000) {
    return `${(num / 1000).toFixed(1).replace(/\.0$/, '')}k`;
  }
  return num.toString();
}

export function getFileTypeStyles(fileType = 'PDF') {
  const upper = fileType.toUpperCase();
  switch (upper) {
    case 'PDF':
      return 'bg-[#EFF6FF] text-[#1D4ED8] border-[#DBEAFE] dark:bg-[#1D4ED8]/20 dark:text-[#DBEAFE] dark:border-[#2563EB]/40';
    case 'DOCX':
    case 'DOC':
      return 'bg-[#FFFFFF] text-[#111111] border-[#D9D9D9] dark:bg-[#1C1C1C] dark:text-white dark:border-[#333333]';
    case 'PPTX':
    case 'PPT':
      return 'bg-[#F2F1ED] text-[#111111] border-[#D9D9D9] dark:bg-[#1C1C1C] dark:text-white dark:border-[#333333]';
    default:
      return 'bg-[#F2F1ED] text-[#777777] border-[#D9D9D9] dark:bg-[#1C1C1C] dark:text-[#A3A3A3] dark:border-[#333333]';
  }
}
