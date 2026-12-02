import CourseBanner from '@/sections/course/CourseBanner';
import CourseCards from '@/sections/course/CourseCards';
import ExploreServices from '@/components/ExploreServices';
import ServiceBookingModal from '@/components/modals/ServiceBookingModal';

export default function CoursePage() {
  return (
    <>
      <CourseBanner />
      <CourseCards />
      <ExploreServices currentPage="courses" />
      <ServiceBookingModal />
    </>
  );
}
