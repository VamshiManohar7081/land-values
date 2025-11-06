import { useMemo, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { convert, UnitKey } from '../utils/conversions';
import { downloadElementScreenshot } from '../utils/screenshot';

type Member = { id: string; name: string; amount: string };

export default function LandPalu() {
  const { t } = useTranslation();
  const rootRef = useRef<HTMLDivElement>(null);
  const [landValue, setLandValue] = useState<string>('');
  const [landUnit, setLandUnit] = useState<UnitKey>('acre');
  const [members, setMembers] = useState<Member[]>([
    { id: cryptoRandom(), name: '', amount: '' }
  ]);
  const [computed, setComputed] = useState(false);

  const totals = useMemo(() => {
    const totalInvested = members.reduce((s, m) => s + parseNum(m.amount), 0);
    const v = parseNum(landValue);
    const allUnits = convert(v, landUnit);
    return {
      totalInvested,
      totalSqFt: allUnits.squareFeet,
      allUnits
    };
  }, [members, landValue, landUnit]);

  const rows = useMemo(() => {
    const invested = totals.totalInvested || 0;
    return members.map((m) => {
      const amt = parseNum(m.amount);
      const ratio = invested > 0 ? amt / invested : 0;
      const shareSqFt = ratio * totals.totalSqFt;
      const shareUnits = convert(shareSqFt, 'sqft');
      return {
        id: m.id,
        name: m.name || t('lp_member'),
        ratio,
        share: shareUnits
      };
    });
  }, [members, totals, t]);

  function addMember() {
    setMembers((cur) => [...cur, { id: cryptoRandom(), name: '', amount: '' }]);
    setComputed(false);
  }

  function removeMember(id: string) {
    setMembers((cur) => (cur.length > 1 ? cur.filter((m) => m.id !== id) : cur));
    setComputed(false);
  }

  function updateMember(id: string, field: 'name' | 'amount', value: string) {
    setMembers((cur) => cur.map((m) => (m.id === id ? { ...m, [field]: value } : m)));
    setComputed(false);
  }

  function compute() { setComputed(true); }
  function resetAll() {
    setLandValue(''); setLandUnit('acre'); setMembers([{ id: cryptoRandom(), name: '', amount: '' }]); setComputed(false);
  }

  function onScreenshot() {
    if (rootRef.current) {
      downloadElementScreenshot(rootRef.current, 'land-palu.png');
    }
  }

  const canCompute = totals.totalInvested > 0 && parseNum(landValue) > 0;

  return (
    <div className="land-palu" ref={rootRef}>
      <div className="inputs" style={{ marginBottom: 12 }}>
        <div>
          <label>{t('lp_total_land')}</label>
          <input type="number" min={0} step="any" value={landValue} onChange={(e) => setLandValue(e.target.value)} onKeyDown={(e) => { if (e.key === 'Enter' && canCompute) compute(); }} placeholder="0" />
        </div>
        <div>
          <label>{t('unit')}</label>
          <select value={landUnit} onChange={(e) => { setLandUnit(e.target.value as UnitKey); setComputed(false); }}>
            <option value="acre">{t('acres')}</option>
            <option value="guntha">{t('guntha')}</option>
            <option value="gajam">{t('gajam')}</option>
            <option value="sqft">{t('sqft')}</option>
          </select>
        </div>
      </div>

      <div className="card" style={{ marginBottom: 12 }}>
        <div className="title" style={{ marginBottom: 12 }}>{t('mp_members')}</div>
        <div className="member-list" style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          {members.map((m) => (
            <div key={m.id} className="member-row">
              <input type="text" placeholder={t('mp_name')} value={m.name} onChange={(e) => updateMember(m.id, 'name', e.target.value)} onKeyDown={(e) => { if (e.key === 'Enter' && canCompute) compute(); }} />
              <input type="number" min={0} step="any" placeholder={t('mp_amount')} value={m.amount} onChange={(e) => updateMember(m.id, 'amount', e.target.value)} onKeyDown={(e) => { if (e.key === 'Enter' && canCompute) compute(); }} />
              <button className="btn-secondary" onClick={() => removeMember(m.id)}>{t('mp_remove')}</button>
            </div>
          ))}
          <div>
            <button className="btn-secondary" onClick={addMember}>{t('mp_add')}</button>
          </div>
        </div>
      </div>

      <div className="actions-top">
        <button className="btn-secondary" onClick={compute} disabled={!canCompute}>Enter</button>
        <button className="btn-secondary" onClick={resetAll}>Reset</button>
      </div>

      {computed && (
        <div className="card">
          <div className="title" style={{ marginBottom: 8 }}>{t('lp_summary')}</div>
          <div className="grid">
            {rows.map((r) => (
              <div key={r.id} className="cell">
                <div className="label">{r.name} ({(r.ratio * 100).toFixed(2)}%)</div>
                <div className="value">{t('acres')}: {fmt6(r.share.acres)}</div>
                <div className="value">{t('guntha')}: {fmt6(r.share.guntha)}</div>
                <div className="value">{t('gajam')}: {fmt6(r.share.gajam)}</div>
                <div className="value">{t('sqft')}: {fmt0(r.share.squareFeet)}</div>
              </div>
            ))}
          </div>
        </div>
      )}
      <div className="actions">
        <button onClick={onScreenshot}>{t('screenshot')}</button>
      </div>
    </div>
  );
}

function parseNum(s: string): number { const n = parseFloat(s); return Number.isNaN(n) ? 0 : n; }
function fmt6(n: number): string { return n.toLocaleString('en-IN', { maximumFractionDigits: 6 }); }
function fmt0(n: number): string { return Math.round(n).toLocaleString('en-IN', { maximumFractionDigits: 0 }); }
function cryptoRandom(): string {
  if (typeof crypto !== 'undefined' && 'randomUUID' in crypto) {
    // @ts-ignore
    return crypto.randomUUID();
  }
  return Math.random().toString(36).slice(2);
}


