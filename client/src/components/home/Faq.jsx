import { useId, useState } from 'react';
import { Link } from 'react-router-dom';
import { faqItems, faqSection } from '../../data/homeFaq.js';

function PlusIcon({ className = '' }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="14"
      height="14"
      fill="none"
      aria-hidden="true"
      viewBox="0 0 22 22"
      className={className}
    >
      <path
        d="M13 12.5h8.25c.4 0 .75-.35.75-.75v-1.5c0-.4-.35-.75-.75-.75H13c-.3 0-.5-.2-.5-.5V.75c0-.4-.35-.75-.75-.75h-1.5c-.4 0-.75.35-.75.75V9c0 .3-.2.5-.5.5H.75c-.4 0-.75.35-.75.75v1.5c0 .4.35.75.75.75H9c.3 0 .5.2.5.5v8.25c0 .4.35.75.75.75h1.5c.4 0 .75-.35.75-.75V13c0-.3.2-.5.5-.5Z"
        clipRule="evenodd"
        fill="currentColor"
      />
    </svg>
  );
}

function MinusIcon({ className = '' }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="15"
      height="3"
      fill="none"
      aria-hidden="true"
      viewBox="0 0 24 3"
      className={className}
    >
      <path
        d="M24 2.25c0 .4-.35.75-.75.75H.75C.35 3 0 2.65 0 2.25V.75C0 .35.35 0 .75 0h22.5c.4 0 .75.35.75.75v1.5Z"
        clipRule="evenodd"
        fill="currentColor"
      />
    </svg>
  );
}

function AnswerSegment({ segment }) {
  if (segment.type === 'link') {
    const content = segment.strong ? <strong>{segment.value}</strong> : segment.value;
    return (
      <Link
        to={segment.href}
        className="text-sf-blue-bright underline underline-offset-2 transition-colors hover:text-sf-blue-deep"
      >
        {content}
      </Link>
    );
  }

  if (segment.type === 'strong') {
    return <strong>{segment.value}</strong>;
  }

  return segment.value;
}

function AnswerBlock({ block }) {
  if (block.type === 'list') {
    return (
      <ul className="my-4 list-disc space-y-2 pl-6 text-sf-text">
        {block.items.map((item) => (
          <li key={`${item.lead ?? ''}${item.text}`}>
            {item.lead ? <strong>{item.lead}</strong> : null}
            {item.text}
          </li>
        ))}
      </ul>
    );
  }

  return (
    <p className="mb-4 text-base leading-relaxed text-[#181818] last:mb-0">
      {block.segments.map((segment, index) => (
        <AnswerSegment key={`${segment.type}-${index}-${segment.value}`} segment={segment} />
      ))}
    </p>
  );
}

function FaqItem({ item, open, onToggle, baseId }) {
  const panelId = `${baseId}-panel-${item.id}`;
  const buttonId = `${baseId}-button-${item.id}`;

  return (
    <div className="border-t border-[#e5e5e5] first:border-t-0">
      <h3 className="m-0 py-5 md:py-7">
        <button
          type="button"
          id={buttonId}
          className="font-display text-sf-purple flex w-full items-center justify-between gap-4 text-left text-lg font-bold leading-snug outline-none transition-colors hover:text-sf-purple/80 focus-visible:ring-2 focus-visible:ring-sf-blue-bright focus-visible:ring-offset-2 md:text-xl"
          aria-expanded={open}
          aria-controls={panelId}
          onClick={onToggle}
        >
          <span>{item.question}</span>
          <span
            className="bg-sf-wash text-sf-navy inline-flex size-8 shrink-0 items-center justify-center rounded-full"
            aria-hidden="true"
          >
            {open ? <MinusIcon /> : <PlusIcon />}
          </span>
        </button>
      </h3>

      {open ? (
        <div
          id={panelId}
          role="region"
          aria-labelledby={buttonId}
          className="pb-6"
        >
          {item.answer.map((block, index) => (
            <AnswerBlock key={`${item.id}-block-${index}`} block={block} />
          ))}
        </div>
      ) : (
        <div id={panelId} role="region" aria-labelledby={buttonId} hidden />
      )}
    </div>
  );
}

function Faq() {
  const baseId = useId();
  const [openIds, setOpenIds] = useState(() =>
    faqItems.filter((item) => item.defaultOpen).map((item) => item.id),
  );

  function toggleItem(id) {
    setOpenIds((current) =>
      current.includes(id) ? current.filter((itemId) => itemId !== id) : [...current, id],
    );
  }

  return (
    <section
      className="relative w-full bg-white"
      aria-labelledby={`${baseId}-heading`}
    >
      <div className="mx-auto max-w-4xl px-4 py-14 sm:px-6 md:px-10 md:pb-20 md:pt-20">
        <header className="mb-6 md:mb-10">
          <h2
            id={`${baseId}-heading`}
            className="font-display m-0 text-3xl leading-tight text-[#001e5b] md:text-4xl"
          >
            {faqSection.heading}
          </h2>
        </header>

        <div className="w-full">
          {faqItems.map((item) => (
            <FaqItem
              key={item.id}
              item={item}
              open={openIds.includes(item.id)}
              onToggle={() => toggleItem(item.id)}
              baseId={baseId}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Faq;
