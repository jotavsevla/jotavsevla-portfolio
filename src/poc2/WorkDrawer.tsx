import { useEffect, useRef } from 'react';
import type { Poc2WorkItem } from '../i18n/types';

export type WorkItem = Poc2WorkItem;

interface WorkDrawerProps {
  work: WorkItem | null;
  onClose: () => void;
  labelClose: string;
  labelStack: string;
  labelSource: string;
  labelYear: string;
  labelHighlights: string;
  labelLinks: string;
}

export function WorkDrawer({
  work,
  onClose,
  labelClose,
  labelStack,
  labelSource,
  labelYear,
  labelHighlights,
  labelLinks,
}: WorkDrawerProps) {
  const open = work !== null;
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    closeButtonRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [open, onClose]);

  return (
    <div className={`work-drawer ${open ? 'work-drawer--open' : ''}`} aria-hidden={!open}>
      <div className="work-drawer__backdrop" onClick={onClose} />
      <aside
        className="work-drawer__panel"
        role="dialog"
        aria-modal="true"
        aria-labelledby="work-drawer-title"
      >
        {work && (
          <>
            <header className="work-drawer__head">
              <span className="work-drawer__num">{work.year}</span>
              <button
                ref={closeButtonRef}
                type="button"
                className="work-drawer__close"
                onClick={onClose}
                aria-label={labelClose}
              >
                {labelClose} <span aria-hidden="true">×</span>
              </button>
            </header>

            <h2 id="work-drawer-title" className="work-drawer__title">
              {work.title}
            </h2>

            <p className="work-drawer__kind">{work.kind}</p>

            <dl className="work-drawer__meta">
              <div>
                <dt>{labelStack}</dt>
                <dd>{work.stack}</dd>
              </div>
              <div>
                <dt>{labelSource}</dt>
                <dd>{work.source}</dd>
              </div>
              <div>
                <dt>{labelYear}</dt>
                <dd>{work.year}</dd>
              </div>
            </dl>

            {work.bullets.length > 0 ? (
              <section className="work-drawer__section" aria-labelledby="work-drawer-highlights">
                <h3 id="work-drawer-highlights">{labelHighlights}</h3>
                <ul className="work-drawer__highlights">
                  {work.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}
                </ul>
              </section>
            ) : null}

            <section className="work-drawer__section" aria-labelledby="work-drawer-links">
              <h3 id="work-drawer-links">{labelLinks}</h3>
              <div className="work-drawer__links">
                {work.links.map((link, index) => (
                  <a
                    className={index === 0 ? 'work-drawer__cta' : 'work-drawer__cta work-drawer__cta--secondary'}
                    href={link.url}
                    target="_blank"
                    rel="noreferrer"
                    key={link.url}
                  >
                    {link.label} <span aria-hidden="true">↗</span>
                  </a>
                ))}
              </div>
            </section>
          </>
        )}
      </aside>
    </div>
  );
}
