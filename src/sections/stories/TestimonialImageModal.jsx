// Converted from inline markup in customersstories.php
export default function TestimonialImageModal() {
  return (
    <div
      className="modal fade"
      id="testimonialImageModal"
      tabIndex="-1"
      aria-labelledby="testimonialImageModalLabel"
      aria-hidden="true"
    >
      <div className="modal-dialog modal-dialog-centered testimonial-modal-dialog">
        <div
          className="modal-content border-0 bg-dark bg-opacity-75 shadow-none"
          style={{ backdropFilter: "blur(8px)" }}
        >
          <div className="modal-header border-0 pb-0 justify-content-end">
            <button
              type="button"
              className="btn-close btn-close-white"
              data-bs-dismiss="modal"
              aria-label="Close"
            ></button>
          </div>
          <div className="modal-body text-center p-2 p-md-3">
            <img id="modalTestimonialImg" className="testimonial-modal-img" alt="Client Feedback Note" />
          </div>
        </div>
      </div>
    </div>
  );
}
