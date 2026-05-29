import { useEffect, useMemo } from "react";
import { useCourseStore } from "../stores/courseStore.js";

export function useCourses(activeCategory, allCategory) {
  const courses = useCourseStore((state) => state.courses);
  const createCourse = useCourseStore((state) => state.createCourse);
  const editCourse = useCourseStore((state) => state.editCourse);
  const error = useCourseStore((state) => state.error);
  const fetchCourses = useCourseStore((state) => state.fetchCourses);
  const isMutating = useCourseStore((state) => state.isMutating);
  const removeCourse = useCourseStore((state) => state.removeCourse);
  const status = useCourseStore((state) => state.status);

  useEffect(() => {
    if (status === "idle") {
      fetchCourses();
    }
  }, [fetchCourses, status]);

  const filteredCourses = useMemo(() => {
    if (activeCategory === allCategory) return courses;
    return courses.filter((course) => course.category === activeCategory);
  }, [activeCategory, allCategory, courses]);

  return {
    courses,
    createCourse,
    editCourse,
    error,
    filteredCourses,
    isLoading: status === "loading",
    isMutating,
    refreshCourses: fetchCourses,
    removeCourse,
    status
  };
}
