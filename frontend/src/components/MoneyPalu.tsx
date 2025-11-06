import { useMemo, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { downloadElementScreenshot } from '../utils/screenshot';

type Member = { id: string; name: string; amount: string };

export default function MoneyPalu() {
  const { t } = useTranslation();
  const rootRef = useRef<HTMLDivElement>(null);
  const [buyAmount, setBuyAmount] = useState<string>('');
  const [sellAmount, setSellAmount] = useState<string>('');
  const [members, setMembers] = useState<Member[]>([
    { id: cryptoRandom(), name: '', amount: '' }
  ]);
  const [computed, setComputed] = useState(false);

  const totals = useMemo(() => {
    const buy = parseNum(buyAmount);
    const sell = parseNum(sellAmount);
    const invested = members.reduce((s, m) => s + parseNum(m.amount), 0);
    const profitTotal = sell - buy;
    return { buy, sell, invested, profitTotal };
  }, [buyAmount, sellAmount, members]);

  const rows = useMemo(() => {
    const invested = totals.invested || 0;
    return members.map((m) => {
      const amt = parseNum(m.amount);
      const ratio = invested > 0 ? amt / invested : 0;
      const shareOfSell = ratio * totals.sell;
      const profit = ratio * (totals.sell - totals.buy);
      const roi = amt > 0 ? (profit / amt) * 100 : 0;
      return {
        id: m.id,
        name: m.name || t('mp_member'),
        invested: amt,
        ratio,
        shareOfSell,
        profit,
        roi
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

  function compute() {
    setComputed(true);
  }

  function resetAll() {
    setBuyAmount('');
    setSellAmount('');
    setMembers([{ id: cryptoRandom(), name: '', amount: '' }]);
    setComputed(false);
  }

  function onScreenshot() {
    if (rootRef.current) {
      downloadElementScreenshot(rootRef.current, 'money-palu.png');
    }
  }

  const balance = useMemo(() => {
    if (totals.sell <= 0) return 0;
    return Math.round(totals.sell) - Math.round(totals.invested);
  }, [totals.sell, totals.invested]);

  return (
    <div className="money-palu" ref={rootRef}>
      <div className="inputs" style={{ marginBottom: 12 }}>
        <div>
          <label>{t('mp_buy')}</label>
          <input type="number" min={0} step="any" value={buyAmount} onChange={(e) => setBuyAmount(e.target.value)} onKeyDown={(e) => { if (e.key === 'Enter') compute(); }} placeholder="0" />
        </div>
        <div>
          <label>{t('mp_sell')}</label>
          <input type="number" min={0} step="any" value={sellAmount} onChange={(e) => setSellAmount(e.target.value)} onKeyDown={(e) => { if (e.key === 'Enter') compute(); }} placeholder="0" />
        </div>
      </div>


      <div className="card" style={{ marginBottom: 12 }}>
        <div className="title" style={{ marginBottom: 12 }}>{t('mp_members')}</div>
        <div className="member-list" style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          {members.map((m) => (
            <div key={m.id} className="member-row">
              <input
                type="text"
                placeholder={t('mp_name')}
                value={m.name}
                onChange={(e) => updateMember(m.id, 'name', e.target.value)}
                onKeyDown={(e) => { if (e.key === 'Enter') compute(); }}
              />
              <input
                type="number"
                min={0}
                step="any"
                placeholder={t('mp_amount')}
                value={m.amount}
                onChange={(e) => updateMember(m.id, 'amount', e.target.value)}
                onKeyDown={(e) => { if (e.key === 'Enter') compute(); }}
              />
              <button className="btn-secondary" onClick={() => removeMember(m.id)}>{t('mp_remove')}</button>
            </div>
          ))}
          <div>
            <button className="btn-secondary" onClick={addMember}>{t('mp_add')}</button>
          </div>
          {balance !== 0 && (
            <div style={{ marginTop: 8, color: balance < 0 ? '#cc0000' : undefined }}>
              {balance > 0
                ? `Left balance to allocate: ${fmt0(balance)}`
                : `Over allocated by: ${fmt0(Math.abs(balance))}`}
            </div>
          )}
        </div>
      </div>

      <div className="actions-top">
        <button className="btn-secondary" onClick={compute} disabled={totals.sell <= 0 || totals.buy < 0 || totals.invested <= 0}>Enter</button>
        <button className="btn-secondary" onClick={resetAll}>Reset</button>
      </div>

      {computed && (
        <div className="card">
          <div className="title" style={{ marginBottom: 8 }}>{t('mp_summary')}</div>
          <div className="grid">
            {rows.map((r) => (
              <div key={r.id} className="cell">
                <div className="label">{r.name}</div>
                <div className="value">{t('mp_invested')}: {fmt0(r.invested)}</div>
                <div className="value">{t('mp_share')}: {fmt0(r.shareOfSell)} ({(r.ratio * 100).toFixed(2)}%)</div>
                <div className="value">{r.profit >= 0 ? t('mp_profit') : t('mp_loss')}: {fmt0(r.profit)} ({r.roi.toFixed(2)}%)</div>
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
function fmt0(n: number): string { return Math.round(n).toLocaleString('en-IN', { maximumFractionDigits: 0 }); }
function cryptoRandom(): string {
  if (typeof crypto !== 'undefined' && 'randomUUID' in crypto) {
    // @ts-ignore
    return crypto.randomUUID();
  }
  return Math.random().toString(36).slice(2);
}


