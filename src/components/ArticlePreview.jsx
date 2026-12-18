import React from 'react';
import { AccessibleModal } from './AccessibleModal';
import { DemoNotice } from './DemoNotice';

export function ArticlePreview({ article, onClose }) {
  if (!article) return null;

  return (
    <AccessibleModal
      isOpen={Boolean(article)}
      onClose={onClose}
      title={article.title}
      subtitle={`${article.category} · ${article.readTime}`}
      maxWidth="max-w-2xl"
    >
      <div className="space-y-5">
        <DemoNotice text="Static editorial demonstration article — no CMS, tracking or comment collection active." />
        <p className="font-display text-lg font-medium text-[#171717] leading-snug">
          {article.summary}
        </p>
        <div className="border-t border-[#D9D3C8] pt-5 space-y-4">
          {article.body.map((paragraph) => (
            <p key={paragraph.slice(0, 24)} className="text-[16px] text-[#242424] leading-relaxed">
              {paragraph}
            </p>
          ))}
        </div>
      </div>
    </AccessibleModal>
  );
}
