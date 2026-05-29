import { create } from "zustand";
import {
  addLearningPlan,
  deleteLearningPlan,
  getLearningPlans,
  updateLearningPlan
} from "../services/api/learningPlans.js";

export const useLearningPlanStore = create((set, get) => ({
  error: "",
  isMutating: false,
  plans: [],
  status: "idle",

  fetchPlans: async () => {
    set({ error: "", status: "loading" });

    try {
      const plans = await getLearningPlans();
      set({ plans, status: "success" });
    } catch (error) {
      set({ error: error.message, status: "error" });
    }
  },

  createPlan: async (plan) => {
    set({ error: "", isMutating: true });

    try {
      const createdPlan = await addLearningPlan(plan);
      set((state) => ({
        isMutating: false,
        plans: [createdPlan, ...state.plans]
      }));
      return createdPlan;
    } catch (error) {
      set({ error: error.message, isMutating: false });
      throw error;
    }
  },

  editPlan: async (planId, plan) => {
    set({ error: "", isMutating: true });

    try {
      const updatedPlan = await updateLearningPlan(planId, plan);
      set((state) => ({
        isMutating: false,
        plans: state.plans.map((currentPlan) =>
          currentPlan.id === planId ? updatedPlan : currentPlan
        )
      }));
      return updatedPlan;
    } catch (error) {
      set({ error: error.message, isMutating: false });
      throw error;
    }
  },

  removePlan: async (planId) => {
    const previousPlans = get().plans;
    set({
      error: "",
      isMutating: true,
      plans: previousPlans.filter((plan) => plan.id !== planId)
    });

    try {
      await deleteLearningPlan(planId);
      set({ isMutating: false });
      return planId;
    } catch (error) {
      set({ error: error.message, isMutating: false, plans: previousPlans });
      throw error;
    }
  }
}));
