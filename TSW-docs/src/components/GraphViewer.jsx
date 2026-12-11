import React, { useRef, useState, useCallback, useEffect } from 'react';
import clsx from 'clsx';
import styles from './GraphViewer.module.css';

/**
 * GraphViewer — Unreal-editor-style pan & zoom viewer for large node-graph images.
 *
 * Usage in MDX (component is registered globally via src/theme/MDXComponents.js):
 *   <GraphViewer src="/img/ns-flirt-graph.webp" alt="NS Flirt traction graph" height={640} fullSizeSrc="/img/ns-flirt-graph-8k.png" />
 *
 * Interaction:
 *   - Drag to pan (mouse, pen, touch)
 *   - Scroll wheel to zoom, centred on the cursor
 *   - Double-click to zoom in; Shift+double-click to zoom out
 *   - Keyboard: arrow keys pan, +/- zoom, 0 resets
 */
export default function GraphViewer({
  src,
  alt = 'Node graph',
  height = 600,
  minZoom = 0.1,
  maxZoom = 8,
  showControls = true,
  fullSizeSrc,
}) {
  const containerRef = useRef(null);
  const dragRef = useRef(null);
  const [scale, setScale] = useState(1);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [grabbing, setGrabbing] = useState(false);

  // ---- Panning ----
  const onPointerDown = useCallback((e) => {
    dragRef.current = {
      pointerId: e.pointerId,
      startX: e.clientX,
      startY: e.clientY,
      startOffset: offset,
    };
    setGrabbing(true);
    e.currentTarget.setPointerCapture(e.pointerId);
  }, [offset]);

  const onPointerMove = useCallback((e) => {
    const d = dragRef.current;
    if (!d || d.pointerId !== e.pointerId) return;
    setOffset({
      x: d.startOffset.x + (e.clientX - d.startX),
      y: d.startOffset.y + (e.clientY - d.startY),
    });
  }, []);

  const onPointerUp = useCallback((e) => {
    dragRef.current = null;
    setGrabbing(false);
    try {
      e.currentTarget.releasePointerCapture(e.pointerId);
    } catch {
      // capture may already be released
    }
  }, []);

  // ---- Wheel zoom (native listener so preventDefault is allowed) ----
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const onWheel = (e) => {
      e.preventDefault();
      const rect = el.getBoundingClientRect();
      const factor = Math.exp(-e.deltaY * 0.0015);
      setScale((s) => {
        const next = Math.min(maxZoom, Math.max(minZoom, s * factor));
        if (next === s) return s;
        // keep the point under the cursor stationary while scaling
        setOffset((o) => ({
          x: (e.clientX - rect.left) - ((e.clientX - rect.left) - o.x) * (next / s),
          y: (e.clientY - rect.top) - ((e.clientY - rect.top) - o.y) * (next / s),
        }));
        return next;
      });
    };
    el.addEventListener('wheel', onWheel, { passive: false });
    return () => el.removeEventListener('wheel', onWheel);
  }, [minZoom, maxZoom]);

  // ---- Controls ----
  const zoomBy = useCallback((factor) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const cx = rect.width / 2;
    const cy = rect.height / 2;
    setScale((s) => {
      const next = Math.min(maxZoom, Math.max(minZoom, s * factor));
      if (next === s) return s;
      setOffset((o) => ({
        x: cx - (cx - o.x) * (next / s),
        y: cy - (cy - o.y) * (next / s),
      }));
      return next;
    });
  }, [minZoom, maxZoom]);

  const reset = useCallback(() => {
    setScale(1);
    setOffset({ x: 0, y: 0 });
  }, []);

  const onKeyDown = useCallback((e) => {
    const step = 40;
    switch (e.key) {
      case 'ArrowLeft': setOffset((o) => ({ ...o, x: o.x + step })); break;
      case 'ArrowRight': setOffset((o) => ({ ...o, x: o.x - step })); break;
      case 'ArrowUp': setOffset((o) => ({ ...o, y: o.y + step })); break;
      case 'ArrowDown': setOffset((o) => ({ ...o, y: o.y - step })); break;
      case '+':
      case '=': zoomBy(1.2); break;
      case '-': zoomBy(1 / 1.2); break;
      case '0': reset(); break;
      default: return;
    }
    e.preventDefault();
  }, [zoomBy, reset]);

  const onDoubleClick = useCallback((e) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    const factor = e.shiftKey ? 0.5 : 2;
    const cx = e.clientX - rect.left;
    const cy = e.clientY - rect.top;
    setScale((s) => {
      const next = Math.min(maxZoom, Math.max(minZoom, s * factor));
      if (next === s) return s;
      setOffset((o) => ({
        x: cx - (cx - o.x) * (next / s),
        y: cy - (cy - o.y) * (next / s),
      }));
      return next;
    });
  }, [minZoom, maxZoom]);

  return (
    <div className={styles.viewer}>
      <div
        ref={containerRef}
        className={clsx(styles.viewport, grabbing && styles.grabbing)}
        style={{ height }}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        onDoubleClick={onDoubleClick}
        onKeyDown={onKeyDown}
        role="application"
        aria-label={`${alt}. Drag to pan, scroll to zoom, arrow keys to pan, plus and minus to zoom, zero to reset.`}
        tabIndex={0}
      >
        <img
          src={src}
          alt={alt}
          draggable={false}
          className={styles.graphImage}
          style={{ transform: `translate(${offset.x}px, ${offset.y}px) scale(${scale})` }}
        />
      </div>

      {showControls && (
        <div className={styles.controls}>
          <button type="button" onClick={() => zoomBy(1.25)} aria-label="Zoom in">+</button>
          <button type="button" onClick={() => zoomBy(0.8)} aria-label="Zoom out">&minus;</button>
          <button type="button" onClick={reset}>Fit</button>
          {fullSizeSrc && (
            <a className={styles.fullSizeLink} href={fullSizeSrc} download>
              Download full resolution
            </a>
          )}
          <span className={styles.zoomLabel}>{Math.round(scale * 100)}%</span>
        </div>
      )}
    </div>
  );
}