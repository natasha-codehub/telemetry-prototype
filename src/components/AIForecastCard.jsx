import { useState } from 'react';
import { computeDaysToEmpty } from '../data/tanks';

const SYSTEM_PROMPT =
  'You are a gas delivery forecasting engine. Given tank telemetry data, output a JSON object with: daysToEmpty (number), thresholdType (model-driven or conservative-manual), reasoning (2 sentences), dispatchRecommendation (string or null). Respond only with JSON, no markdown.';

export default function AIForecastCard({ tank }) {
  const [state, setState] = useState('idle'); // idle | loading | done | error
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');

  const formulaDays = computeDaysToEmpty(tank);

  async function runForecast() {
    setState('loading');
    setError('');
    const payload = {
      fillPercent: tank.fillPercent,
      maxCapacity: tank.maxCapacity,
      dailyUsage: tank.dailyUsage,
      leadDays: tank.leadDays,
      dataRich: tank.dataRich,
      weather: tank.weather,
    };

    try {
      const res = await fetch('https://api.anthropic.com/v1/messages', {
        method: 'POST',
        headers: {
          'x-api-key': import.meta.env.VITE_ANTHROPIC_API_KEY,
          'anthropic-version': '2023-06-01',
          'anthropic-dangerous-direct-browser-access': 'true',
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          model: 'claude-sonnet-4-20250514',
          max_tokens: 300,
          system: SYSTEM_PROMPT,
          messages: [{ role: 'user', content: JSON.stringify(payload) }],
        }),
      });

      if (!res.ok) {
        const body = await res.text();
        throw new Error(`API error ${res.status}: ${body}`);
      }

      const data = await res.json();
      const text = data.content?.[0]?.text ?? '';
      const parsed = JSON.parse(text);
      setResult(parsed);
      setState('done');
    } catch (err) {
      setError(err.message);
      setState('error');
    }
  }

  const thresholdBadge = (type) => {
    const cls = type === 'model-driven' ? 'badge-ok' : 'badge-warning';
    return <span className={`badge ${cls}`}>{type}</span>;
  };

  return (
    <div className="card ai-card">
      <div className="card__header">
        <span className="card__title">AI Forecast</span>
        {state !== 'loading' && (
          <button className="btn btn-primary" onClick={runForecast}>
            {state === 'idle' ? '🤖 Run AI Forecast' : '🔄 Re-run'}
          </button>
        )}
      </div>

      {/* Always show formula-computed baseline */}
      <div style={{ marginBottom: 12 }}>
        <div style={{ fontSize: '0.78rem', color: 'var(--color-text-muted)', textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: 4 }}>
          Formula Baseline
        </div>
        <div className="ai-stat-row">
          <span className="ai-stat-number">{formulaDays}</span>
          <span className="ai-stat-unit">days to empty (est.)</span>
        </div>
      </div>

      {state === 'idle' && (
        <div className="ai-placeholder">
          <div style={{ fontSize: '2rem' }}>🤖</div>
          <p style={{ fontSize: '0.85rem' }}>Click "Run AI Forecast" to get an AI-powered delivery recommendation.</p>
        </div>
      )}

      {state === 'loading' && (
        <div className="ai-placeholder">
          <div className="spinner" />
          <p style={{ fontSize: '0.85rem' }}>Analyzing telemetry data…</p>
        </div>
      )}

      {state === 'error' && (
        <div className="ai-error">
          <strong>Error:</strong> {error}
          <br />
          <button className="btn btn-outline" style={{ marginTop: 8 }} onClick={runForecast}>Retry</button>
        </div>
      )}

      {state === 'done' && result && (
        <div className="ai-result">
          <div>
            <div style={{ fontSize: '0.78rem', color: 'var(--color-text-muted)', textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: 4 }}>
              AI Estimate
            </div>
            <div className="ai-stat-row">
              <span className="ai-stat-number">{result.daysToEmpty}</span>
              <span className="ai-stat-unit">days to empty</span>
              {result.thresholdType && thresholdBadge(result.thresholdType)}
            </div>
          </div>

          {result.reasoning && (
            <div className="ai-reasoning">{result.reasoning}</div>
          )}

          {result.dispatchRecommendation && (
            <div>
              <div style={{ fontSize: '0.78rem', color: 'var(--color-text-muted)', textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: 4 }}>
                Dispatch Recommendation
              </div>
              <div className="ai-dispatch">📦 {result.dispatchRecommendation}</div>
            </div>
          )}

          {result.dispatchRecommendation === null && (
            <div style={{ fontSize: '0.85rem', color: 'var(--color-success)' }}>
              ✓ No immediate dispatch required.
            </div>
          )}
        </div>
      )}
    </div>
  );
}
