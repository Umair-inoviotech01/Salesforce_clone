import { useState } from 'react';

export default function IndustryImage({
  src,
  alt,
  fallbackLabel,
  className = '',
  loading = 'lazy',
}) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div
        role="img"
        aria-label={fallbackLabel || `${alt} image unavailable`}
        className={`${className} flex items-center justify-center bg-sf-wash px-4 text-center font-display font-semibold text-sf-blue-deep`}
      >
        {fallbackLabel}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      decoding="async"
      className={className}
      onError={() => setFailed(true)}
    />
  );
}
