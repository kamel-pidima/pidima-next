'use client';

/** Cascading account → project → level filter dropdowns. */

import { useEffect, useState } from 'react';

import * as Select from '@radix-ui/react-select';
import { ChevronDown } from 'lucide-react';

interface FilterValue {
  accountId?: string;
  projectId?: string;
  levelId?: string;
}

interface FilterDropdownProps {
  accountId?: string;
  projectId?: string;
  levelId?: string;
  onChange: (value: FilterValue) => void;
}

interface SelectOption {
  id: string;
  name: string;
}

interface ProjectLevel {
  id: string;
  name: string;
}

interface ProjectDetail {
  levels?: ProjectLevel[];
}

function SimpleSelect({
  value,
  onValueChange,
  placeholder,
  options,
  disabled,
}: {
  value: string;
  onValueChange: (v: string) => void;
  placeholder: string;
  options: SelectOption[];
  disabled?: boolean;
}) {
  return (
    <Select.Root value={value} onValueChange={onValueChange} disabled={disabled}>
      <Select.Trigger className="inline-flex items-center gap-2 px-3 py-2 rounded-lg border border-gray-200 dark:border-gray-700 bg-card text-body-md min-w-36 focus:outline-none focus:ring-2 focus:ring-primary-400 disabled:opacity-50">
        <Select.Value placeholder={placeholder} />
        <ChevronDown size={14} className="ms-auto opacity-50" />
      </Select.Trigger>
      <Select.Portal>
        <Select.Content className="bg-card rounded-lg shadow-lg border border-gray-200 dark:border-gray-700 z-[var(--z-overlay)]">
          <Select.Viewport className="p-1">
            <Select.Item value="" className="px-3 py-2 rounded text-body-sm cursor-pointer hover:bg-primary-50 dark:hover:bg-primary-900 focus:outline-none">
              <Select.ItemText>{placeholder}</Select.ItemText>
            </Select.Item>
            {options.map((opt) => (
              <Select.Item
                key={opt.id}
                value={opt.id}
                className="px-3 py-2 rounded text-body-sm cursor-pointer hover:bg-primary-50 dark:hover:bg-primary-900 focus:outline-none"
              >
                <Select.ItemText>{opt.name}</Select.ItemText>
              </Select.Item>
            ))}
          </Select.Viewport>
        </Select.Content>
      </Select.Portal>
    </Select.Root>
  );
}

export default function FilterDropdown({
  accountId = '',
  projectId = '',
  levelId = '',
  onChange,
}: FilterDropdownProps) {
  const [accounts, setAccounts] = useState<SelectOption[]>([]);
  const [projects, setProjects] = useState<SelectOption[]>([]);
  const [levels, setLevels] = useState<SelectOption[]>([]);

  useEffect(() => {
    fetch('/api/v1.0/accounts')
      .then((r) => r.json())
      .then((data: SelectOption[]) => setAccounts(Array.isArray(data) ? data : []))
      .catch(() => setAccounts([]));
  }, []);

  useEffect(() => {
    if (!accountId) { setProjects([]); return; }
    fetch(`/api/v1.0/projects/accounts/${accountId}`)
      .then((r) => r.json())
      .then((data: SelectOption[]) => setProjects(Array.isArray(data) ? data : []))
      .catch(() => setProjects([]));
  }, [accountId]);

  useEffect(() => {
    if (!projectId) { setLevels([]); return; }
    fetch(`/api/v1.0/projects/${projectId}`)
      .then((r) => r.json())
      .then((data: ProjectDetail) => setLevels(Array.isArray(data.levels) ? data.levels : []))
      .catch(() => setLevels([]));
  }, [projectId]);

  return (
    <div className="flex flex-wrap items-center gap-2">
      <SimpleSelect
        value={accountId}
        onValueChange={(v) => onChange({ accountId: v, projectId: '', levelId: '' })}
        placeholder="All accounts"
        options={accounts}
      />
      <SimpleSelect
        value={projectId}
        onValueChange={(v) => onChange({ accountId, projectId: v, levelId: '' })}
        placeholder="All projects"
        options={projects}
        disabled={!accountId}
      />
      <SimpleSelect
        value={levelId}
        onValueChange={(v) => onChange({ accountId, projectId, levelId: v })}
        placeholder="All levels"
        options={levels}
        disabled={!projectId}
      />
    </div>
  );
}
