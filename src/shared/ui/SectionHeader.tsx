/** Section-level header with title, optional subtitle, and optional action buttons. */

interface SectionHeaderProps {
  title: string;
  subtitle?: string;
  actions?: React.ReactNode;
}

export default function SectionHeader({ title, subtitle, actions }: SectionHeaderProps) {
  return (
    <div className="flex items-start justify-between gap-4 mb-4">
      <div className="flex flex-col gap-0.5">
        <h2 className="text-heading-sm" style={{ color: 'var(--color-heading)' }}>
          {title}
        </h2>
        {subtitle && (
          <p className="text-body-sm" style={{ color: 'var(--color-body-text)' }}>
            {subtitle}
          </p>
        )}
      </div>
      {actions && <div className="flex items-center gap-2 shrink-0">{actions}</div>}
    </div>
  );
}
