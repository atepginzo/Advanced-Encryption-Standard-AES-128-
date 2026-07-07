export default function SummaryPanel() {
  const items = [
    { label: 'Block Size', value: '128-bit (16 bytes)' },
    { label: 'Key Length', value: '128-bit (16 bytes)' },
    { label: 'Rounds', value: '10 + Initial Round' },
    { label: 'Mode', value: 'ECB Single Block' },
    { label: 'State Format', value: '4x4 Byte Matrix' },
    { label: 'Padding', value: 'Zero Padding' },
  ];

  return (
    <div className="panel">
      <div className="panel__title">
        <span className="panel__title-icon" style={{ background: 'var(--color-navy)' }}>i</span>
        Algorithm Summary
      </div>
      <div className="summary-panel">
        {items.map(item => (
          <div key={item.label} className="summary-item">
            <div className="summary-item__label">{item.label}</div>
            <div className="summary-item__value">{item.value}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
