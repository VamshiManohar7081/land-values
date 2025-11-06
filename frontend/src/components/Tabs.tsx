import { ReactNode } from 'react';

export type TabItem = {
  key: string;
  label: string;
  content: ReactNode;
};

type Props = {
  items: TabItem[];
  activeKey: string;
  onChange: (key: string) => void;
};

export default function Tabs({ items, activeKey, onChange }: Props) {
  return (
    <div className="tabs">
      <div className="tab-list" role="tablist">
        {items.map((it) => (
          <button
            key={it.key}
            role="tab"
            aria-selected={activeKey === it.key}
            className={`tab ${activeKey === it.key ? 'active' : ''}`}
            onClick={() => onChange(it.key)}
          >
            {it.label}
          </button>
        ))}
      </div>
      <div className="tab-panel" role="tabpanel">
        {items.find((i) => i.key === activeKey)?.content}
      </div>
    </div>
  );
}


