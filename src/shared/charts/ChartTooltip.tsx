'use client';

/** Custom Recharts tooltip component with dark-mode-aware card styling. */

import type { TooltipProps } from 'recharts';
import type { NameType, ValueType } from 'recharts/types/component/DefaultTooltipContent';

interface ChartTooltipProps {
  formatter?: (value: number, name: string) => string;
}

type PayloadItem = {
  name: string;
  value: number;
  color?: string;
};

/** Use as: <Tooltip content={<ChartTooltip formatter={...} />} /> */
export default function ChartTooltip({ formatter }: ChartTooltipProps) {
  const format = formatter ?? ((v: number) => v.toLocaleString());

  return function TooltipContent({ active, payload, label }: TooltipProps<ValueType, NameType>) {
    if (!active || !payload?.length) return null;

    return (
      <div
        className="rounded-lg shadow-md px-3 py-2 text-body-sm"
        style={{ background: 'var(--color-card)', color: 'var(--color-body-text)' }}
      >
        {label && (
          <p className="text-label-sm mb-1" style={{ color: 'var(--color-heading)' }}>
            {String(label)}
          </p>
        )}
        {(payload as PayloadItem[]).map((item) => (
          <div key={item.name} className="flex items-center gap-2">
            {item.color && (
              <span className="inline-block size-2 rounded-full" style={{ background: item.color }} />
            )}
            <span>
              {item.name}: {format(Number(item.value), item.name)}
            </span>
          </div>
        ))}
      </div>
    );
  };
}
