import { useMemo, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { downloadElementScreenshot } from '../utils/screenshot';
import { convert, ConversionResult, UnitKey } from '../utils/conversions';

const unitLabels: Record<UnitKey, (t: (k: string) => string) => string> = {
  acre: (t) => t('acres'),
  guntha: (t) => t('guntha'),
  gajam: (t) => t('gajam'),
  sqft: (t) => t('sqft'),
};

export default function Calculator() {
  const { t } = useTranslation();
  const [activeUnit, setActiveUnit] = useState<UnitKey>('acre');
  const [inputValue, setInputValue] = useState<string>('');
  const [result, setResult] = useState<ConversionResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const cardRef = useRef<HTMLDivElement>(null);

  const canCalculate = useMemo(() => {
    const v = parseFloat(inputValue);
    return !Number.isNaN(v) && v >= 0;
  }, [inputValue]);

  function compute() {
    if (!canCalculate) {
      setResult(null);
      return;
    }
    setLoading(true);
    setError(null);
    try {
      const value = parseFloat(inputValue);
      const data = convert(value, activeUnit);
      setResult(data);
    } catch (e: any) {
      setError(e?.message ?? 'Error');
    } finally {
      setLoading(false);
    }
  }

  function onScreenshot() {
    if (cardRef.current) {
      downloadElementScreenshot(cardRef.current, 'land-calculation.png');
    }
  }

  function onReset() {
    setActiveUnit('acre');
    setInputValue('');
    setResult(null);
    setError(null);
  }

  return (
    <div className="calculator">
      <div className="card" ref={cardRef}>
        <h1 className="title">{t('title')}</h1>
        <p className="subtitle">{t('subtitle')}</p>

        <div className="inputs">
          <div className="unit-select">
            <label>{t('unit')}</label>
            <select value={activeUnit} onChange={(e) => setActiveUnit(e.target.value as UnitKey)}>
              <option value="acre">{unitLabels.acre(t)}</option>
              <option value="guntha">{unitLabels.guntha(t)}</option>
              <option value="gajam">{unitLabels.gajam(t)}</option>
              <option value="sqft">{unitLabels.sqft(t)}</option>
            </select>
          </div>

          <div className="value-input">
            <label>{t('value')}</label>
            <input
              type="number"
              min={0}
              step="any"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyDown={(e) => { if (e.key === 'Enter') compute(); }}
              placeholder="0"
            />
          </div>
        </div>

        <div className="actions-top">
          <button className="btn-secondary" onClick={compute} disabled={!canCalculate}>Enter</button>
          <button className="btn-secondary" onClick={onReset}>Reset</button>
        </div>

        <div className="results">
          {loading && <div className="loading">...</div>}
          {error && <div className="error">{error}</div>}
          {result && (
            <div className="grid">
              <div className="cell">
                <div className="label">{unitLabels.acre(t)}</div>
                <div className="value">{result.acres.toLocaleString(undefined, { maximumFractionDigits: 6 })}</div>
              </div>
              <div className="cell">
                <div className="label">{unitLabels.guntha(t)}</div>
                <div className="value">{result.guntha.toLocaleString(undefined, { maximumFractionDigits: 6 })}</div>
              </div>
              <div className="cell">
                <div className="label">{unitLabels.gajam(t)}</div>
                <div className="value">{result.gajam.toLocaleString(undefined, { maximumFractionDigits: 6 })}</div>
              </div>
              <div className="cell">
                <div className="label">{unitLabels.sqft(t)}</div>
                <div className="value">{result.squareFeet.toLocaleString(undefined, { maximumFractionDigits: 0 })}</div>
              </div>
            </div>
          )}
        </div>

        <div className="actions">
          <button onClick={onScreenshot}>{t('screenshot')}</button>
        </div>

        <div className="formulas">
          <h3>{t('formulas')}</h3>
          <ul>
            <li>{t('f1')}</li>
            <li>{t('f2')}</li>
            <li>{t('f3')}</li>
            <li>{t('f4')}</li>
          </ul>
        </div>
      </div>
    </div>
  );
}


