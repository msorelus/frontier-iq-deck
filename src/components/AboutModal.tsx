import { useEffect, useRef } from 'react';

interface AboutModalProps {
  open: boolean;
  onClose: () => void;
}

export function AboutModal({ open, onClose }: AboutModalProps) {
  const ref = useRef<HTMLDialogElement | null>(null);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) {
      dialog.showModal();
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  return (
    <dialog
      ref={ref}
      id="about"
      className="about"
      aria-labelledby="about-title"
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClick={(e) => {
        if (e.target === ref.current) onClose();
      }}
    >
      <div className="about-in">
        <h3 id="about-title">About this interactive deck</h3>
        <p>
          This spatial architecture deck is an independent educational recreation and performance-optimized
          edition of the Microsoft IQ interactive guide (originally compiled by Microsoft employee{' '}
          <b>@jondobrzeniecki</b> from public Microsoft Ignite 2026 sources). It is not an official
          Microsoft publication.
        </p>
        <p>
          <b>Performance &amp; UX upgrades in this build:</b> Interruptible FLIP semantic-zoom camera (zero
          dropped clicks), GPU-composited Bezier Canvas particle streaming (zero SMIL animations, zero{' '}
          <code>blur(90px)</code> paint thrash), live interactive micro-explorations inside all 9 detail
          diagrams, and a <kbd>K</kbd> command palette indexing all 82 Ignite 2026 cited updates.
        </p>
        <p>
          <b>Current as of December 10, 2026.</b> Features, pricing, licensing, and availability change
          often and vary by region, plan, and agreement. Always check the linked Microsoft sources before
          making architectural or purchasing decisions.
        </p>
        <p>
          <b>Trademarks.</b> Microsoft, Azure, Copilot, Microsoft 365, Microsoft Fabric, Power BI,
          Microsoft Foundry, Dynamics 365, GitHub, and other Microsoft names and logos are trademarks of
          the Microsoft group of companies (see the{' '}
          <a
            href="https://www.microsoft.com/en-us/legal/intellectualproperty/trademarks"
            target="_blank"
            rel="noopener noreferrer"
          >
            Microsoft Trademark and Brand Guidelines
          </a>
          ). Third-party names are mentioned for identification only.
        </p>
        <form method="dialog" onSubmit={(e) => { e.preventDefault(); onClose(); }}>
          <button className="tour-btn primary" type="submit">
            Close
          </button>
        </form>
      </div>
    </dialog>
  );
}
