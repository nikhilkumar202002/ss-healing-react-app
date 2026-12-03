/**
 * Site-wide enquiry modal (rendered once in Layout).
 *
 * Open it with Bootstrap's data API from any button or link:
 *   <button data-bs-toggle="modal" data-bs-target="#enquiryModal" data-service-slug="reiki-healing">
 *   <button data-bs-toggle="modal" data-bs-target="#enquiryModal" data-founder="sravanti">
 * or from code with openEnquiryModal(options), or with a URL such as
 *   /services?enquire=therapeutic-yoga   (also ?service= / ?training= / ?course= / ?workshop=)
 *
 * Bootstrap handles the focus trap, Escape and returning focus to the trigger;
 * this component moves focus to the first field when the dialog opens.
 */
import { useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { Modal } from 'bootstrap';
import EnquiryForm from '@/components/enquiry/EnquiryForm';
import { ENQUIRY_MODAL_ID } from '@/config/enquiry';
import { OPEN_ENQUIRY_EVENT, optionsFromTrigger } from '@/lib/enquiryModal';

const TITLE_ID = `${ENQUIRY_MODAL_ID}Title`;
const SLUG = /^[a-z0-9-]{1,100}$/;
const URL_PARAMS = ['enquire', 'service', 'training', 'course', 'workshop'];

export default function EnquiryModal() {
  const modalRef = useRef(null);
  const returnFocusRef = useRef(null);
  const succeededRef = useRef(false);
  const { pathname, search } = useLocation();

  // The form is mounted on first open only, so pages don't call the API needlessly.
  const [state, setState] = useState({ opened: false, options: {}, key: 0 });
  const stateRef = useRef(state);

  const applyOptions = (options) => {
    const prev = stateRef.current;
    const changed = JSON.stringify(prev.options) !== JSON.stringify(options);
    // Keep what the visitor typed when the same form is reopened; start fresh otherwise.
    const fresh = !prev.opened || changed || succeededRef.current;
    if (fresh) succeededRef.current = false;
    const next = { opened: true, options, key: fresh ? prev.key + 1 : prev.key };
    stateRef.current = next;
    setState(next);
  };

  useEffect(() => {
    const el = modalRef.current;
    if (!el) return undefined;

    const onShow = (event) => {
      // Opened by a data-bs-toggle trigger: read its data-* options.
      if (event.relatedTarget) applyOptions(optionsFromTrigger(event.relatedTarget));
    };
    const onShown = () => {
      el.querySelector('.ssr-enquiry input:not([type="hidden"]):not([tabindex="-1"])')?.focus();
    };
    const onHidden = () => {
      // Bootstrap restores focus for data-api triggers; do the same for programmatic opens.
      const target = returnFocusRef.current;
      returnFocusRef.current = null;
      if (target && document.contains(target)) target.focus();
    };
    const onOpenRequest = (event) => {
      const active = document.activeElement;
      returnFocusRef.current = active && active !== document.body ? active : null;
      applyOptions(event.detail || {});
      Modal.getOrCreateInstance(el).show();
    };

    el.addEventListener('show.bs.modal', onShow);
    el.addEventListener('shown.bs.modal', onShown);
    el.addEventListener('hidden.bs.modal', onHidden);
    window.addEventListener(OPEN_ENQUIRY_EVENT, onOpenRequest);
    return () => {
      el.removeEventListener('show.bs.modal', onShow);
      el.removeEventListener('shown.bs.modal', onShown);
      el.removeEventListener('hidden.bs.modal', onHidden);
      window.removeEventListener(OPEN_ENQUIRY_EVENT, onOpenRequest);
    };
  }, []);

  // Campaign / deep links: ?enquire=<service-slug> opens the modal preselected.
  useEffect(() => {
    const params = new URLSearchParams(search);
    const key = URL_PARAMS.find((k) => params.has(k));
    if (!key) return undefined;
    const value = (params.get(key) || '').trim().toLowerCase();
    const options = SLUG.test(value) ? { defaultServiceSlug: value } : {};
    const timer = setTimeout(() => {
      applyOptions(options);
      if (modalRef.current) Modal.getOrCreateInstance(modalRef.current).show();
    }, 400);
    return () => clearTimeout(timer);
  }, [pathname, search]);

  const hide = () => {
    if (modalRef.current) Modal.getOrCreateInstance(modalRef.current).hide();
  };

  return (
    <div
      ref={modalRef}
      className="modal fade popup-booking-modal ssr-enquiry-modal"
      id={ENQUIRY_MODAL_ID}
      tabIndex="-1"
      aria-labelledby={TITLE_ID}
      aria-hidden="true"
    >
      <div className="modal-dialog modal-dialog-centered modal-lg modal-dialog-scrollable">
        <div className="modal-content border-0 position-relative">
          <button type="button" className="btn-close-booking-modal" data-bs-dismiss="modal" aria-label="Close enquiry form">
            <i className="bi bi-x-lg" aria-hidden="true"></i>
          </button>
          <div className="modal-body p-4 p-md-5">
            {state.opened && (
              <EnquiryForm
                key={state.key}
                displayMode="modal"
                headingId={TITLE_ID}
                onBeforeHome={hide}
                onSuccess={() => {
                  succeededRef.current = true;
                }}
                {...state.options}
              />
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
