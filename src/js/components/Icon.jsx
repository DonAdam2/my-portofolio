const STROKE_PROPS = {
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 2,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
};

const FILL_PROPS = { fill: 'currentColor' };

const icons = {
  sun: {
    props: STROKE_PROPS,
    content: (
      <>
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
      </>
    ),
  },
  moon: {
    props: STROKE_PROPS,
    content: <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />,
  },
  arrow: { props: STROKE_PROPS, content: <path d="M5 12h14M13 6l6 6-6 6" /> },
  chevron: { props: STROKE_PROPS, content: <path d="m6 9 6 6 6-6" /> },
  external: { props: STROKE_PROPS, content: <path d="M7 17 17 7M8 7h9v9" /> },
  copy: {
    props: STROKE_PROPS,
    content: (
      <>
        <rect x="9" y="9" width="12" height="12" rx="2" />
        <path d="M5 15H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v1" />
      </>
    ),
  },
  download: { props: STROKE_PROPS, content: <path d="M12 4v12M6 12l6 6 6-6M5 21h14" /> },
  mail: {
    props: STROKE_PROPS,
    content: (
      <>
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <path d="m3 7 9 6 9-6" />
      </>
    ),
  },
  check: {
    props: { ...STROKE_PROPS, strokeWidth: 2.4 },
    content: <path d="M5 12.5l4.5 4.5L19 7.5" />,
  },
  spark: {
    props: STROKE_PROPS,
    content: (
      <>
        <path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z" />
        <path d="M19 17l.7 1.8L21.5 19.5l-1.8.7L19 22l-.7-1.8-1.8-.7 1.8-.7z" />
      </>
    ),
  },
  code: { props: STROKE_PROPS, content: <path d="m8 7-5 5 5 5M16 7l5 5-5 5M14 4l-4 16" /> },
  layers: {
    props: STROKE_PROPS,
    content: (
      <>
        <path d="m12 3 9 5-9 5-9-5 9-5z" />
        <path d="m3 13 9 5 9-5" />
      </>
    ),
  },
  shield: {
    props: STROKE_PROPS,
    content: (
      <>
        <path d="M12 3l8 3v6c0 4.4-3.4 8.3-8 9-4.6-.7-8-4.6-8-9V6l8-3z" />
        <path d="m9 12 2 2 4-4" />
      </>
    ),
  },
  tool: {
    props: STROKE_PROPS,
    content: (
      <path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.6 2.6-2.4-.6-.6-2.4z" />
    ),
  },
  brain: {
    props: STROKE_PROPS,
    content: (
      <>
        <path d="M9 4a3 3 0 0 0-3 3 3 3 0 0 0-2 5 3 3 0 0 0 2 5 3 3 0 0 0 6 1V5a3 3 0 0 0-3-1z" />
        <path d="M15 4a3 3 0 0 1 3 3 3 3 0 0 1 2 5 3 3 0 0 1-2 5 3 3 0 0 1-6 1" />
      </>
    ),
  },
  globe: {
    props: STROKE_PROPS,
    content: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18" />
      </>
    ),
  },
  star: {
    props: FILL_PROPS,
    content: (
      <path d="m12 2.8 2.9 5.9 6.5.9-4.7 4.6 1.1 6.5L12 17.6l-5.8 3.1 1.1-6.5L2.6 9.6l6.5-.9z" />
    ),
  },
  linkedin: {
    props: FILL_PROPS,
    content: (
      <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9.5h4V21H3zM9.5 9.5h3.8v1.6h.1c.5-1 1.8-2 3.8-2 4 0 4.8 2.6 4.8 6V21h-4v-5.3c0-1.3 0-2.9-1.8-2.9s-2 1.4-2 2.8V21h-4z" />
    ),
  },
  github: {
    props: FILL_PROPS,
    content: (
      <path d="M12 2a10 10 0 0 0-3.2 19.5c.5.1.7-.2.7-.5v-1.8c-2.8.6-3.4-1.2-3.4-1.2-.5-1.2-1.1-1.5-1.1-1.5-.9-.6.1-.6.1-.6 1 .1 1.5 1 1.5 1 .9 1.5 2.4 1.1 2.9.8.1-.7.4-1.1.6-1.3-2.2-.3-4.6-1.1-4.6-5a3.9 3.9 0 0 1 1-2.7c-.1-.3-.5-1.3.1-2.7 0 0 .9-.3 2.8 1a9.6 9.6 0 0 1 5 0c1.9-1.3 2.8-1 2.8-1 .6 1.4.2 2.4.1 2.7a3.9 3.9 0 0 1 1 2.7c0 3.9-2.4 4.7-4.6 5 .4.3.7.9.7 1.9V21c0 .3.2.6.7.5A10 10 0 0 0 12 2z" />
    ),
  },
  codepen: {
    props: { fill: 'none', stroke: 'currentColor', strokeWidth: 2, strokeLinejoin: 'round' },
    content: (
      <>
        <path d="M12 2 22 8.5v7L12 22 2 15.5v-7z" />
        <path d="M12 22v-6.5M22 8.5l-10 7-10-7M2 15.5l10-7 10 7M12 2v6.5" />
      </>
    ),
  },
  stackOverflow: {
    props: FILL_PROPS,
    content: (
      <>
        <path d="M17.4 21.6V15.4h2.1v8.3H3.1v-8.3h2.1v6.2z" />
        <path d="m7.4 14.8 9.9 2.1.4-2-9.9-2.1-.4 2zm1.3-4.8 9.2 4.3.9-1.9-9.2-4.3-.9 1.9zm2.6-4.5 7.8 6.5 1.3-1.6-7.8-6.5-1.3 1.6zM16.3.7l-1.6 1.2 6.1 8.1 1.6-1.2L16.3.7zM7.2 19.6h10.1v-2H7.2v2z" />
      </>
    ),
  },
  googlePlay: {
    props: FILL_PROPS,
    content: (
      <path d="M22.02 13.3 18.1 15.52l-3.52-3.5 3.54-3.52 3.9 2.2a1.49 1.49 0 0 1 0 2.6zM1.34.92c-.07.17-.11.37-.11.57v21.02c0 .22.04.42.12.6L12.5 12 1.34.92zm12.2 10.07 3.26-3.24L3.45.2A1.47 1.47 0 0 0 2.5.02l11.04 10.97zm0 2.06-11 10.94c.3.04.61-.02.9-.19l13.33-7.54-3.23-3.21z" />
    ),
  },
};

const Icon = ({ name, className }) => {
  const { props, content } = icons[name];

  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" focusable="false" {...props}>
      {content}
    </svg>
  );
};

export default Icon;
