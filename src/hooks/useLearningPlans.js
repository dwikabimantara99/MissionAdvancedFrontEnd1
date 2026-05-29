import { useEffect } from "react";
import { useLearningPlanStore } from "../stores/learningPlanStore.js";

export function useLearningPlans() {
  const createPlan = useLearningPlanStore((state) => state.createPlan);
  const editPlan = useLearningPlanStore((state) => state.editPlan);
  const error = useLearningPlanStore((state) => state.error);
  const fetchPlans = useLearningPlanStore((state) => state.fetchPlans);
  const isMutating = useLearningPlanStore((state) => state.isMutating);
  const plans = useLearningPlanStore((state) => state.plans);
  const removePlan = useLearningPlanStore((state) => state.removePlan);
  const status = useLearningPlanStore((state) => state.status);

  useEffect(() => {
    if (status === "idle") {
      fetchPlans();
    }
  }, [fetchPlans, status]);

  return {
    createPlan,
    editPlan,
    error,
    isLoading: status === "loading",
    isMutating,
    plans,
    refreshPlans: fetchPlans,
    removePlan,
    status
  };
}
