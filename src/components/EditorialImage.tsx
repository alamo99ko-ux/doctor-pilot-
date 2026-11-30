import { useState } from 'react';
import { Plane, Stethoscope } from 'lucide-react';

interface EditorialImageProps {
  src: string;
  alt: string;
  figureNumber: string;
  caption: string;
  domain: 'medical' | 'aviation';
}

export function EditorialImage({
  src,
  alt,
  figureNumber,
  caption,
  domain,
}: EditorialImageProps) {
  const [hasError, setHasError] = useState(false);

  return (
    <figure className="flex flex-col">
      <div className="relative aspect-[4/3] w-full overflow-hidden border border-[#E7E5E4] bg-[#F5F3EE]">
        {!hasError ? (
          <img
            src={src}
            alt={alt}
            referrerPolicy="no-referrer"
            onError={() => setHasError(true)}
            className="h-full w-full object-cover"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center gap-3 bg-gradient-to-br from-[#F5F3EE] to-[#E7E5E4] p-6 text-center">
            {domain === 'medical' ? (
              <Stethoscope className="h-8 w-8 text-[#14532D]" aria-hidden="true" />
            ) : (
              <Plane className="h-8 w-8 text-[#1E3A8A]" aria-hidden="true" />
            )}
            <p className="text-sm font-medium text-[#44403C]">{alt}</p>
          </div>
        )}
      </div>
      <figcaption className="mt-2.5 flex items-baseline gap-2 text-xs leading-relaxed text-[#57534E]">
        <span className="font-tabular font-medium text-[#1C1917] shrink-0">
          {figureNumber}
        </span>
        <span>{caption}</span>
      </figcaption>
    </figure>
  );
}
