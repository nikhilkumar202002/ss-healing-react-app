import CustomerStoriesGrid from '@/sections/stories/CustomerStoriesGrid';
import TestimonialImageModal from '@/sections/stories/TestimonialImageModal';

export default function CustomerStoriesPage() {
  return (
    <>
      <main className="stories-page-wrapper">
        <CustomerStoriesGrid />
      </main>
      {/* Lightbox Modal for Full-Size Screenshot View */}
      <TestimonialImageModal />
    </>
  );
}
