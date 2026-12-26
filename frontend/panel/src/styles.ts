import { css } from "lit";

export const dbPanelStyles = css`
  .db-stack {
    display: flex;
    flex-direction: column;
    gap: var(--space-4, 16px);
  }

  .db-kpi-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
    gap: var(--space-3, 12px);
  }

  .db-kpi-card {
    background: var(--ha-ui-glass-bg, var(--surface));
    border: 1px solid var(--ha-ui-glass-border, var(--border));
    border-radius: var(--radius-lg, 14px);
    padding: var(--space-3, 12px) var(--space-4, 16px);
    display: flex;
    flex-direction: column;
    gap: 4px;
  }

  .db-kpi-label {
    font-size: 0.72rem;
    font-weight: 600;
    letter-spacing: 0.04em;
    text-transform: uppercase;
    color: var(--muted);
  }

  .db-kpi-value {
    font-size: 1.55rem;
    font-weight: 700;
    font-variant-numeric: tabular-nums;
    color: var(--text);
    line-height: 1.15;
  }

  .db-kpi-value.ok {
    color: var(--pos);
  }

  .db-kpi-value.warn {
    color: var(--warn);
  }

  .db-kpi-value.err {
    color: var(--neg);
  }

  .db-kpi-sub {
    font-size: 0.76rem;
    color: var(--muted);
    font-variant-numeric: tabular-nums;
  }

  .db-toolbar {
    display: flex;
    flex-wrap: wrap;
    gap: var(--space-2, 8px);
    align-items: center;
    justify-content: space-between;
  }

  .db-actions {
    display: flex;
    flex-wrap: wrap;
    gap: var(--space-2, 8px);
    align-items: center;
  }

  .db-btn {
    appearance: none;
    border: 1px solid var(--ha-ui-glass-border, var(--border));
    background: var(--surface-2, var(--surface));
    color: var(--text, var(--primary-text-color));
    border-radius: var(--radius-md, 10px);
    padding: 8px 14px;
    font-size: 0.82rem;
    font-weight: 600;
    cursor: pointer;
    transition: background 150ms ease, border-color 150ms ease;
    display: inline-flex;
    align-items: center;
    gap: 6px;
  }

  .db-btn:hover {
    border-color: var(--accent);
    background: var(--surface-2, var(--card));
  }

  .db-btn.primary {
    background: var(--accent);
    color: var(--accent-ink, var(--bg));
    border-color: var(--accent);
  }

  .db-btn.primary:hover {
    filter: brightness(1.06);
  }

  .db-btn:focus-visible {
    outline: 2px solid var(--accent);
    outline-offset: 2px;
  }

  .db-select,
  .db-input {
    border: 1px solid var(--border);
    background: var(--surface, var(--card));
    color: var(--text);
    border-radius: var(--radius-md, 10px);
    padding: 7px 11px;
    font-size: 0.82rem;
    font-family: inherit;
  }

  .db-select:focus-visible,
  .db-input:focus-visible {
    outline: 2px solid var(--accent);
    outline-offset: 2px;
  }

  @media (prefers-reduced-motion: reduce) {
    .db-btn {
      transition: none;
    }
  }

  .db-input-offset {
    width: 78px;
    font-family: var(--mono, monospace);
    font-variant-numeric: tabular-nums;
    text-align: center;
  }

  .db-grid-two {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
    gap: var(--space-3, 12px);
  }

  .db-section-title {
    font-size: 0.78rem;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.05em;
    color: var(--muted);
    margin: 0 0 var(--space-2, 8px);
  }

  .db-chart-box {
    display: flex;
    flex-direction: column;
    gap: var(--space-2, 8px);
  }

  .db-spark-wrap {
    width: 100%;
    overflow: hidden;
  }

  .db-table-wrap {
    overflow-x: auto;
    -webkit-overflow-scrolling: touch;
  }

  .db-board {
    width: 100%;
    border-collapse: collapse;
    font-size: 0.86rem;
  }

  .db-board th {
    text-align: left;
    font-size: 0.72rem;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.04em;
    color: var(--muted);
    padding: 8px 10px;
    border-bottom: 1px solid var(--border);
  }

  .db-board th.right,
  .db-board td.right {
    text-align: right;
  }

  .db-board td {
    padding: 10px;
    border-bottom: 1px solid var(--border);
    vertical-align: middle;
  }

  .db-board tr.cancelled td {
    opacity: 0.55;
    text-decoration: line-through;
  }

  .db-line-badge {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    min-width: 54px;
    padding: 3px 8px;
    border-radius: 6px;
    font-size: 0.76rem;
    font-weight: 700;
    font-family: var(--mono, monospace);
    background: var(--surface-2, var(--border));
    color: var(--text);
  }

  .db-line-badge.ice {
    background: rgba(239, 68, 68, 0.18);
    border: 1px solid rgba(239, 68, 68, 0.45);
    color: var(--neg, var(--text));
  }

  .db-line-badge.re {
    background: rgba(59, 130, 246, 0.18);
    border: 1px solid rgba(59, 130, 246, 0.45);
    color: var(--accent, var(--text));
  }

  .db-line-badge.sbahn {
    background: rgba(16, 185, 129, 0.18);
    border: 1px solid rgba(16, 185, 129, 0.45);
    color: var(--pos, var(--text));
  }

  .db-dest {
    font-weight: 600;
    color: var(--text);
  }

  .db-via {
    display: block;
    font-size: 0.74rem;
    color: var(--muted);
    margin-top: 2px;
  }

  .db-platform {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    min-width: 30px;
    height: 26px;
    padding: 0 6px;
    border: 1px solid var(--border);
    border-radius: 6px;
    font-weight: 700;
    font-family: var(--mono, monospace);
    font-variant-numeric: tabular-nums;
  }

  .db-time {
    font-family: var(--mono, monospace);
    font-variant-numeric: tabular-nums;
    font-weight: 700;
    color: var(--text);
  }

  .db-delay {
    font-family: var(--mono, monospace);
    font-variant-numeric: tabular-nums;
    font-size: 0.76rem;
    font-weight: 700;
    margin-left: 6px;
  }

  .db-delay.ok {
    color: var(--pos);
  }

  .db-delay.warn {
    color: var(--warn);
  }

  .db-delay.err {
    color: var(--neg);
  }

  .db-diag-list {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
    gap: var(--space-2, 8px);
  }

  .db-diag-item {
    border: 1px solid var(--border);
    border-radius: var(--radius-md, 10px);
    padding: 10px 12px;
    background: var(--surface, var(--card));
    display: flex;
    flex-direction: column;
    gap: 4px;
  }

  .db-diag-head {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
  }

  .db-diag-name {
    font-size: 0.82rem;
    font-weight: 600;
    color: var(--text);
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .db-diag-meta {
    font-size: 0.74rem;
    color: var(--muted);
    font-variant-numeric: tabular-nums;
  }
`;
