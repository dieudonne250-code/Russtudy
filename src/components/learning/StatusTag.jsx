import Tag from '../ui/Tag.jsx';
import { cardStatus, needsRevision } from '../../lib/srs.js';

const LABELS = {
  new: ['New', undefined],
  introduced: ['Seen', undefined],
  learning: ['Learning', 'blue'],
  mastered: ['Mastered', 'green'],
};

export default function StatusTag({ card }) {
  if (needsRevision(card)) return <Tag tone="red">Needs revision</Tag>;
  const [label, tone] = LABELS[cardStatus(card)];
  return <Tag tone={tone}>{label}</Tag>;
}
