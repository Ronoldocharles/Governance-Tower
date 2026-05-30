import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function getStatusColor(status: string): string {
  const colors: Record<string, string> = {
    'Not started': 'bg-gray-100 text-gray-700 border-gray-300',
    'On track': 'bg-emerald-100 text-emerald-700 border-emerald-300',
    'At risk': 'bg-amber-100 text-amber-700 border-amber-300',
    'Delayed': 'bg-red-100 text-red-700 border-red-300',
    'Escalated': 'bg-purple-100 text-purple-700 border-purple-300',
    'Completed': 'bg-blue-100 text-blue-700 border-blue-300'
  };
  return colors[status] || 'bg-gray-100 text-gray-700 border-gray-300';
}

export function getSeverityColor(severity: string): string {
  const colors: Record<string, string> = {
    'Low': 'bg-blue-100 text-blue-700 border-blue-300',
    'Medium': 'bg-amber-100 text-amber-700 border-amber-300',
    'High': 'bg-orange-100 text-orange-700 border-orange-300',
    'Critical': 'bg-red-100 text-red-700 border-red-300'
  };
  return colors[severity] || 'bg-gray-100 text-gray-700 border-gray-300';
}

export function getSourceBadgeColor(source: string): string {
  const colors: Record<string, string> = {
    'Aha': 'bg-purple-100 text-purple-700',
    'Jira': 'bg-blue-100 text-blue-700',
    'Teams': 'bg-indigo-100 text-indigo-700',
    'Evidence': 'bg-green-100 text-green-700',
    'PMO Manual': 'bg-gray-100 text-gray-700',
    'Kickoff Deck': 'bg-amber-100 text-amber-700'
  };
  return colors[source] || 'bg-gray-100 text-gray-700';
}

export function getConfidenceBand(confidence: number): { label: string; color: string } {
  if (confidence >= 80) return { label: 'Strong', color: 'text-emerald-600' };
  if (confidence >= 65) return { label: 'Moderate', color: 'text-blue-600' };
  if (confidence >= 50) return { label: 'Weak', color: 'text-amber-600' };
  return { label: 'Critical', color: 'text-red-600' };
}

export function formatDate(dateString: string): string {
  const date = new Date(dateString);
  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}

export function daysAgo(dateString: string): string {
  const date = new Date(dateString);
  const now = new Date();
  const diffTime = Math.abs(now.getTime() - date.getTime());
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

  if (diffDays === 0) return 'Today';
  if (diffDays === 1) return 'Yesterday';
  if (diffDays < 7) return `${diffDays} days ago`;
  if (diffDays < 30) return `${Math.floor(diffDays / 7)} weeks ago`;
  return `${Math.floor(diffDays / 30)} months ago`;
}
