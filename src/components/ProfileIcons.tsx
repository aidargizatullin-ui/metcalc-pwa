import React from 'react';
import { ProfileType } from '../types/metal';

export const ProfileIcon: React.FC<{ type: ProfileType; className?: string }> = ({
  type,
  className = 'w-5 h-5',
}) => {
  switch (type) {
    case 'rebar':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={className}>
          <circle cx="12" cy="12" r="7" />
          <path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6l1.4 1.4M17 17l1.4 1.4M18.4 5.6L17 7M7 17l-1.4 1.4" />
        </svg>
      );
    case 'pipe':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={className}>
          <circle cx="12" cy="12" r="8" />
          <circle cx="12" cy="12" r="4.5" />
        </svg>
      );
    case 'angle':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={className}>
          <path d="M5 4h4v11h11v4H5V4z" />
        </svg>
      );
    case 'beam':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={className}>
          <path d="M5 4h14v3.5h-5.2v9H19V20H5v-3.5h5.2v-9H5V4z" />
        </svg>
      );
    case 'channel':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={className}>
          <path d="M6 4h12v3.5h-8.5v9H18V20H6V4z" />
        </svg>
      );
    case 'strip':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={className}>
          <rect x="3" y="8.5" width="18" height="7" rx="1" />
        </svg>
      );
    case 'sheet':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={className}>
          <path d="M3 15l6-8h12l-6 8H3z" />
          <path d="M3 15v2.5h12l6-8V7" />
        </svg>
      );
    case 'square':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={className}>
          <rect x="5" y="5" width="14" height="14" rx="1" />
        </svg>
      );
    case 'round':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={className}>
          <circle cx="12" cy="12" r="8" fill="currentColor" fillOpacity="0.15" />
        </svg>
      );
  }
};

export const ProfileDiagram: React.FC<{ type: ProfileType; subtype: string }> = ({
  type,
  subtype,
}) => {
  return (
    <svg
      viewBox="0 0 180 120"
      className="w-full max-w-[200px] h-[110px] text-teal-700 select-none"
      fill="none"
    >
      {type === 'rebar' && (
        <>
          <circle cx="90" cy="60" r="34" fill="#ccfbf1" stroke="#0f766e" strokeWidth="2.5" />
          <circle cx="90" cy="60" r="28" stroke="#0f766e" strokeWidth="1.5" strokeDasharray="5 4" />
          <line x1="48" y1="60" x2="132" y2="60" stroke="#475569" strokeWidth="1" strokeDasharray="3 2" />
          <text x="90" y="18" textAnchor="middle" fill="#0f172a" fontSize="13" fontWeight="600">
            Ø D
          </text>
          <line x1="56" y1="22" x2="124" y2="22" stroke="#0f172a" strokeWidth="1.2" />
        </>
      )}

      {type === 'pipe' && subtype === 'round' && (
        <>
          <circle cx="90" cy="62" r="36" fill="#ccfbf1" stroke="#0f766e" strokeWidth="2.5" />
          <circle cx="90" cy="62" r="25" fill="#ffffff" stroke="#0f766e" strokeWidth="2" />
          <line x1="54" y1="18" x2="126" y2="18" stroke="#0f172a" strokeWidth="1.2" />
          <text x="90" y="14" textAnchor="middle" fill="#0f172a" fontSize="12" fontWeight="600">
            D
          </text>
          <line x1="115" y1="62" x2="126" y2="62" stroke="#e11d48" strokeWidth="2" />
          <text x="134" y="66" fill="#e11d48" fontSize="12" fontWeight="700">
            S
          </text>
        </>
      )}

      {type === 'pipe' && (subtype === 'square' || subtype === 'rectangle') && (
        <>
          <rect
            x={subtype === 'square' ? 56 : 44}
            y="28"
            width={subtype === 'square' ? 68 : 92}
            height="68"
            rx="4"
            fill="#ccfbf1"
            stroke="#0f766e"
            strokeWidth="2.5"
          />
          <rect
            x={subtype === 'square' ? 66 : 54}
            y="38"
            width={subtype === 'square' ? 48 : 72}
            height="48"
            rx="2"
            fill="#ffffff"
            stroke="#0f766e"
            strokeWidth="2"
          />
          <text x="90" y="20" textAnchor="middle" fill="#0f172a" fontSize="12" fontWeight="600">
            {subtype === 'square' ? 'A' : 'B'}
          </text>
          <text x={subtype === 'square' ? 44 : 32} y="66" textAnchor="middle" fill="#0f172a" fontSize="12" fontWeight="600">
            A
          </text>
          <text x={subtype === 'square' ? 136 : 148} y="66" fill="#e11d48" fontSize="12" fontWeight="700">
            S
          </text>
        </>
      )}

      {type === 'angle' && (
        <>
          <path
            d={
              subtype === 'equal'
                ? 'M55 24 H69 V84 H129 V98 H55 Z'
                : 'M55 20 H69 V84 H116 V98 H55 Z'
            }
            fill="#ccfbf1"
            stroke="#0f766e"
            strokeWidth="2.5"
          />
          <text x="42" y="62" textAnchor="middle" fill="#0f172a" fontSize="12" fontWeight="600">
            A
          </text>
          <text x="92" y="114" textAnchor="middle" fill="#0f172a" fontSize="12" fontWeight="600">
            {subtype === 'equal' ? 'A' : 'B'}
          </text>
          <text x="80" y="42" fill="#e11d48" fontSize="12" fontWeight="700">
            S
          </text>
        </>
      )}

      {type === 'beam' && (
        <>
          {subtype === 'i-beam' ? (
            <path
              d="M54 22 H126 V34 H97 V86 H126 V98 H54 V86 H83 V34 H54 Z"
              fill="#ccfbf1"
              stroke="#0f766e"
              strokeWidth="2.5"
            />
          ) : (
            <path
              d="M54 22 H126 V36 H97 V98 H83 V36 H54 Z"
              fill="#ccfbf1"
              stroke="#0f766e"
              strokeWidth="2.5"
            />
          )}
          <text x="90" y="15" textAnchor="middle" fill="#0f172a" fontSize="12" fontWeight="600">
            B
          </text>
          <text x="40" y="64" textAnchor="middle" fill="#0f172a" fontSize="12" fontWeight="600">
            H
          </text>
          <text x="108" y="64" fill="#e11d48" fontSize="12" fontWeight="700">
            S
          </text>
          <text x="134" y="32" fill="#0284c7" fontSize="12" fontWeight="700">
            T
          </text>
        </>
      )}

      {type === 'channel' && (
        <>
          <path
            d={
              subtype === 'equal'
                ? 'M58 22 H122 V34 H72 V86 H122 V98 H58 Z'
                : 'M58 22 H124 V34 H72 V86 H106 V98 H58 Z'
            }
            fill="#ccfbf1"
            stroke="#0f766e"
            strokeWidth="2.5"
          />
          <text x="92" y="15" textAnchor="middle" fill="#0f172a" fontSize="12" fontWeight="600">
            B
          </text>
          <text x="44" y="64" textAnchor="middle" fill="#0f172a" fontSize="12" fontWeight="600">
            H
          </text>
          {subtype === 'unequal' && (
            <text x="84" y="114" textAnchor="middle" fill="#0f172a" fontSize="12" fontWeight="600">
              A
            </text>
          )}
          <text x="82" y="64" fill="#e11d48" fontSize="12" fontWeight="700">
            S
          </text>
        </>
      )}

      {type === 'strip' && (
        <>
          <rect x="36" y="48" width="108" height="24" rx="2" fill="#ccfbf1" stroke="#0f766e" strokeWidth="2.5" />
          <text x="90" y="40" textAnchor="middle" fill="#0f172a" fontSize="12" fontWeight="600">
            B (ширина)
          </text>
          <text x="156" y="64" fill="#e11d48" fontSize="12" fontWeight="700">
            A
          </text>
        </>
      )}

      {type === 'sheet' && (
        <>
          <path d="M30 78 L58 38 H150 L122 78 Z" fill="#ccfbf1" stroke="#0f766e" strokeWidth="2.5" />
          <path d="M30 78 V88 H122 L150 48 V38" stroke="#0f766e" strokeWidth="2" fill="#99f6e4" />
          <text x="104" y="31" textAnchor="middle" fill="#0f172a" fontSize="12" fontWeight="600">
            A (ширина)
          </text>
          <text x="18" y="87" fill="#e11d48" fontSize="12" fontWeight="700">
            S
          </text>
        </>
      )}

      {type === 'square' && (
        <>
          <rect x="56" y="26" width="68" height="68" rx="3" fill="#ccfbf1" stroke="#0f766e" strokeWidth="2.5" />
          <text x="90" y="19" textAnchor="middle" fill="#0f172a" fontSize="12" fontWeight="600">
            A
          </text>
          <text x="42" y="64" textAnchor="middle" fill="#0f172a" fontSize="12" fontWeight="600">
            A
          </text>
        </>
      )}

      {type === 'round' && (
        <>
          <circle cx="90" cy="62" r="34" fill="#ccfbf1" stroke="#0f766e" strokeWidth="2.5" />
          <line x1="56" y1="20" x2="124" y2="20" stroke="#0f172a" strokeWidth="1.2" />
          <text x="90" y="15" textAnchor="middle" fill="#0f172a" fontSize="12" fontWeight="600">
            Ø D
          </text>
        </>
      )}
    </svg>
  );
};
