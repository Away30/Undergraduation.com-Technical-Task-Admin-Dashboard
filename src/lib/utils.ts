import { format, formatDistanceToNow } from 'date-fns';
import { ApplicationStatus } from '../../shared/types';

export function formatDate(date: Date | string): string {
  const d = typeof date === 'string' ? new Date(date) : date;
  return format(d, 'MMM d, yyyy');
}

export function formatDateTime(date: Date | string): string {
  const d = typeof date === 'string' ? new Date(date) : date;
  return format(d, 'MMM d, yyyy h:mm a');
}

export function formatTimeAgo(date: Date | string): string {
  const d = typeof date === 'string' ? new Date(date) : date;
  return formatDistanceToNow(d, { addSuffix: true });
}

export function getStatusColor(status: ApplicationStatus): string {
  switch (status) {
    case 'Exploring':
      return 'bg-gray-100 text-gray-800';
    case 'Shortlisting':
      return 'bg-blue-100 text-blue-800';
    case 'Applying':
      return 'bg-yellow-100 text-yellow-800';
    case 'Submitted':
      return 'bg-green-100 text-green-800';
    default:
      return 'bg-gray-100 text-gray-800';
  }
}

export function getStatusBadgeColor(status: ApplicationStatus): string {
  switch (status) {
    case 'Exploring':
      return 'bg-gray-500';
    case 'Shortlisting':
      return 'bg-blue-500';
    case 'Applying':
      return 'bg-yellow-500';
    case 'Submitted':
      return 'bg-green-500';
    default:
      return 'bg-gray-500';
  }
}

export function getProgressPercentage(status: ApplicationStatus): number {
  switch (status) {
    case 'Exploring':
      return 25;
    case 'Shortlisting':
      return 50;
    case 'Applying':
      return 75;
    case 'Submitted':
      return 100;
    default:
      return 0;
  }
}