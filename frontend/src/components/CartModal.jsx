import React from 'react';
import './participant/ParticipantPortal.css';

export default function CartModal({
  items = [],
  onClose,
  onRemoveItem,
  onClearCart,
  onProceedToRegister,
  onBrowseEvents,
}) {
  return (
    <div className="ts-participant-backdrop" onClick={onClose}>
      <div
        className="ts-participant-modal ts-cart-modal"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-labelledby="ts-cart-title"
      >
        <div className="ts-participant-header">
          <div className="ts-participant-header-left">
            <span id="ts-cart-title" className="ts-participant-title">
              EVENT CART
            </span>
            <span className="ts-participant-badge-red">
              {items.length} SELECTED
            </span>
          </div>
          <button
            type="button"
            className="ts-auth-close-btn"
            onClick={onClose}
            aria-label="Close event cart"
          >
            ✕
          </button>
        </div>

        {items.length === 0 ? (
          <div className="ts-cart-empty">
            <div className="ts-cart-empty-icon" aria-hidden="true">
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="9" cy="21" r="1" />
                <circle cx="20" cy="21" r="1" />
                <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
              </svg>
            </div>
            <h3 className="ts-cart-empty-title">Your Event Cart Is Empty</h3>
            <p className="ts-cart-empty-desc">
              Tap &ldquo;Add to Cart&rdquo; on any competition card to collect events and register together.
            </p>
            <button
              type="button"
              className="ts-btn-manga-primary"
              onClick={onBrowseEvents}
            >
              BROWSE COMPETITIONS →
            </button>
          </div>
        ) : (
          <>
            <div className="ts-cart-list">
              {items.map((ev) => (
                <div key={ev.id} className="ts-cart-item">
                  <div className="ts-cart-item-info">
                    <div className="ts-cart-item-badges">
                      <span className="ts-participant-badge-black">{ev.code}</span>
                      <span className="ts-cart-item-cat">{ev.categoryLabel}</span>
                    </div>
                    <h4 className="ts-cart-item-title">
                      {ev.name.replaceAll('_', ' ')}
                    </h4>
                    <p className="ts-cart-item-meta">
                      {ev.date} · {ev.teamSize}
                    </p>
                  </div>
                  <button
                    type="button"
                    className="ts-cart-remove-btn"
                    onClick={() => onRemoveItem?.(ev.id)}
                    aria-label={`Remove ${ev.name.replaceAll('_', ' ')} from cart`}
                    title="Remove from cart"
                  >
                    ✕
                  </button>
                </div>
              ))}
            </div>

            <div className="ts-cart-summary-bar">
              <span>
                {items.length} {items.length === 1 ? 'Competition' : 'Competitions'} Ready
              </span>
              <span className="ts-cart-free-tag">₹0 FREE ENTRY</span>
            </div>

            <div className="ts-form-actions">
              <button
                type="button"
                className="ts-btn-manga-secondary"
                onClick={onClearCart}
              >
                CLEAR CART
              </button>
              <button
                type="button"
                className="ts-btn-manga-primary"
                onClick={onProceedToRegister}
              >
                REGISTER ({items.length}) →
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
