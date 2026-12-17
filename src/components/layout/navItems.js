import { LayoutDashboard, BookOpen, Layers, MessagesSquare, Headphones, ChartColumn, Settings, CaseSensitive, Shapes, PencilLine, BookOpenText } from 'lucide-react';

export const NAV_ITEMS = [
  { to: '/', label: 'Dashboard', short: 'Home', icon: LayoutDashboard, end: true },
  { to: '/learn', label: 'Learn', short: 'Learn', icon: BookOpen },
  { to: '/alphabet', label: 'Alphabet', short: 'ABC', icon: CaseSensitive },
  { to: '/grammar', label: 'Grammar', short: 'Grammar', icon: Shapes },
  { to: '/verbs', label: 'Verbs', short: 'Verbs', icon: PencilLine },
  { to: '/reading', label: 'Reading', short: 'Read', icon: BookOpenText },
  { to: '/vocabulary', label: 'Vocabulary', short: 'Words', icon: Layers },
  { to: '/conversations', label: 'Conversations', short: 'Talk', icon: MessagesSquare },
  { to: '/listening', label: 'Listening', short: 'Listen', icon: Headphones },
  { to: '/progress', label: 'Progress', short: 'Progress', icon: ChartColumn },
  { to: '/settings', label: 'Settings', short: 'Settings', icon: Settings },
];

export const MOBILE_PRIMARY = ['/', '/learn', '/vocabulary', '/conversations'];
