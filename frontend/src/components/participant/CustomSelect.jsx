import React, { useEffect, useRef, useState } from 'react';

export default function CustomSelect({
  id,
  value,
  onChange,
  options = [],
  placeholder = 'Select an option',
  className = '',
  hasError = false,
  ariaLabel,
}) {
  const [isOpen, setIsOpen] = useState(false);
  const [dropUp, setDropUp] = useState(false);
  const wrapRef = useRef(null);
  const triggerRef = useRef(null);

  const selectedOption = options.find((opt) => opt.value === value);

  useEffect(() => {
    if (!isOpen) return;

    const handlePointerDown = (e) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target)) {
        setIsOpen(false);
      }
    };

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        setIsOpen(false);
        triggerRef.current?.focus();
      }
    };

    document.addEventListener('pointerdown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('pointerdown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen]);

  const toggleMenu = () => {
    if (!isOpen && triggerRef.current) {
      const rect = triggerRef.current.getBoundingClientRect();
      const modalEl = triggerRef.current.closest('.ts-participant-modal');
      const bottomLimit = modalEl
        ? modalEl.getBoundingClientRect().bottom
        : window.innerHeight;
      const topLimit = modalEl
        ? modalEl.getBoundingClientRect().top
        : 0;
      const spaceBelow = bottomLimit - rect.bottom;
      const spaceAbove = rect.top - topLimit;
      setDropUp(spaceBelow < 180 && spaceAbove > spaceBelow);
    }
    setIsOpen((prev) => !prev);
  };

  const handleSelect = (nextVal) => {
    onChange(nextVal);
    setIsOpen(false);
    triggerRef.current?.focus();
  };

  const handleTriggerKeyDown = (e) => {
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault();
      if (!isOpen) {
        toggleMenu();
        return;
      }
      if (!options.length) return;
      const currentIdx = options.findIndex((opt) => opt.value === value);
      const step = e.key === 'ArrowDown' ? 1 : -1;
      const nextIdx =
        currentIdx === -1
          ? 0
          : (currentIdx + step + options.length) % options.length;
      onChange(options[nextIdx].value);
    }
  };

  return (
    <div className={`ts-custom-select-wrap${isOpen ? ' is-open' : ''}`} ref={wrapRef}>
      <button
        id={id}
        ref={triggerRef}
        type="button"
        className={`${className} ts-custom-select-trigger${isOpen ? ' is-open' : ''}${hasError ? ' is-error' : ''}${!selectedOption ? ' is-placeholder' : ''}`}
        aria-label={ariaLabel || placeholder}
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        onClick={toggleMenu}
        onKeyDown={handleTriggerKeyDown}
      >
        <span className="ts-custom-select-value">
          {selectedOption ? selectedOption.label : placeholder}
        </span>
        <svg
          className="ts-custom-select-chevron"
          width="14"
          height="14"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <polyline points="6 9 12 15 18 9" />
        </svg>
      </button>

      {isOpen && (
        <div
          role="listbox"
          aria-label={ariaLabel || placeholder}
          className={`ts-custom-select-menu${dropUp ? ' is-dropup' : ''}`}
        >
          {options.map((opt) => {
            const isSelected = opt.value === value;
            return (
              <button
                key={opt.value}
                type="button"
                role="option"
                aria-selected={isSelected}
                className={`ts-custom-select-option${isSelected ? ' is-selected' : ''}`}
                onClick={() => handleSelect(opt.value)}
              >
                <span>{opt.label}</span>
                {isSelected && (
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                )}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
