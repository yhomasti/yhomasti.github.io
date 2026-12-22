import { useRef } from 'react';
import usePlayWhenVisible from '../hooks/usePlayWhenVisible';

// Muted, looping preview video that only plays while it's on screen.
// Extra props (style, onClick, controls, ...) pass straight through to <video>.
function PreviewVideo({ src, className = 'project-video', ...props }) {
  const videoRef = useRef(null);
  usePlayWhenVisible(videoRef);

  return (
    <video
        ref={videoRef}
        className={className}
        loop
        muted
        playsInline
        preload="metadata"
        controlsList="nodownload"
        onContextMenu={(e) => e.preventDefault()}
        {...props}
        >
      <source src={src} type="video/mp4" />
    </video>
  );
}

export default PreviewVideo;