/** Actor badge — distinguishes AI-generated vs human-authored items. */

import { Sparkles, User } from 'lucide-react';

interface ActorBadgeProps {
  actor: 'AI' | 'HUMAN';
}

export default function ActorBadge({ actor }: ActorBadgeProps) {
  if (actor === 'AI') {
    return (
      <span className="inline-flex items-center gap-1 text-label-sm rounded-full px-2 py-0.5 bg-primary-100 text-primary-800 dark:bg-primary-900 dark:text-primary-100">
        <Sparkles size={12} />
        AI
      </span>
    );
  }

  return (
    <span className="inline-flex items-center gap-1 text-label-sm rounded-full px-2 py-0.5 bg-gray-100 text-gray-600 dark:bg-gray-800">
      <User size={12} />
      Human
    </span>
  );
}
