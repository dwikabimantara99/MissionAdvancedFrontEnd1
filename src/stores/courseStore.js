import { create } from "zustand";
import { addCourse, deleteCourse, getCourses, updateCourse } from "../services/api/courses.js";

export const useCourseStore = create((set, get) => ({
  courses: [],
  error: "",
  isMutating: false,
  status: "idle",

  fetchCourses: async () => {
    set({ error: "", status: "loading" });

    try {
      const courses = await getCourses();
      set({ courses, status: "success" });
    } catch (error) {
      set({ error: error.message, status: "error" });
    }
  },

  createCourse: async (course) => {
    set({ error: "", isMutating: true });

    try {
      const createdCourse = await addCourse(course);
      set((state) => ({
        courses: [createdCourse, ...state.courses],
        isMutating: false
      }));
      return createdCourse;
    } catch (error) {
      set({ error: error.message, isMutating: false });
      throw error;
    }
  },

  editCourse: async (courseId, course) => {
    set({ error: "", isMutating: true });

    try {
      const updatedCourse = await updateCourse(courseId, course);
      set((state) => ({
        courses: state.courses.map((currentCourse) =>
          currentCourse.id === courseId ? updatedCourse : currentCourse
        ),
        isMutating: false
      }));
      return updatedCourse;
    } catch (error) {
      set({ error: error.message, isMutating: false });
      throw error;
    }
  },

  removeCourse: async (courseId) => {
    const previousCourses = get().courses;
    set({
      courses: previousCourses.filter((course) => course.id !== courseId),
      error: "",
      isMutating: true
    });

    try {
      await deleteCourse(courseId);
      set({ isMutating: false });
      return courseId;
    } catch (error) {
      set({ courses: previousCourses, error: error.message, isMutating: false });
      throw error;
    }
  }
}));
