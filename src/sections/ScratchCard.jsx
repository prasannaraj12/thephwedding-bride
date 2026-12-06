import React from 'react';
import AnimatedSection from '../animations/AnimatedSection';

export default function ScratchCard() {
  return (
    <AnimatedSection className="section-block muhurtham-floating-section" id="scratchSection">
      <div className="muhurtham-floating-container text-center">
        <div className="family-note-panel">
          {/* 1. Top Lotus Line Divider */}
          <div className="std-top-rosette-line" aria-hidden="true">
            <span className="std-line-segment" />
            <svg className="std-center-rosette" viewBox="0 0 32 20" fill="none">
              <g fill="#A66816">
                <path d="M 16 2 C 14.8 5.5, 14.8 11.5, 16 15 C 17.2 11.5, 17.2 5.5, 16 2 Z" />
                <path d="M 15 5 C 12 8, 10.5 12, 13 15.5 C 14.5 12.5, 15 9, 15 5 Z" />
                <path d="M 17 5 C 20 8, 21.5 12, 19 15.5 C 17.5 12.5, 17 9, 17 5 Z" />
                <path d="M 13 9 C 9 11, 7 14, 10.5 16.5 C 12.5 14.5, 13.5 12, 13 9 Z" />
                <path d="M 19 9 C 23 11, 25 14, 21.5 16.5 C 19.5 14.5, 18.5 12, 19 9 Z" />
                <path d="M 11 16.5 C 14 18, 18 18, 21 16.5 C 19 17.2, 13 17.2, 11 16.5 Z" />
              </g>
            </svg>
            <span className="std-line-segment" />
          </div>

          {/* 2. Eyebrow & Section Heading with Flanking Gold Lines */}
          <p className="family-note-eyebrow">FROM THE BRIDE&apos;S FATHER</p>

          <div className="std-title-row family-note-title-row">
            <span className="std-flank-line" aria-hidden="true" />
            <h2 className="std-main-heading family-note-heading">A Heartfelt Invitation</h2>
            <span className="std-flank-line" aria-hidden="true" />
          </div>

          {/* Delicate Diamond Divider */}
          <div className="std-subtitle-diamond-line family-note-divider" aria-hidden="true">
            <span className="std-sub-flank-line" />
            <span className="std-center-diamond">◆</span>
            <span className="std-sub-flank-line" />
          </div>

          {/* 3. Personal invitation from the bride's father */}
          <div className="family-note-body">
            <p className="family-note-paragraph">
              With immense joy and happiness, I cordially invite you and your family to grace the
              wedding celebrations of my beloved daughter, Harshini, with Prithvi&nbsp;Raj.
            </p>
            <p className="family-note-paragraph">
              Your gracious presence and blessings will make this special occasion even more
              memorable for our family.
            </p>
            <p className="family-note-paragraph">
              We warmly look forward to celebrating this beautiful occasion with you.
            </p>

            <div className="family-note-closing">
              <p className="family-note-signoff">With warm regards,</p>
              <p className="family-note-signature">M. Muthukumar</p>
            </div>
          </div>
        </div>
      </div>
    </AnimatedSection>
  );
}
