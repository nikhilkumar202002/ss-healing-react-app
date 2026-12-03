import CourseBanner from '@/sections/course/CourseBanner';
import CourseCards from '@/sections/course/CourseCards';
import ExploreServices from '@/components/ExploreServices';

export default function CoursePage() {
  return (
    <>
      <CourseBanner />
      <CourseCards />
      <ExploreServices currentPage="courses" />
    </>
  );
}
