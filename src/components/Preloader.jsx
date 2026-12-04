import { useEffect, useState } from 'react';
import { SITE_LOGO } from '@/config/site';

let alreadyShown = false;

export default function Preloader() {
  const [visible] = useState(() => !alreadyShown);
  const [hidden, setHidden] = useState(false);
  const [removed, setRemoved] = useState(false);

  useEffect(() => {
    if (!visible) return undefined;
    alreadyShown = true;
    const timers = [];
    let done = false;
    const dismiss = () => {
      if (done) return;
      done = true;
      setHidden(true);
      timers.push(setTimeout(() => setRemoved(true), 600));
    };
    const onLoad = () => timers.push(setTimeout(dismiss, 450));

    if (document.readyState === 'complete') {
      timers.push(setTimeout(dismiss, 400));
    } else {
      window.addEventListener('load', onLoad);
    }
    timers.push(setTimeout(dismiss, 2500));

    return () => {
      window.removeEventListener('load', onLoad);
      timers.forEach(clearTimeout);
    };
  }, [visible]);

  if (!visible || removed) return null;

  return (
    <div
      id="ss-preloader"
      className={`ss-preloader${hidden ? ' is-hidden' : ''}`}
      aria-label="Loading SS Healing Rays"
      role="status"
    >
      <div className="ss-preloader-content">
        <div className="ss-preloader-logo-wrap">
          <img src={SITE_LOGO} alt="SS Healing Rays Logo" className="ss-preloader-logo" width="140" height="auto" />
        </div>
        <div className="ss-preloader-loading">
          <div className="ss-preloader-spinner" aria-hidden="true"></div>
        </div>
      </div>
    </div>
  );
}
