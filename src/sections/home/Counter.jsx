const COUNTER_ROWS = [
  [
    { target: 500, suffix: '+', label: 'Clients supported' },
    { target: 10, suffix: '+', label: 'Years of experience' },
    { target: 11, suffix: '+', label: 'Healing modalities' },
  ],
  [
    { target: 200, suffix: '+', label: 'Workshops, webinars & trainings' },
    { text: '1:1', label: 'Personalised healing & coaching' },
    { target: 5, label: 'Languages for comfortable connection' },
  ],
];

export function CounterGrid({ className = '' }) {
  return (
    <div className={`counter-grid ${className}`.trim()}>
      {COUNTER_ROWS.map((row, rowIndex) => (
        <div className="counter-row" key={rowIndex}>
          <div className="row g-0 align-items-center">
            {row.map((item, colIndex) => (
              <div className={`col-12 col-md-4 counter-col counter-col-${colIndex + 1}`} key={item.label}>
                <div className="counter-item text-center">
                  <div className="counter-number">
                    {item.text ? (
                      <span className="counter-count">{item.text}</span>
                    ) : (
                      <span className="counter-count" data-target={item.target}>
                        {item.target}
                      </span>
                    )}
                    {item.suffix && (
                      <>
                        {' '}
                        <span className="counter-suffix">{item.suffix}</span>
                      </>
                    )}
                  </div>
                  <p className="counter-label text-center">{item.label}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

export default function Counter() {
  return (
    <section className="counter-section" id="counter" aria-label={"SS Healing Rays Impact & Experience"}>
      <div className="container counter-container">
        <CounterGrid />
      </div>
    </section>
  );
}
