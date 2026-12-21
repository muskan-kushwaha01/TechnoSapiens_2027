import { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import './ShiromEventDialog.css';

// Owned by the Events section; the shared EventModal remains unchanged.
export default function ShiromEventDialog({ event, onClose, isInCart = false, onAddToCart, onOpenCart, onRegister }) {
  const dialog = useRef(null);
  const closeButton = useRef(null);

  useEffect(() => {
    const previousFocus = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeButton.current?.focus();
    const onKeyDown = (e) => {
      if (e.key === 'Escape') { e.preventDefault(); onClose(); }
      if (e.key !== 'Tab') return;
      const items = [...dialog.current.querySelectorAll('button, a[href], summary, [tabindex="0"]')].filter(el => el.getClientRects().length);
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last?.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first?.focus(); }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = previousOverflow;
      previousFocus?.focus();
    };
  }, [onClose]);

  return createPortal(
    <div className="se-dialog-backdrop" onClick={e => { if (e.target === e.currentTarget) onClose(); }}>
      <div className="se-dialog" ref={dialog} role="dialog" aria-modal="true" aria-labelledby="se-dialog-title">
        <div className="se-dialog-top"><span>{event.categoryLabel}</span><button ref={closeButton} type="button" onClick={onClose} aria-label="Close event details">×</button></div>
        <div className="se-dialog-content">
          <header className="se-dialog-intro"><p className="se-dialog-eyebrow">THE COMPETITIONS / TECHNOSAPIENS 2027</p><h2 id="se-dialog-title">{event.name.replaceAll('_', ' ')}</h2><p>{event.shortDescription}</p></header>
          <dl className="se-dialog-facts">
            <div><dt>Date</dt><dd>{event.date}</dd></div>
            <div><dt>Participation</dt><dd>{event.teamSize.toLowerCase().includes('individual') ? 'Individual' : 'Team'}</dd></div>
          </dl>
          {event.tracks?.length > 0 && <section className="se-dialog-tracks"><h3>What you'll take on</h3><ul>{event.tracks.map(track => <li key={track}>{track}</li>)}</ul></section>}
          <div className="se-dialog-more">
            <details><summary>Eligibility & rules<span aria-hidden="true">+</span></summary><div className="se-dialog-detail-content"><p>{event.eligibility}</p><ol>{event.rules?.map(rule => <li key={rule}>{rule}</li>)}</ol></div></details>
            {event.prizesBreakdown?.length > 0 && <details><summary>Prizes & rewards<span aria-hidden="true">+</span></summary><ul className="se-dialog-rewards">{event.prizesBreakdown.map(prize => <li key={prize.position}><div><strong>{prize.position}</strong><span>{prize.perk}</span></div><b>{prize.amount.replace('INR ', '₹')}</b></li>)}</ul></details>}
          </div>
        </div>
        <footer className="se-dialog-footer">
          <p>{event.status}<span>{event.seatsRemaining}</span></p>
          <button
            type="button"
            onClick={() => {
              if (isInCart) {
                onOpenCart?.();
              } else if (onAddToCart) {
                onAddToCart(event);
              } else {
                onRegister?.(event);
              }
            }}
          >
            {isInCart ? 'View Cart ✓' : onAddToCart ? 'Add to Cart' : 'Register for this event'}
          </button>
        </footer>
      </div>
    </div>, document.body
  );
}
