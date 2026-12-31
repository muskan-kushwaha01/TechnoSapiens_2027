import React, { useState, useEffect, useRef, useMemo, useCallback } from 'react';
import { createPortal } from 'react-dom';
import { MEMORY_BOOK_EVENTS } from '../data/galleryData.js';
import collegeMangaSpread from '../assets/gallery/college_manga_spread.jpg';
import collegeMangaPortrait from '../assets/gallery/college_manga_portrait.jpg';
import sakuraTreeLeft from '../assets/gallery/sakura_tree_left.jpg';
import sakuraTreeRight from '../assets/gallery/sakura_tree_right.jpg';
import './GalleryBook.css';

/**
 * =========================================================================
 * TECHNOSAPIENS 2027 — INTERACTIVE JAPANESE MANGA-INSPIRED MEMORY BOOK
 * AIEC @ Institute of Information Technology & Management (IITM)
 *
 * Features:
 * 1. 4 Main Categories + Closing Ceremony Rewards:
 *    - Event Highlights (Opening Ceremony & Inaugural Highlights)
 *    - Skills Show (Dashboard Competition, Performances & Demonstrations)
 *    - Fun Events (Entertainment Activities & Campus Engagement)
 *    - Gaming Arena (Valorant, BGMI & Esports Combat)
 *    - Rewards (Closing Ceremony Rewards & Award Distribution)
 * 2. 14 Gallery Pages total (10–15 pages requirement):
 *    - Every event entry page displays 2 aligned images + Title + Subtitle.
 *    - All 18 existing photos distributed with zero duplicates + placeholder slots.
 * 3. Functional Pagination:
 *    - Previous, Next, and clickable page numbers (1–14) + Welcome return.
 * 4. Reversible Vertical Bookmarks (Desktop) & Horizontal Tabs (Mobile).
 * =========================================================================
 */

/**
 * Normalizes a memory book chapter into 2-photo entry pages regardless of whether
 * the chapter defines `pages` directly or `spreads` (`leftPage` / `rightPage`).
 */
function extractChapterPages(chapter) {
  if (Array.isArray(chapter?.pages)) {
    return chapter.pages;
  }
  const chapterSpreads = Array.isArray(chapter?.spreads) ? chapter.spreads : [];
  const pages = [];

  chapterSpreads.forEach((spread) => {
    const halves = [spread?.leftPage, spread?.rightPage].filter(Boolean);
    const pendingSinglePhotos = [];
    let pendingTitle = '';

    halves.forEach((half) => {
      if (Array.isArray(half.photos) && half.photos.length > 0) {
        const firstNamed = half.photos.find((p) => p?.title)?.title;
        pages.push({
          id: `${spread.id}-${pages.length}`,
          title: half.title || firstNamed || chapter.shortTitle || chapter.name,
          photos: half.photos,
        });
      } else if (half.photo) {
        pendingSinglePhotos.push(half.photo);
        if (!pendingTitle) {
          pendingTitle = half.title || half.photo.title || half.category || '';
        }
      }
    });

    if (pendingSinglePhotos.length > 0) {
      pages.push({
        id: `${spread.id}-intro`,
        title: pendingTitle || chapter.shortTitle || chapter.name,
        photos: pendingSinglePhotos,
      });
    }
  });

  return pages;
}

export default function GalleryBook() {
  const sectionRef = useRef(null);

  // Book opening state: starts strictly CLOSED until visitor clicks/taps cover
  const [isOpen, setIsOpen] = useState(false);
  const [isOpeningAnim, setIsOpeningAnim] = useState(false);

  // Responsive mobile mode: <= 768px uses single-page presentation
  const [isMobile, setIsMobile] = useState(false);

  // Lightbox modal state (Enlarged photo view with fixed close button)
  const [lightboxPhoto, setLightboxPhoto] = useState(null);
  const scrollYRef = useRef(0);

  // Page turn animation state
  const [isTurning, setIsTurning] = useState(false);
  const [turnDirection, setTurnDirection] = useState('next'); // 'next' | 'prev'
  const [turnFromSpreadIndex, setTurnFromSpreadIndex] = useState(0);
  const [turnFromMobilePageIndex, setTurnFromMobilePageIndex] = useState(0);
  const [animKey, setAnimKey] = useState(0);
  const turnTimeoutRef = useRef(null);

  // Broken image fallback tracker
  const [brokenImages, setBrokenImages] = useState({});

  // Flatten all chapter pages with sequential 1-based page numbers (1..14)
  const allEntryPages = useMemo(() => {
    const pages = [];
    let counter = 1;
    MEMORY_BOOK_EVENTS.forEach((chapter) => {
      extractChapterPages(chapter).forEach((page) => {
        pages.push({
          ...page,
          layout: 'event-entry',
          eventId: chapter.id,
          categoryId: chapter.categoryId,
          eventName: chapter.name,
          eventShortName: chapter.shortName || chapter.shortTitle,
          eventNumber: chapter.eventNumber,
          globalPageNum: counter++
        });
      });
    });
    return pages;
  }, []);

  // Compile desktop two-page spreads (Welcome + 14 pages across 7 spreads)
  const spreads = useMemo(() => {
    const list = [
      {
        id: 'welcome-spread',
        eventId: 'welcome',
        eventName: 'WELCOME',
        isWelcome: true,
        leftPage: { layout: 'welcome-left' },
        rightPage: { layout: 'welcome-right' },
        leftPageNum: null,
        rightPageNum: null
      }
    ];

    for (let i = 0; i < allEntryPages.length; i += 2) {
      const leftEntry = allEntryPages[i];
      const rightEntry = allEntryPages[i + 1] || null;

      list.push({
        id: `spread-${leftEntry.id}-${rightEntry ? rightEntry.id : 'end'}`,
        eventId: leftEntry.eventId,
        eventName: leftEntry.eventName,
        isWelcome: false,
        leftPage: leftEntry,
        rightPage: rightEntry || { layout: 'book-end' },
        leftPageNum: leftEntry.globalPageNum,
        rightPageNum: rightEntry ? rightEntry.globalPageNum : null
      });
    }

    return list;
  }, [allEntryPages]);

  // Compile mobile single-page navigation list (Welcome + 14 pages)
  const mobilePages = useMemo(() => {
    const pages = [
      {
        spreadIndex: 0,
        side: 'single',
        pageData: { layout: 'welcome-single' },
        eventId: 'welcome',
        eventName: 'WELCOME',
        isWelcome: true,
        logicalPageNum: null
      }
    ];

    allEntryPages.forEach((entry, idx) => {
      const spreadIdx = 1 + Math.floor(idx / 2);
      const side = idx % 2 === 0 ? 'left' : 'right';
      pages.push({
        spreadIndex: spreadIdx,
        side,
        pageData: entry,
        eventId: entry.eventId,
        eventName: entry.eventName,
        isWelcome: false,
        logicalPageNum: entry.globalPageNum
      });
    });

    return pages;
  }, [allEntryPages]);

  // Precompute spread and mobile page start indices for the full-book view (used by bookmarks)
  const fullBookBookmarks = useMemo(() => {
    const topSlots = ['24px', '122px', '220px', '318px', '416px'];
    const mobileTopSlots = ['20px', '94px', '168px', '242px', '316px'];

    return MEMORY_BOOK_EVENTS.map((chapter, idx) => {
      const firstGlobalIdx = allEntryPages.findIndex((p) => p.eventId === chapter.id);
      const spreadIndex = firstGlobalIdx !== -1 ? 1 + Math.floor(firstGlobalIdx / 2) : -1;
      const mobilePageIndex = firstGlobalIdx !== -1 ? 1 + firstGlobalIdx : -1;

      return {
        id: chapter.id,
        eventIndex: chapter.eventIndex,
        eventNumber: chapter.eventNumber,
        shortTitle: chapter.shortTitle,
        name: chapter.name,
        top: topSlots[idx] || `${24 + idx * 98}px`,
        mobileTop: mobileTopSlots[idx] || `${20 + idx * 74}px`,
        spreadIndex,
        mobilePageIndex
      };
    });
  }, [allEntryPages]);

  // Current desktop spread index and mobile page index
  const [currentSpreadIndex, setCurrentSpreadIndex] = useState(0);
  const [currentMobilePageIndex, setCurrentMobilePageIndex] = useState(0);

  // Synchronous refs to prevent stale closures during rapid consecutive clicks
  const currentSpreadIndexRef = useRef(0);
  const currentMobilePageIndexRef = useRef(0);

  // Active event ID determination
  const activeEventId = useMemo(() => {
    if (isMobile) {
      const page = mobilePages[currentMobilePageIndex] || mobilePages[0];
      return page?.eventId || 'welcome';
    }
    const spread = spreads[currentSpreadIndex] || spreads[0];
    return spread?.eventId || 'welcome';
  }, [isMobile, currentMobilePageIndex, currentSpreadIndex, mobilePages, spreads]);

  // Reversible bookmarks following current reading position
  const isBookmarkOnLeft = useCallback((bm) => {
    if (isMobile) {
      return bm.mobilePageIndex !== -1 && currentMobilePageIndex >= bm.mobilePageIndex;
    }
    return bm.spreadIndex !== -1 && currentSpreadIndex >= bm.spreadIndex;
  }, [isMobile, currentMobilePageIndex, currentSpreadIndex]);

  const leftBookmarks = useMemo(
    () => fullBookBookmarks.filter((bm) => isBookmarkOnLeft(bm)),
    [fullBookBookmarks, isBookmarkOnLeft]
  );

  const rightBookmarks = useMemo(
    () => fullBookBookmarks.filter((bm) => !isBookmarkOnLeft(bm)),
    [fullBookBookmarks, isBookmarkOnLeft]
  );

  // Responsive screen-size tracking
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth <= 768);
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  // Manual open triggered by clicking/tapping cover
  const handleOpenBook = () => {
    if (isOpen || isOpeningAnim) return;
    setIsOpeningAnim(true);
    setTimeout(() => {
      setIsOpen(true);
      setIsOpeningAnim(false);
    }, 750);
  };

  // Clean up pending page-turn timer on unmount
  useEffect(() => {
    return () => {
      if (turnTimeoutRef.current) {
        clearTimeout(turnTimeoutRef.current);
      }
    };
  }, []);

  // Turn to specific spread (Desktop)
  const navigateToSpread = useCallback((targetIdx, direction = 'next') => {
    if (targetIdx < 0 || targetIdx >= spreads.length) return;
    if (targetIdx === currentSpreadIndexRef.current) return;

    if (turnTimeoutRef.current) {
      clearTimeout(turnTimeoutRef.current);
    }

    setTurnFromSpreadIndex(currentSpreadIndexRef.current);
    setTurnFromMobilePageIndex(currentMobilePageIndexRef.current);
    currentSpreadIndexRef.current = targetIdx;
    setCurrentSpreadIndex(targetIdx);

    const firstMobileIdx = mobilePages.findIndex((p) => p.spreadIndex === targetIdx);
    if (firstMobileIdx !== -1) {
      currentMobilePageIndexRef.current = firstMobileIdx;
      setCurrentMobilePageIndex(firstMobileIdx);
    }

    setTurnDirection(direction);
    setIsTurning(true);
    setAnimKey((prev) => prev + 1);

    turnTimeoutRef.current = setTimeout(() => {
      setIsTurning(false);
    }, 780);
  }, [spreads.length, mobilePages]);

  // Turn to specific page (Mobile)
  const navigateToMobilePage = useCallback((targetIdx, direction = 'next') => {
    if (targetIdx < 0 || targetIdx >= mobilePages.length) return;
    if (targetIdx === currentMobilePageIndexRef.current) return;

    if (turnTimeoutRef.current) {
      clearTimeout(turnTimeoutRef.current);
    }

    setTurnFromMobilePageIndex(currentMobilePageIndexRef.current);
    setTurnFromSpreadIndex(currentSpreadIndexRef.current);
    currentMobilePageIndexRef.current = targetIdx;
    setCurrentMobilePageIndex(targetIdx);

    const parentSpreadIdx = mobilePages[targetIdx]?.spreadIndex || 0;
    currentSpreadIndexRef.current = parentSpreadIdx;
    setCurrentSpreadIndex(parentSpreadIdx);

    setTurnDirection(direction);
    setIsTurning(true);
    setAnimKey((prev) => prev + 1);

    turnTimeoutRef.current = setTimeout(() => {
      setIsTurning(false);
    }, 780);
  }, [mobilePages]);

  // Next / Prev navigation
  const handleNext = useCallback(() => {
    if (isMobile) {
      if (currentMobilePageIndexRef.current < mobilePages.length - 1) {
        navigateToMobilePage(currentMobilePageIndexRef.current + 1, 'next');
      }
    } else {
      if (currentSpreadIndexRef.current < spreads.length - 1) {
        navigateToSpread(currentSpreadIndexRef.current + 1, 'next');
      }
    }
  }, [isMobile, mobilePages.length, spreads.length, navigateToMobilePage, navigateToSpread]);

  const handlePrev = useCallback(() => {
    if (isMobile) {
      if (currentMobilePageIndexRef.current > 0) {
        navigateToMobilePage(currentMobilePageIndexRef.current - 1, 'prev');
      }
    } else {
      if (currentSpreadIndexRef.current > 0) {
        navigateToSpread(currentSpreadIndexRef.current - 1, 'prev');
      }
    }
  }, [isMobile, navigateToMobilePage, navigateToSpread]);

  // Bookmark click handler: jumps to chapter opening spread
  const handleBookmarkClick = (bm) => {
    if (!isOpen) {
      setIsOpen(true);
    }
    if (isMobile) {
      const dir = bm.mobilePageIndex >= currentMobilePageIndexRef.current ? 'next' : 'prev';
      navigateToMobilePage(bm.mobilePageIndex, dir);
    } else {
      const dir = bm.spreadIndex >= currentSpreadIndexRef.current ? 'next' : 'prev';
      navigateToSpread(bm.spreadIndex, dir);
    }
  };

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (lightboxPhoto) {
        if (e.key === 'Escape') {
          setLightboxPhoto(null);
        }
        return;
      }
      if (!isOpen) return;

      if (e.key === 'ArrowRight' || e.key === 'PageDown') {
        e.preventDefault();
        handleNext();
      } else if (e.key === 'ArrowLeft' || e.key === 'PageUp') {
        e.preventDefault();
        handlePrev();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, lightboxPhoto, handleNext, handlePrev]);

  // Viewport-stable background scroll locking with exact scroll restoration
  useEffect(() => {
    if (lightboxPhoto) {
      scrollYRef.current = window.scrollY || window.pageYOffset || document.documentElement.scrollTop;
      const originalBodyOverflow = document.body.style.overflow;
      const originalHtmlOverflow = document.documentElement.style.overflow;

      document.body.style.overflow = 'hidden';
      document.documentElement.style.overflow = 'hidden';

      return () => {
        document.body.style.overflow = originalBodyOverflow;
        document.documentElement.style.overflow = originalHtmlOverflow;
        window.scrollTo(0, scrollYRef.current);
      };
    }
  }, [lightboxPhoto]);

  // Mark image error for placeholder fallback
  const handleImageError = (id) => {
    setBrokenImages((prev) => ({ ...prev, [id]: true }));
  };

  // Render individual photograph card / placeholder
  const renderPhotoItem = (photo, layoutClass = 'entry-photo') => {
    if (!photo) return null;
    const isBroken = brokenImages[photo.id] || !photo.src;

    return (
      <div
        key={photo.id}
        className={`ts-book-photo-card ${layoutClass}`}
        onClick={(e) => {
          e.stopPropagation();
          setLightboxPhoto(photo);
        }}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            e.stopPropagation();
            setLightboxPhoto(photo);
          }
        }}
        aria-label={`View enlarged photo: ${photo.title || 'Event Photograph'}`}
        title="Click to enlarge photograph"
      >
        <div className="ts-photo-viewport">
          {!isBroken ? (
            <img
              src={photo.src}
              alt={photo.title || 'Event Photograph'}
              className="ts-photo-img"
              decoding="async"
              onError={() => handleImageError(photo.id)}
            />
          ) : (
            <div className="ts-photo-placeholder">
              <div className="ts-placeholder-grid" aria-hidden="true" />
              <div className="ts-corner-mark tl" aria-hidden="true" />
              <div className="ts-corner-mark tr" aria-hidden="true" />
              <div className="ts-corner-mark bl" aria-hidden="true" />
              <div className="ts-corner-mark br" aria-hidden="true" />

              <div className="ts-viewfinder-icon" aria-hidden="true">
                <svg width="32" height="32" viewBox="0 0 36 36" fill="none">
                  <circle cx="18" cy="18" r="14" stroke="#111111" strokeWidth="1.5" strokeDasharray="3 3" opacity="0.4" />
                  <circle cx="18" cy="18" r="7" stroke="#D7192D" strokeWidth="1.75" />
                  <circle cx="18" cy="18" r="2.5" fill="#111111" />
                  <path d="M18 4V10 M18 26V32 M4 18H10 M26 18H32" stroke="#111111" strokeWidth="1.5" />
                </svg>
              </div>

              <div className="ts-placeholder-meta">
                <span className="ts-placeholder-badge">PHOTO PLACEHOLDER</span>
                <span className="ts-placeholder-tag">{photo.placeholderTag || photo.title || 'EVENT PHOTOGRAPH'}</span>
                <span className="ts-placeholder-ratio">[ ADD TO /public/gallery · CLICK TO ENLARGE ]</span>
              </div>
            </div>
          )}
          <div className="ts-photo-border-accent" aria-hidden="true" />
        </div>
      </div>
    );
  };

  // Render a page surface based on layout type with printed page number
  const renderPageContent = (pageData, _side = 'left', pageNum = null) => {
    if (!pageData) return null;

    // 1. WELCOME SPREAD (DESKTOP)
    if (pageData.layout === 'welcome-left') {
      return (
        <div
          className="ts-page-surface ts-page-welcome ts-welcome-left"
          style={{ backgroundImage: `url(${collegeMangaSpread})` }}
        />
      );
    }

    if (pageData.layout === 'welcome-right') {
      return (
        <div
          className="ts-page-surface ts-page-welcome ts-welcome-right"
          style={{ backgroundImage: `url(${collegeMangaSpread})` }}
        >
          <div className="ts-welcome-header-single">
            <h1 className="ts-welcome-word">Welcome</h1>
          </div>
        </div>
      );
    }

    // 2. MOBILE SINGLE WELCOME PAGE
    if (pageData.layout === 'welcome-single') {
      return (
        <div className="ts-page-surface ts-page-welcome ts-welcome-mobile-single">
          <div className="ts-welcome-header-single">
            <h1 className="ts-welcome-word">Welcome</h1>
          </div>
          <div className="ts-welcome-mobile-artwork-wrap">
            <img
              src={collegeMangaPortrait}
              alt="IITM College Campus - TechnoSapiens 2027"
              className="ts-welcome-mobile-img"
              decoding="async"
            />
          </div>
        </div>
      );
    }

    // 3. CLOSING ARCHIVE END PAGE (shown on trailing right page when total pages is odd)
    if (pageData.layout === 'book-end') {
      return (
        <div className="ts-page-surface ts-page-book-end">
          <div className="ts-book-end-card">
            <span className="ts-book-end-badge">AIEC @ IITM · ARCHIVE COMPLETE</span>
            <h3 className="ts-book-end-title">TECHNOSAPIENS</h3>
            <p className="ts-book-end-desc">
              End of the Event Memory Book. Thank you for reliving the highlights, skill showcases, fun events, gaming battles, and closing ceremony awards.
            </p>
            <button
              type="button"
              className="ts-book-end-btn"
              onClick={() => navigateToSpread(0, 'prev')}
            >
              BACK TO WELCOME
            </button>
          </div>
        </div>
      );
    }

    // Printed sequential page number
    const printedNumber = pageNum != null ? (
      <span className="ts-page-number-printed">{pageNum}</span>
    ) : null;

    // 4. EVENT ENTRY PAGE: Category Tag + Event Title + Subtitle + 2 Aligned Photos
    const photosToRender = pageData.photos?.slice(0, 2) || [];
    return (
      <div className="ts-page-surface ts-page-event-entry">
        <div className="ts-entry-header">
          <div className="ts-entry-meta-row">
            <span className="ts-entry-category-badge">
              {pageData.eventNumber} // {pageData.eventName}
            </span>
          </div>
          <h3 className="ts-entry-title">{pageData.title}</h3>
        </div>

        <div className="ts-entry-photos-grid">
          {photosToRender.map(photo => renderPhotoItem(photo, 'entry-photo'))}
        </div>

        {printedNumber}
      </div>
    );
  };

  // Safe active indices bounded to current list
  const safeSpreadIdx = Math.min(currentSpreadIndex, Math.max(spreads.length - 1, 0));
  const safeMobileIdx = Math.min(currentMobilePageIndex, Math.max(mobilePages.length - 1, 0));

  // Determine navigation limits
  const isAtFirst = isMobile ? safeMobileIdx === 0 : safeSpreadIdx === 0;
  const isAtLast = isMobile
    ? safeMobileIdx === mobilePages.length - 1
    : safeSpreadIdx === spreads.length - 1;

  // Active spread & page data
  const activeSpread = spreads[safeSpreadIdx] || spreads[0];
  const activeMobilePage = mobilePages[safeMobileIdx] || mobilePages[0];

  // Desktop page numbers
  const leftPageNum = activeSpread?.leftPageNum ?? null;
  const rightPageNum = activeSpread?.rightPageNum ?? null;

  // Source spread/page for smooth 3D page-turn animation
  const fromSpread = spreads[Math.min(turnFromSpreadIndex, Math.max(spreads.length - 1, 0))] || activeSpread;
  const fromMobilePage = mobilePages[Math.min(turnFromMobilePageIndex, Math.max(mobilePages.length - 1, 0))] || activeMobilePage;

  const desktopLeftSpread = !isTurning
    ? activeSpread
    : turnDirection === 'next'
      ? fromSpread
      : activeSpread;
  const desktopLeftNum = !isTurning
    ? leftPageNum
    : turnDirection === 'next'
      ? fromSpread.leftPageNum
      : leftPageNum;

  const desktopRightSpread = !isTurning
    ? activeSpread
    : turnDirection === 'next'
      ? activeSpread
      : fromSpread;
  const desktopRightNum = !isTurning
    ? rightPageNum
    : turnDirection === 'next'
      ? rightPageNum
      : fromSpread.rightPageNum;

  const leafFrontSpread = fromSpread;
  const leafFrontSide = turnDirection === 'next' ? 'right' : 'left';
  const leafFrontNum = turnDirection === 'next' ? fromSpread.rightPageNum : fromSpread.leftPageNum;

  const leafBackSpread = activeSpread;
  const leafBackSide = turnDirection === 'next' ? 'left' : 'right';
  const leafBackNum = turnDirection === 'next' ? leftPageNum : rightPageNum;

  const mobileBasePage = !isTurning
    ? activeMobilePage
    : turnDirection === 'next'
      ? activeMobilePage
      : fromMobilePage;
  const mobileTurningPage = turnDirection === 'next' ? fromMobilePage : activeMobilePage;

  return (
    <section
      id="gallery"
      ref={sectionRef}
      className="ts-gallery-book-section"
      aria-label="TechnoSapiens 2027 Memory Book Gallery"
    >
      <div className="ts-gallery-bg-mesh" aria-hidden="true" />

      {/* =========================================================================
          GALLERY SECTION HEADING (matches site-wide editorial heading system)
          ========================================================================= */}
      <div className="ts-container ts-gallery-heading-container">
        <div className="ts-section-header-editorial">
          <div className="ts-editorial-eyebrow">
            <span className="ts-red-dash" aria-hidden="true" />
            <span className="ts-eyebrow-text">05 // EVENT ARCHIVE · ギャラリー</span>
          </div>
          <div className="ts-editorial-title-row">
            <h2 className="ts-editorial-main-title">EVENT <span className="ts-title-red">GALLERY</span></h2>
          </div>
        </div>
      </div>

      {/* =========================================================================
          DESKTOP-ONLY JAPANESE SHRINE ARCHITECTURAL ENVIRONMENT
          ========================================================================= */}
      <div className={!isMobile ? `ts-shrine-sanctuary${isOpen ? ' is-open' : ''}` : undefined}>
        {!isMobile && (
          <>
            <div className="ts-shrine-lintel" aria-hidden="true">
              <div className="ts-shrine-kasagi" />
              <div className="ts-shrine-nuki">
                <span className="ts-shrine-kanagu left" />
                <span className="ts-shrine-plaque">記憶神社 · MEMORY ARCHIVE</span>
                <span className="ts-shrine-kanagu right" />
              </div>
            </div>

            <div className="ts-shrine-wing ts-shrine-wing-left" aria-hidden="true">
              <div className="ts-shrine-sakura-zone">
                <img className="ts-sakura-tree-img" src={sakuraTreeLeft} alt="" loading="lazy" />
              </div>
              <div className="ts-shrine-lantern">
                <div className="ts-lantern-glow" />
                <div className="ts-lantern-cord" />
                <div className="ts-lantern-cap" />
                <div className="ts-lantern-body">
                  <span className="ts-lantern-rib" />
                  <span className="ts-lantern-rib" />
                  <span className="ts-lantern-kanji">祭</span>
                </div>
                <div className="ts-lantern-base" />
                <div className="ts-lantern-tassel" />
              </div>
              <div className="ts-shrine-pillar">
                <div className="ts-pillar-cap" />
                <div className="ts-pillar-collar top" />
                <div className="ts-pillar-shaft" />
                <div className="ts-pillar-collar bottom" />
                <div className="ts-pillar-base" />
              </div>
            </div>

            <div className="ts-shrine-wing ts-shrine-wing-right" aria-hidden="true">
              <div className="ts-shrine-sakura-zone">
                <img className="ts-sakura-tree-img" src={sakuraTreeRight} alt="" loading="lazy" />
              </div>
              <div className="ts-shrine-lantern">
                <div className="ts-lantern-glow" />
                <div className="ts-lantern-cord" />
                <div className="ts-lantern-cap" />
                <div className="ts-lantern-body">
                  <span className="ts-lantern-rib" />
                  <span className="ts-lantern-rib" />
                  <span className="ts-lantern-kanji">憶</span>
                </div>
                <div className="ts-lantern-base" />
                <div className="ts-lantern-tassel" />
              </div>
              <div className="ts-shrine-pillar">
                <div className="ts-pillar-cap" />
                <div className="ts-pillar-collar top" />
                <div className="ts-pillar-shaft" />
                <div className="ts-pillar-collar bottom" />
                <div className="ts-pillar-base" />
              </div>
            </div>
          </>
        )}

        <div className="ts-gallery-main-wrapper">
          {/* =========================================================================
              THE MEMORY BOOK CONTAINER (Hardcover & Pages)
              ========================================================================= */}
          <div className={`ts-memory-book-shell${isOpen ? ' is-open' : ' is-closed'}${isOpeningAnim ? ' is-animating' : ''}`}>
            {/* CLOSED BOOK COVER WITH "TAP THE ALBUM" INSTRUCTION */}
            {!isOpen && (
              <div
                className="ts-book-cover"
                onClick={handleOpenBook}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') handleOpenBook();
                }}
                aria-label="Tap to open the album"
                title="Tap to open the album"
              >
                <div className="ts-cover-leatherette">
                  <div className="ts-cover-emboss-frame">
                    <div className="ts-cover-vermilion-crests">
                      <span className="ts-crest-line" />
                      <span className="ts-crest-dot" />
                      <span className="ts-crest-line" />
                    </div>
                    <div className="ts-cover-title-group">
                      <span className="ts-cover-subhead">AIEC @ IITM PRESENTS</span>
                      <h2 className="ts-cover-main-title">TECHNOSAPIENS 2027</h2>
                      <h3 className="ts-cover-archive-label">EVENT MEMORY BOOK</h3>
                    </div>

                    <div className="ts-cover-tap-prompt">
                      <span className="ts-tap-spark" aria-hidden="true">✦</span>
                      <span className="ts-tap-text">Tap the album</span>
                      <span className="ts-tap-spark" aria-hidden="true">✦</span>
                    </div>
                  </div>
                </div>
                <div className="ts-cover-spine-edge" aria-hidden="true" />
              </div>
            )}

            {isOpen && (
              <div className="ts-book-opened-stage">
                <div className="ts-book-hardcover-backing" aria-hidden="true">
                  <div className="ts-page-depth-left" />
                  <div className="ts-page-depth-right" />
                </div>

                <div className="ts-book-central-spine" aria-hidden="true">
                  <div className="ts-spine-fold" />
                  <div className="ts-spine-stitch" />
                </div>

                {isMobile && <div className="ts-mobile-bookmark-rail" role="tablist" aria-label="Gallery chapters">
                  {fullBookBookmarks.map(bm => <button key={bm.id} type="button" role="tab" aria-selected={bm.id === activeEventId}
                    className={bm.id === activeEventId ? 'is-active' : ''} onClick={() => handleBookmarkClick(bm)} title={bm.name}>
                    <span>{bm.eventNumber} {bm.shortTitle}</span>
                  </button>)}
                </div>}

                {/* REVERSIBLE VERTICAL BOOKMARKS (DESKTOP) */}
                {!isMobile && (
                  <>
                    <div className="ts-v-bookmarks-container left-side" aria-label="Passed event bookmarks">
                      {leftBookmarks.map((bm) => {
                        const isActive = bm.id === activeEventId;
                        return (
                          <button
                            key={bm.id}
                            type="button"
                            className={`ts-v-bookmark-tab tab-left${isActive ? ' is-active' : ''}`}
                            style={{ top: bm.top }}
                            onClick={() => handleBookmarkClick(bm)}
                            aria-selected={isActive}
                            role="tab"
                            title={`Go to ${bm.name}`}
                          >
                            <span className="ts-v-bookmark-accent" aria-hidden="true" />
                            <span className="ts-v-bookmark-num">{bm.eventNumber}</span>
                            <span className="ts-v-bookmark-text">{bm.shortTitle}</span>
                          </button>
                        );
                      })}
                    </div>

                    <div className="ts-v-bookmarks-container right-side" aria-label="Upcoming event bookmarks">
                      {rightBookmarks.map((bm) => {
                        const isActive = bm.id === activeEventId;
                        return (
                          <button
                            key={bm.id}
                            type="button"
                            className={`ts-v-bookmark-tab tab-right${isActive ? ' is-active' : ''}`}
                            style={{ top: bm.top }}
                            onClick={() => handleBookmarkClick(bm)}
                            aria-selected={isActive}
                            role="tab"
                            title={`Open ${bm.name}`}
                          >
                            <span className="ts-v-bookmark-accent" aria-hidden="true" />
                            <span className="ts-v-bookmark-num">{bm.eventNumber}</span>
                            <span className="ts-v-bookmark-text">{bm.shortTitle}</span>
                          </button>
                        );
                      })}
                    </div>
                  </>
                )}

                {/* 3D Page Turn Animation Leaf (Desktop Two-Page Spread) */}
                {!isMobile && isTurning && (
                  <div
                    key={`turn-leaf-${animKey}`}
                    className={`ts-turning-leaf turn-${turnDirection}`}
                    aria-hidden="true"
                  >
                    <div
                      className={`ts-turning-leaf-face ts-turning-leaf-front ts-book-page page-${leafFrontSide}${
                        leafFrontSpread.isWelcome
                          ? leafFrontSide === 'left'
                            ? ' is-welcome-left-sheet'
                            : ' is-welcome-right-sheet'
                          : ''
                      }`}
                    >
                      <div className="ts-page-inner-sheet">
                        {renderPageContent(
                          leafFrontSide === 'left' ? leafFrontSpread.leftPage : leafFrontSpread.rightPage,
                          leafFrontSide,
                          leafFrontNum
                        )}
                      </div>
                      <div className="ts-turning-leaf-shade" />
                    </div>

                    <div
                      className={`ts-turning-leaf-face ts-turning-leaf-back ts-book-page page-${leafBackSide}${
                        leafBackSpread.isWelcome
                          ? leafBackSide === 'left'
                            ? ' is-welcome-left-sheet'
                            : ' is-welcome-right-sheet'
                          : ''
                      }`}
                    >
                      <div className="ts-page-inner-sheet">
                        {renderPageContent(
                          leafBackSide === 'left' ? leafBackSpread.leftPage : leafBackSpread.rightPage,
                          leafBackSide,
                          leafBackNum
                        )}
                      </div>
                      <div className="ts-turning-leaf-shade" />
                    </div>
                  </div>
                )}

                {/* 3D Page Turn Animation Leaf (Mobile Single-Page View) */}
                {isMobile && isTurning && (
                  <div
                    key={`turn-leaf-mobile-${animKey}`}
                    className={`ts-turning-leaf-mobile turn-${turnDirection}`}
                    aria-hidden="true"
                  >
                    <div
                      className={`ts-turning-leaf-face ts-book-page page-mobile-single${
                        mobileTurningPage.isWelcome ? ' is-welcome-mobile-sheet' : ''
                      }`}
                    >
                      <div className="ts-page-inner-sheet">
                        {renderPageContent(
                          mobileTurningPage.pageData,
                          mobileTurningPage.side,
                          mobileTurningPage.logicalPageNum
                        )}
                      </div>
                      <div className="ts-turning-leaf-shade" />
                    </div>
                  </div>
                )}

                {/* SPREAD CONTENT: DESKTOP (TWO-PAGE SPREAD) */}
                {!isMobile && (
                  <div className={`ts-book-two-page-spread${isTurning ? ` is-turning-${turnDirection}` : ''}`}>
                    <div className={`ts-book-page page-left${desktopLeftSpread.isWelcome ? ' is-welcome-left-sheet' : ''}`}>
                      <div className="ts-page-inner-sheet">
                        {renderPageContent(desktopLeftSpread.leftPage, 'left', desktopLeftNum)}
                      </div>
                    </div>

                    <div className={`ts-book-page page-right${desktopRightSpread.isWelcome ? ' is-welcome-right-sheet' : ''}`}>
                      <div className="ts-page-inner-sheet">
                        {renderPageContent(desktopRightSpread.rightPage, 'right', desktopRightNum)}
                      </div>
                    </div>
                  </div>
                )}

                {/* SPREAD CONTENT: MOBILE (SINGLE-PAGE-AT-A-TIME VIEW) */}
                {isMobile && (
                  <div className={`ts-book-single-page-mobile${isTurning ? ` is-turning-${turnDirection}` : ''}`}>
                    <div className={`ts-book-page page-mobile-single${mobileBasePage.isWelcome ? ' is-welcome-mobile-sheet' : ''}`}>
                      <div className="ts-page-inner-sheet">
                        {renderPageContent(mobileBasePage.pageData, mobileBasePage.side, mobileBasePage.logicalPageNum)}
                      </div>
                    </div>
                  </div>
                )}

                {/* MANUAL PAGE-TURNING ARROW CONTROLS */}
                <button
                  type="button"
                  className="ts-book-nav-arrow arrow-prev"
                  onClick={handlePrev}
                  disabled={isAtFirst}
                  aria-label="Turn to previous page"
                  title="Previous page"
                >
                  <span className="ts-arrow-glyph">‹</span>
                </button>

                <button
                  type="button"
                  className="ts-book-nav-arrow arrow-next"
                  onClick={handleNext}
                  disabled={isAtLast}
                  aria-label="Turn to next page"
                  title="Next page"
                >
                  <span className="ts-arrow-glyph">›</span>
                </button>
              </div>
            )}
          </div>
        </div>

        {!isMobile && (
          <div className="ts-shrine-platform" aria-hidden="true">
            <div className="ts-platform-top" />
            <div className="ts-platform-beam" />
            <div className="ts-platform-shadow" />
          </div>
        )}
      </div>

      {/* =========================================================================
          VIEWPORT-STABLE FULLSCREEN PORTAL LIGHTBOX
          ========================================================================= */}
      {lightboxPhoto && typeof document !== 'undefined' && createPortal(
        <div
          className="ts-lightbox-backdrop"
          onClick={() => setLightboxPhoto(null)}
          role="dialog"
          aria-modal="true"
          aria-label="Enlarged Photograph"
        >
          <button
            type="button"
            className="ts-lightbox-close-btn"
            onClick={(e) => {
              e.stopPropagation();
              setLightboxPhoto(null);
            }}
            aria-label="Close enlarged view"
            title="Close"
          >
            ✕
          </button>

          <div
            className="ts-lightbox-modal-card"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="ts-lightbox-img-box">
              {brokenImages[lightboxPhoto.id] || !lightboxPhoto.src ? (
                <div className="ts-lightbox-placeholder">
                  <div className="ts-placeholder-grid" aria-hidden="true" />
                  <div className="ts-lightbox-symbol">
                    <svg width="56" height="56" viewBox="0 0 36 36" fill="none">
                      <circle cx="18" cy="18" r="14" stroke="#FFFFFF" strokeWidth="1.5" strokeDasharray="3 3" opacity="0.6" />
                      <circle cx="18" cy="18" r="7" stroke="#D7192D" strokeWidth="2" />
                      <circle cx="18" cy="18" r="2.5" fill="#FFFFFF" />
                      <path d="M18 4V10 M18 26V32 M4 18H10 M26 18H32" stroke="#FFFFFF" strokeWidth="1.5" />
                    </svg>
                  </div>
                  <div className="ts-lightbox-meta">
                    <span className="ts-lightbox-badge">EVENT PHOTOGRAPH SPECIFICATION</span>
                    <h3 className="ts-lightbox-title">{lightboxPhoto.title || 'ARCHIVED PHOTOGRAPH'}</h3>
                    <p className="ts-lightbox-desc">{lightboxPhoto.caption || 'High-resolution photograph capture placeholder.'}</p>
                  </div>
                </div>
              ) : (
                <img
                  src={lightboxPhoto.src}
                  alt={lightboxPhoto.title || 'Enlarged Photograph'}
                  className="ts-lightbox-image"
                />
              )}
            </div>

            {lightboxPhoto.title && (
              <div className="ts-lightbox-caption-bar">
                <span className="ts-lightbox-caption-title">{lightboxPhoto.title}</span>
                {lightboxPhoto.caption && (
                  <span className="ts-lightbox-caption-text">{lightboxPhoto.caption}</span>
                )}
              </div>
            )}
          </div>
        </div>,
        document.body
      )}
    </section>
  );
}
