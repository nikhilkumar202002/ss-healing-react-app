/**
 * Common Reusable Button (was common/button.php)
 * Clean text + circular badge icon (diagonal arrow ↗).
 *
 *   <Button text="Explore Services" url="#services" className="Btn-Header" />
 *
 * Internal page URLs ("/contact") render as a React Router <Link>; external,
 * tel:, mailto:, #hash and Bootstrap-toggle buttons render as a plain <a>.
 */
import { Link } from 'react-router-dom';

export function ArrowIcon() {
  return (
    <svg
      className="btn-arrow-svg"
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <line x1="7" y1="17" x2="17" y2="7"></line>
      <polyline points="7 7 17 7 17 17"></polyline>
    </svg>
  );
}

const EXTERNAL = /^(https?:|mailto:|tel:|sms:|#|\/\/)/i;

export function isInternalUrl(url) {
  return !!url && !EXTERNAL.test(url);
}

export default function Button({
  text = 'Explore Services',
  url,
  type = 'button',
  className = '',
  id,
  icon = 'bi bi-arrow-up-right',
  bg,
  iconBg,
  textColor,
  iconColor,
  ...rest
}) {
  const style = {};
  if (bg) style['--btn-bg'] = bg;
  if (iconBg) style['--btn-icon-bg'] = iconBg;
  if (textColor) style['--btn-text-color'] = textColor;
  if (iconColor) style['--btn-icon-color'] = iconColor;

  const isDiagonalArrow = !icon || icon === 'bi bi-arrow-up-right' || icon === 'arrow';
  const inner = (
    <>
      <span className="text">{text}</span>
      <span className="icon-Container">{isDiagonalArrow ? <ArrowIcon /> : <i className={icon}></i>}</span>
    </>
  );

  const props = {
    className: `Btn-Container ${className}`,
    ...(Object.keys(style).length ? { style } : {}),
    ...(id ? { id } : {}),
    ...rest,
  };

  if (!url) {
    return (
      <button type={type} {...props}>
        {inner}
      </button>
    );
  }

  const usesBootstrap = 'data-bs-toggle' in rest || 'data-bs-target' in rest || rest.target === '_blank';
  if (isInternalUrl(url) && !usesBootstrap && !url.includes('#')) {
    const to = url.startsWith('/') ? url : `/${url}`;
    return (
      <Link to={to} {...props}>
        {inner}
      </Link>
    );
  }

  return (
    <a href={isInternalUrl(url) && !url.startsWith('/') ? `/${url}` : url} {...props}>
      {inner}
    </a>
  );
}

/** Extra attributes header.php added to its CTA button depending on the URL type. */
export function ctaAttrs(ctaText, ctaUrl, withTitle = true) {
  const attrs = { 'aria-label': ctaText };
  if (withTitle) attrs.title = ctaText;
  if ((ctaUrl || '').includes('wa.me')) {
    attrs.target = '_blank';
    attrs.rel = 'noopener noreferrer';
  }
  if ((ctaUrl || '').startsWith('#')) {
    attrs['data-bs-toggle'] = 'modal';
    attrs['data-bs-target'] = ctaUrl;
  }
  return attrs;
}
