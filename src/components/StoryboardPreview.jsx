import React from 'react';
import { Film } from 'lucide-react';
import { AccessibleModal } from './AccessibleModal';

export function StoryboardPreview({ concept, onClose }) {
  if (!concept) return null;

  return (
    <AccessibleModal
      isOpen={Boolean(concept)}
      onClose={onClose}
      title={`${concept.title} — Static Storyboard`}
      subtitle={`Concept ${concept.number} · ${concept.format} · ${concept.duration}`}
    >
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row gap-5 items-start bg-white p-4 rounded-[10px] border border-[#D9D3C8]">
          <img
            src={concept.image}
            alt={concept.alt}
            className="w-full sm:w-44 aspect-[16/10] sm:aspect-square object-cover rounded-[8px] shrink-0"
          />
          <div className="space-y-2">
            <p className="font-mono-data text-xs uppercase tracking-[0.08em] text-[#C52B20]">
              {concept.brand}
            </p>
            <p className="text-[15px] text-[#242424] leading-relaxed">{concept.description}</p>
            <p className="font-mono-data text-[11px] text-[#66645F]">
              Static storyboard presentation — no video playback or external media streaming is active.
            </p>
          </div>
        </div>

        <div className="space-y-3">
          <h4 className="font-mono-data text-xs uppercase tracking-[0.08em] text-[#171717] flex items-center gap-2">
            <Film className="w-4 h-4 text-[#C52B20]" aria-hidden="true" />
            <span>Scene-by-Scene Commercial Breakdown</span>
          </h4>
          <div className="grid grid-cols-1 gap-3.5">
            {concept.storyboardFrames.map((frame) => (
              <div
                key={frame.scene}
                className="bg-white rounded-[8px] border border-[#D9D3C8] p-4 space-y-2"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono-data text-xs font-semibold text-[#C52B20]">
                    {frame.scene}
                  </span>
                  <span className="font-mono-data text-[11px] px-2.5 py-0.5 rounded-[4px] bg-[#171717] text-[#F7F4ED]">
                    Title Overlay: {frame.onScreenText}
                  </span>
                </div>
                <p className="text-sm text-[#242424] leading-relaxed">{frame.shot}</p>
                <p className="font-mono-data text-xs text-[#66645F]">Audio Cue: {frame.audio}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </AccessibleModal>
  );
}
