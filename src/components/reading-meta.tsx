import { Clock3 } from 'lucide-react';

export function ReadingTime({ minutes }: { minutes: number }) {
  return <span className="reading-time"><Clock3 size={13} aria-hidden="true" />{minutes} min read</span>;
}