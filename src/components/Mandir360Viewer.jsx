import React, { useEffect, useRef, useState } from 'react';
import 'pannellum/build/pannellum.css';
import 'pannellum/build/pannellum.js';
import { RotateCw, ZoomIn, ZoomOut, Compass } from 'lucide-react';

export default function Mandir360Viewer({ mandir }) {
  const viewerContainerRef = useRef(null);
  const viewerInstanceRef = useRef(null);

  const [panX, setPanX] = useState(0);
  const [panY, setPanY] = useState(0);
  const [zoom, setZoom] = useState(1.18);
  const [dragging, setDragging] = useState(false);
  const dragStartRef = useRef({ x: 0, y: 0 });

  const hasReal360 = Boolean(mandir?.panorama360);

  useEffect(() => {
    setPanX(0);
    setPanY(0);
    setZoom(1.18);

    const pannellumLib = window.pannellum;
    if (!hasReal360 || !viewerContainerRef.current || !pannellumLib) return;

    viewerInstanceRef.current = pannellumLib.viewer(viewerContainerRef.current, {
      type: 'equirectangular',
      panorama: mandir.panorama360,
      autoLoad: true,
      autoRotate: -1.5,
      compass: true,
      showControls: true,
      hfov: 100,
    });

    return () => {
      if (viewerInstanceRef.current) {
        viewerInstanceRef.current.destroy();
        viewerInstanceRef.current = null;
      }
    };
  }, [mandir, hasReal360]);

  const handlePointerDown = (e) => {
    if (hasReal360) return;
    setDragging(true);
    dragStartRef.current = { x: e.clientX - panX, y: e.clientY - panY };
  };

  const handlePointerMove = (e) => {
    if (!dragging || hasReal360) return;
    const nextX = Math.max(-140, Math.min(140, e.clientX - dragStartRef.current.x));
    const nextY = Math.max(-60, Math.min(60, e.clientY - dragStartRef.current.y));
    setPanX(nextX);
    setPanY(nextY);
  };

  const handlePointerUp = () => {
    setDragging(false);
  };

  const resetView = () => {
    setPanX(0);
    setPanY(0);
    setZoom(1.18);
  };

  if (hasReal360) {
    return (
      <div className="space-y-2">
        <div
          ref={viewerContainerRef}
          data-mandir-360={mandir.id}
          className="w-full h-72 md:h-96 rounded-2xl overflow-hidden border border-amber-200/35 bg-slate-950"
        />
        <p className="text-xs text-amber-100/80 flex items-center gap-1.5">
          <Compass className="w-3.5 h-3.5 text-amber-300" />
          <span>Drag to look 360° around {mandir.title} • Scroll or buttons to zoom</span>
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-2.5">
      <div
        data-mandir-360={mandir.id}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerLeave={handlePointerUp}
        className={`relative w-full h-72 md:h-96 rounded-2xl overflow-hidden border border-amber-200/35 bg-slate-950 select-none touch-none ${
          dragging ? 'cursor-grabbing' : 'cursor-grab'
        }`}
      >
        <img
          src={mandir.image}
          alt={mandir.title}
          draggable={false}
          style={{
            transform: `translate3d(${panX}px, ${panY}px, 0) scale(${zoom})`,
            transition: dragging ? 'none' : 'transform 220ms cubic-bezier(0.22, 1, 0.36, 1)',
          }}
          className="w-full h-full object-cover will-change-transform"
        />

        <div className="pointer-events-none absolute top-3 left-3 px-3 py-1 rounded-full bg-slate-950/75 border border-amber-200/30 text-[11px] text-amber-200 flex items-center gap-1.5">
          <Compass className="w-3.5 h-3.5" />
          <span>360° Look-Around Ready (Drag Photo)</span>
        </div>

        <div className="absolute bottom-3 right-3 flex items-center gap-1.5 z-10">
          <button
            type="button"
            onClick={() => setZoom((z) => Math.min(1.8, Number((z + 0.15).toFixed(2))))}
            aria-label="Zoom In"
            className="p-2 rounded-full bg-slate-950/80 hover:bg-slate-900 text-white border border-white/20 cursor-pointer"
          >
            <ZoomIn className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => setZoom((z) => Math.max(1.05, Number((z - 0.15).toFixed(2))))}
            aria-label="Zoom Out"
            className="p-2 rounded-full bg-slate-950/80 hover:bg-slate-900 text-white border border-white/20 cursor-pointer"
          >
            <ZoomOut className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={resetView}
            aria-label="Reset Angle"
            className="p-2 rounded-full bg-slate-950/80 hover:bg-slate-900 text-amber-200 border border-white/20 cursor-pointer"
          >
            <RotateCw className="w-4 h-4" />
          </button>
        </div>
      </div>
      <p className="text-xs text-amber-100/80">
        Tip: Jab 360° panorama photo aaye, bas `dhamData.js` mein `panorama360: '/images/...'` add kar dena — viewer automatically real 360° mode mein switch ho jayega.
      </p>
    </div>
  );
}