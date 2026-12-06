import React, { useEffect, useRef, useState } from 'react';
import { useInView } from 'framer-motion';
import { PlaqueFrame, PlaquePaper, RevealedInvitation } from './PlaqueLayers';
import { SHAPES } from './plaque';
import './scratch.css';

function useMedia(query) {
  const [matches, setMatches] = useState(() => window.matchMedia(query).matches);
  useEffect(() => {
    const mq = window.matchMedia(query);
    const onChange = () => setMatches(mq.matches);
    onChange();
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, [query]);
  return matches;
}

/**
 * The invitation plaque, shown already revealed: same paper, border, flowers and
 * details as the original scratch card, without the scratch-to-reveal step.
 */
export default function ScratchReveal({ event }) {
  const shape = useMedia('(max-width: 600px)') ? SHAPES.phone : SHAPES.wide;
  const cardRef = useRef(null);
  const onScreen = useInView(cardRef, { amount: 0.4 });

  return (
    <div className="sc-wrap">
      <div
        ref={cardRef}
        className={`sc-card sc-card--${shape.key}${onScreen ? ' is-on-screen' : ''}`}
        style={{ aspectRatio: `${shape.w} / ${shape.h}` }}
        data-status="done"
      >
        <PlaquePaper shape={shape} />
        <RevealedInvitation event={event} revealed still />
        <PlaqueFrame shape={shape} />
      </div>
    </div>
  );
}
