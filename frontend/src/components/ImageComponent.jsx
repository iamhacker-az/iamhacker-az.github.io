import React, { useEffect, useRef, useState } from 'react';

// 🔧 Replace with your actual Cloudinary cloud name
const CLOUD_NAME = 'makerinc';

// ✅ Build optimized URL based on image type
const getOptimizedUrl = (baseUrl, width, type) => {
  if (!baseUrl) return '';

  if (type === 'unsplash') {
    // Extract the photo ID and ixid from the URL
    const [photoId, ...queryParams] = baseUrl.split('/').pop().split('?');
    const ixid = queryParams
      .join('?')
      .split('&')
      .find((param) => param.startsWith('ixid='));

    // Construct the optimized URL with Unsplash parameters
    const params = new URLSearchParams({
      w: width,
      auto: 'format',
      fit: 'crop',
      q: '80',
      utm_source: 'Maker AI',
      utm_medium: 'referral'
    });

    // Add ixid if it exists
    if (ixid) {
      params.append('ixid', ixid.split('=')[1]);
    }

    return `https://images.unsplash.com/${photoId}?${params.toString()}`;
  }

  // Use Cloudinary for non-Unsplash images
  const encoded = encodeURIComponent(baseUrl);
  return `https://res.cloudinary.com/${CLOUD_NAME}/image/fetch/w_${width},f_auto,q_auto/${encoded}`;
};

// Base64 encoded 1x1 transparent PNG
const TRANSPARENT_PNG =
  'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNkYAAAAAYAAjCB0C8AAAAASUVORK5CYII=';

export const ImageComponent = ({
  src,
  alt,
  width,
  height,
  style,
  className,
  type = '',
  data,
  placeholderWidth = 1 // width for LQIP placeholder
}) => {
  const containerRef = useRef(null);
  const imgRef = useRef(null);
  const [optimizedSrc, setOptimizedSrc] = useState(TRANSPARENT_PNG);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (!src || !containerRef.current) return;

    // Step 1: Start with transparent PNG
    setOptimizedSrc(TRANSPARENT_PNG);
    setIsLoading(true);

    // Step 2: Load low-quality placeholder
    const placeholder = getOptimizedUrl(src, placeholderWidth, type);
    const placeholderImg = new Image();
    placeholderImg.src = placeholder;
    placeholderImg.onload = () => {
      setOptimizedSrc(placeholder);
    };

    // Step 3: Upgrade to high-res after container size is known
    const observer = new ResizeObserver(([entry]) => {
      const width = entry.contentRect.width;
      const dpr = window.devicePixelRatio || 1;
      const finalWidth = Math.ceil(width * dpr);

      const newSrc = getOptimizedUrl(src, finalWidth, type);
      const highResImg = new Image();
      highResImg.src = newSrc;
      highResImg.onload = () => {
        setOptimizedSrc(newSrc);
        setIsLoading(false);
      };
    });

    observer.observe(containerRef.current);
    return () => observer.disconnect();
  }, [src, placeholderWidth, type]);

  const showAttribution = type === 'unsplash' && data?.attribution && data?.attribution_url;

  // Process attribution URL with UTM parameters
  const attributionUrl = (() => {
    if (!data?.attribution_url) return '';
    try {
      const url = new URL(data.attribution_url);
      url.searchParams.set('utm_source', 'Maker AI');
      url.searchParams.set('utm_medium', 'referral');
      return url.toString();
    } catch (e) {
      const separator = data.attribution_url.includes('?') ? '&' : '?';
      return `${data.attribution_url}${separator}utm_source=Maker%20AI&utm_medium=referral`;
    }
  })();

  return (
    <span
      ref={containerRef}
      style={{
        position: 'relative',
        display: 'block',
        overflow: 'hidden',
        width: width,
        height: height,
        backgroundColor: isLoading ? '#f5f5f5' : 'transparent'
      }}
      className={className}
    >
      <img
        ref={imgRef}
        src={optimizedSrc}
        alt={alt}
        width={width}
        height={height}
        style={{
          ...style,
          objectFit: 'cover',
          transition: 'opacity 0.3s ease',
          opacity: isLoading ? 0.5 : 1
        }}
        class={className}
        loading="lazy"
        data-type={type}
      />
      {showAttribution && (
        <span className="group/attribution absolute bottom-2 right-2 text-[10px] text-white outline outline-1 outline-white px-[6px] rounded-lg z-10 min-w-4 max-w-[calc(100%-16px)] h-4 leading-4 truncate text-center shadow">
          <span className="block drop-shadow-md group-hover/attribution:hidden">i</span>
          <span className="hidden drop-shadow-md group-hover/attribution:block">
            Image on{' '}
            <a
              href="https://unsplash.com?utm_source=Maker%20AI&utm_medium=referral"
              target="_blank"
              rel="noopener noreferrer"
              style={{ color: '#fff', textDecoration: 'none' }}
            >
              Unsplash
            </a>{' '}
            by{' '}
            <a
              href={attributionUrl}
              target="_blank"
              rel="noopener noreferrer"
              style={{ color: '#fff', textDecoration: 'none' }}
            >
              {data.attribution}
            </a>
          </span>
        </span>
      )}
    </span>
  );
};

export default ImageComponent;
