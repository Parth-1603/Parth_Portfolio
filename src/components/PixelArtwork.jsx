import React from 'react';

/* Crisp 8x8 pixel avatar mark matching the floating nav style */
export function PixelAvatar({ className = 'w-6 h-6' }) {
  return (
    <svg
      viewBox="0 0 8 8"
      className={className}
      shapeRendering="crispEdges"
      aria-hidden="true"
    >
      {/* Hair */}
      <rect x="2" y="0" width="4" height="1" fill="#1c2431" />
      <rect x="1" y="1" width="6" height="1" fill="#1c2431" />
      <rect x="1" y="2" width="1" height="2" fill="#1c2431" />
      <rect x="6" y="2" width="1" height="1" fill="#1c2431" />
      {/* Face */}
      <rect x="2" y="2" width="4" height="3" fill="#e6b892" />
      <rect x="2" y="3" width="1" height="1" fill="#1c2431" />
      <rect x="5" y="3" width="1" height="1" fill="#1c2431" />
      <rect x="3" y="4" width="2" height="1" fill="#c98e6b" />
      {/* Shirt */}
      <rect x="2" y="5" width="4" height="3" fill="#f5f1e4" />
      <rect x="1" y="6" width="1" height="2" fill="#f5f1e4" />
      <rect x="6" y="6" width="1" height="2" fill="#f5f1e4" />
      <rect x="3" y="5" width="2" height="1" fill="#6b911e" />
    </svg>
  );
}

/* Crisp pixel-style schematic previews for featured projects */
export function ProjectSchematic({ scheme }) {
  if (scheme === 'spark') {
    return (
      <div className="schematic-box schematic-gold">
        <div className="schematic-tag">spark emr · xgboost · qwen 2.5</div>
        <svg viewBox="0 0 420 230" fill="none" className="schematic-svg" aria-hidden="true">
          <g stroke="#1c2431" strokeOpacity="0.1" strokeWidth="1">
            <line x1="0" y1="58" x2="420" y2="58" />
            <line x1="0" y1="115" x2="420" y2="115" />
            <line x1="0" y1="172" x2="420" y2="172" />
          </g>
          {/* S3 / Spark EMR */}
          <rect x="20" y="64" width="102" height="100" fill="#f5f1e4" stroke="#1c2431" strokeWidth="3" />
          <rect x="20" y="64" width="102" height="22" fill="#1c2431" />
          <text x="71" y="79" textAnchor="middle" fill="#f5f1e4" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
            AWS EMR/S3
          </text>
          <text x="71" y="114" textAnchor="middle" fill="#1c2431" fontSize="13" fontFamily="JetBrains Mono, monospace" fontWeight="700">
            5M+
          </text>
          <text x="71" y="132" textAnchor="middle" fill="#4b5465" fontSize="8.5" fontFamily="JetBrains Mono, monospace">
            SPARK ROWS
          </text>
          <rect x="34" y="142" width="74" height="10" fill="#ffb547" stroke="#1c2431" strokeWidth="2" />

          <line className="flow-line" x1="122" y1="114" x2="152" y2="114" stroke="#1c2431" strokeWidth="3" strokeDasharray="6 4" />

          {/* XGBoost */}
          <rect x="152" y="46" width="114" height="136" fill="#f5f1e4" stroke="#1c2431" strokeWidth="3" />
          <rect x="152" y="46" width="114" height="22" fill="#6b911e" stroke="#1c2431" strokeWidth="3" />
          <text x="209" y="61" textAnchor="middle" fill="#f5f1e4" fontSize="9.5" fontFamily="JetBrains Mono, monospace" fontWeight="600">
            XGBOOST
          </text>
          <text x="209" y="100" textAnchor="middle" fill="#1c2431" fontSize="16" fontFamily="JetBrains Mono, monospace" fontWeight="700">
            94.2%
          </text>
          <text x="209" y="118" textAnchor="middle" fill="#4b5465" fontSize="8.5" fontFamily="JetBrains Mono, monospace">
            BTC ACCURACY
          </text>
          <polyline
            points="166,160 182,148 196,154 214,136 230,142 250,126"
            stroke="#1c2431"
            strokeWidth="3"
            fill="none"
          />

          <line className="flow-line" x1="266" y1="114" x2="296" y2="114" stroke="#1c2431" strokeWidth="3" strokeDasharray="6 4" />

          {/* FastAPI + Groq Qwen 2.5 */}
          <rect x="296" y="64" width="104" height="100" fill="#8cc8f5" stroke="#1c2431" strokeWidth="3" />
          <text x="348" y="96" textAnchor="middle" fill="#1c2431" fontSize="10.5" fontFamily="JetBrains Mono, monospace" fontWeight="700">
            FASTAPI
          </text>
          <text x="348" y="114" textAnchor="middle" fill="#1c2431" fontSize="9" fontFamily="JetBrains Mono, monospace">
            + REACT UI
          </text>
          <rect x="310" y="126" width="76" height="24" fill="#f5f1e4" stroke="#1c2431" strokeWidth="2" />
          <text x="348" y="142" textAnchor="middle" fill="#1c2431" fontSize="8.5" fontFamily="JetBrains Mono, monospace" fontWeight="600">
            QWEN 2.5
          </text>
        </svg>
      </div>
    );
  }

  if (scheme === 'k8s') {
    return (
      <div className="schematic-box schematic-sky">
        <div className="schematic-tag">k8s + groq llama 3.3</div>
        <svg viewBox="0 0 420 230" fill="none" className="schematic-svg" aria-hidden="true">
          <g stroke="#1c2431" strokeOpacity="0.1" strokeWidth="1">
            <line x1="0" y1="58" x2="420" y2="58" />
            <line x1="0" y1="115" x2="420" y2="115" />
            <line x1="0" y1="172" x2="420" y2="172" />
          </g>
          {/* React UI */}
          <rect x="24" y="66" width="90" height="96" fill="#f5f1e4" stroke="#1c2431" strokeWidth="3" />
          <rect x="24" y="66" width="90" height="18" fill="#1c2431" />
          <rect x="34" y="96" width="46" height="8" fill="#6b911e" />
          <rect x="34" y="112" width="66" height="6" fill="#1c2431" fillOpacity="0.25" />
          <rect x="34" y="124" width="54" height="6" fill="#1c2431" fillOpacity="0.25" />
          <rect x="34" y="138" width="38" height="12" fill="#8cc8f5" stroke="#1c2431" strokeWidth="2" />
          <text x="69" y="182" textAnchor="middle" fill="#1c2431" fontSize="11" fontFamily="JetBrains Mono, monospace" fontWeight="500">
            REACT
          </text>

          {/* Arrow */}
          <line className="flow-line" x1="114" y1="114" x2="150" y2="114" stroke="#1c2431" strokeWidth="3" strokeDasharray="6 4" />

          {/* API + K8S */}
          <rect x="150" y="42" width="118" height="64" fill="#f5f1e4" stroke="#1c2431" strokeWidth="3" />
          <text x="209" y="72" textAnchor="middle" fill="#1c2431" fontSize="11" fontFamily="JetBrains Mono, monospace" fontWeight="600">
            FLASK / FASTAPI
          </text>
          <text x="209" y="90" textAnchor="middle" fill="#4b5465" fontSize="9" fontFamily="JetBrains Mono, monospace">
            GH ACTIONS CI/CD
          </text>

          <line x1="209" y1="106" x2="209" y2="128" stroke="#1c2431" strokeWidth="3" />

          <rect x="150" y="128" width="118" height="66" fill="#f5f1e4" stroke="#1c2431" strokeWidth="3" />
          <rect x="166" y="142" width="22" height="22" fill="#8cc8f5" stroke="#1c2431" strokeWidth="2" />
          <rect x="198" y="142" width="22" height="22" fill="#8cc8f5" stroke="#1c2431" strokeWidth="2" />
          <rect x="230" y="142" width="22" height="22" fill="#6b911e" stroke="#1c2431" strokeWidth="2" />
          <text x="209" y="182" textAnchor="middle" fill="#1c2431" fontSize="10" fontFamily="JetBrains Mono, monospace" fontWeight="500">
            K8S · AWS
          </text>

          {/* Arrow to Groq */}
          <line className="flow-line" x1="268" y1="114" x2="304" y2="114" stroke="#1c2431" strokeWidth="3" strokeDasharray="6 4" />

          {/* Llama 3.3 */}
          <rect x="304" y="66" width="94" height="96" fill="#ffb547" stroke="#1c2431" strokeWidth="3" />
          <rect x="333" y="84" width="36" height="36" fill="#f5f1e4" stroke="#1c2431" strokeWidth="3" />
          <rect x="345" y="96" width="12" height="12" fill="#1c2431" />
          <text x="351" y="138" textAnchor="middle" fill="#1c2431" fontSize="11" fontFamily="JetBrains Mono, monospace" fontWeight="600">
            LLAMA 3.3
          </text>
          <text x="351" y="152" textAnchor="middle" fill="#1c2431" fontSize="8.5" fontFamily="JetBrains Mono, monospace">
            LOG INSIGHTS
          </text>
        </svg>
      </div>
    );
  }

  if (scheme === 'sandbox') {
    return (
      <div className="schematic-box schematic-dusk">
        <div className="schematic-tag">split-screen sandbox</div>
        <svg viewBox="0 0 420 230" fill="none" className="schematic-svg" aria-hidden="true">
          <rect x="20" y="28" width="380" height="174" fill="#f5f1e4" stroke="#1c2431" strokeWidth="3" strokeDasharray="8 5" />
          {/* Attacker pane */}
          <rect x="36" y="48" width="164" height="134" fill="#ebe5d1" stroke="#1c2431" strokeWidth="3" />
          <rect x="36" y="48" width="164" height="24" fill="#f08a6f" stroke="#1c2431" strokeWidth="3" />
          <text x="118" y="64" textAnchor="middle" fill="#1c2431" fontSize="10" fontFamily="JetBrains Mono, monospace" fontWeight="600">
            ATTACKER
          </text>
          <rect x="50" y="88" width="110" height="8" fill="#1c2431" />
          <rect x="50" y="104" width="84" height="6" fill="#4b5465" fillOpacity="0.6" />
          <rect x="50" y="118" width="128" height="6" fill="#4b5465" fillOpacity="0.6" />
          <rect x="50" y="142" width="90" height="22" fill="#1c2431" />
          <text x="95" y="157" textAnchor="middle" fill="#f5f1e4" fontSize="9" fontFamily="JetBrains Mono, monospace">
            SQLMAP LAB
          </text>

          {/* Divider */}
          <line x1="200" y1="115" x2="220" y2="115" stroke="#1c2431" strokeWidth="4" />

          {/* Victim pane */}
          <rect x="220" y="48" width="164" height="134" fill="#ebe5d1" stroke="#1c2431" strokeWidth="3" />
          <rect x="220" y="48" width="164" height="24" fill="#8cc8f5" stroke="#1c2431" strokeWidth="3" />
          <text x="302" y="64" textAnchor="middle" fill="#1c2431" fontSize="10" fontFamily="JetBrains Mono, monospace" fontWeight="600">
            VICTIM DB
          </text>
          <rect x="234" y="86" width="136" height="20" fill="#f5f1e4" stroke="#1c2431" strokeWidth="2" />
          <rect className="flow-pulse" x="234" y="106" width="136" height="20" fill="#ffb547" stroke="#1c2431" strokeWidth="2" />
          <rect x="234" y="126" width="136" height="20" fill="#f5f1e4" stroke="#1c2431" strokeWidth="2" />
          <text x="302" y="168" textAnchor="middle" fill="#1c2431" fontSize="9" fontFamily="JetBrains Mono, monospace" fontWeight="600">
            POSTGRESQL
          </text>
        </svg>
      </div>
    );
  }

  return (
    <div className="schematic-box schematic-meadow">
      <div className="schematic-tag">pzt → rectifier → arduino</div>
      <svg viewBox="0 0 420 230" fill="none" className="schematic-svg" aria-hidden="true">
        {/* Step pulse */}
        <polyline
          className="flow-line"
          points="24,120 48,120 62,64 82,174 102,82 120,148 136,120 166,120"
          stroke="#1c2431"
          strokeWidth="3.5"
          strokeDasharray="10 4"
          fill="none"
        />
        <text x="86" y="198" textAnchor="middle" fill="#1c2431" fontSize="10" fontFamily="JetBrains Mono, monospace" fontWeight="600">
          PZT STEP
        </text>

        {/* Rectifier diamond */}
        <polygon points="210,72 254,120 210,168 166,120" fill="#ffb547" stroke="#1c2431" strokeWidth="3" />
        <rect x="198" y="108" width="24" height="24" fill="#f5f1e4" stroke="#1c2431" strokeWidth="2.5" />
        <text x="210" y="198" textAnchor="middle" fill="#1c2431" fontSize="10" fontFamily="JetBrains Mono, monospace" fontWeight="600">
          TP4056
        </text>

        <line x1="254" y1="120" x2="282" y2="120" stroke="#1c2431" strokeWidth="3.5" />

        {/* Arduino + I2C LCD */}
        <rect x="282" y="64" width="114" height="112" fill="#f5f1e4" stroke="#1c2431" strokeWidth="3" />
        <rect x="296" y="80" width="86" height="42" fill="#6b911e" stroke="#1c2431" strokeWidth="3" />
        <text x="339" y="100" textAnchor="middle" fill="#f5f1e4" fontSize="11" fontFamily="JetBrains Mono, monospace" fontWeight="600">
          LIVE V-OUT
        </text>
        <text x="339" y="114" textAnchor="middle" fill="#f5f1e4" fontSize="8.5" fontFamily="JetBrains Mono, monospace">
          16×2 I2C
        </text>
        <text x="339" y="156" textAnchor="middle" fill="#1c2431" fontSize="11" fontFamily="JetBrains Mono, monospace" fontWeight="600">
          ARDUINO
        </text>
      </svg>
    </div>
  );
}
