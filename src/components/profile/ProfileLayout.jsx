import { Link } from 'react-router-dom';
import { ArrowIcon } from '@/components/Button';

export function ProfileButton({ href, children, variant = 'primary', external = false, ...rest }) {
  const className = `Btn-Container ${variant === 'primary' ? 'Btn-Profile-Primary' : 'Btn-Profile-Secondary'}`;
  const inner = (
    <>
      <span className="text">{children}</span>
      <span className="icon-Container">
        <ArrowIcon />
      </span>
    </>
  );
  if (!href) {
    return (
      <button type="button" className={className} {...rest}>
        {inner}
      </button>
    );
  }
  return (
    <a
      href={href}
      className={className}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      {...rest}
    >
      {inner}
    </a>
  );
}

export function ProfileHero({ name, roles, statement, image, imageAlt, actions, footer, children }) {
  return (
    <header className="pp-hero">
      <div className="container">
        <nav className="profile-breadcrumb pp-breadcrumb" aria-label="Breadcrumb">
          <ol className="breadcrumb mb-0">
            <li className="breadcrumb-item">
              <Link to="/">Home</Link>
            </li>
            <li className="breadcrumb-item">
              <Link to="/aboutus">About Us</Link>
            </li>
            <li className="breadcrumb-item active" aria-current="page">{name}</li>
          </ol>
        </nav>
        <div className="pp-hero-grid">
          <div className="pp-hero-text">
            <h1 className="pp-name">{name}</h1>
            <ul className="pp-roles" aria-label="Roles">
              {roles.map((role) => (
                <li key={role}>{role}</li>
              ))}
            </ul>
            <p className="pp-statement">{statement}</p>
            <div className="pp-intro">{children}</div>
            <div className="pp-actions">{actions}</div>
            {footer}
          </div>
          <figure className="pp-portrait">
            <img src={image} alt={imageAlt} />
          </figure>
        </div>
      </div>
    </header>
  );
}

export function ProfileRow({ id, title, note, children }) {
  const headingId = `${id}-heading`;
  return (
    <section className="pp-row" id={id} aria-labelledby={headingId}>
      <div className="pp-row-head">
        <h2 className="pp-row-title" id={headingId}>{title}</h2>
        {note && <p className="pp-row-note">{note}</p>}
      </div>
      <div className="pp-row-body">{children}</div>
    </section>
  );
}

export function ProfileClosing({ title, text, actions, children }) {
  return (
    <section className="pp-closing" aria-labelledby="pp-closing-title">
      <div className="container">
        <div className="pp-closing-inner">
          <h2 className="pp-closing-title" id="pp-closing-title">{title}</h2>
          {text && <p className="pp-closing-text">{text}</p>}
          <div className="pp-actions">{actions}</div>
          {children}
        </div>
      </div>
    </section>
  );
}

export function ProfileDisclosure({ title, items }) {
  return (
    <details className="pp-disclosure">
      <summary>
        <span>{title}</span>
        <i className="bi bi-plus-lg pp-disclosure-icon" aria-hidden="true"></i>
      </summary>
      <ul className="pp-list">
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </details>
  );
}
