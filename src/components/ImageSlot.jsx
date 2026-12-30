import { useState } from 'react';
import { Image as ImageIcon } from 'lucide-react';

export default function ImageSlot({
  src,
  alt,
  label,
  className = '',
  imgClassName = 'object-cover object-center',
  rounded = 'rounded-2xl',
}) {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-maroon/5 border border-dashed border-gold/60 text-maroon/70 p-6 text-center ${rounded} ${className}`}
      >
        <ImageIcon className="w-8 h-8 mb-2 text-gold" />
        <p className="text-sm font-semibold text-maroon">{label || alt}</p>
        <p className="text-xs text-slate-500 mt-1 break-all">
          Place file at public{src}
        </p>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      onError={() => setFailed(true)}
      className={`w-full h-full ${imgClassName} ${rounded} ${className}`}
      loading="lazy"
    />
  );
}