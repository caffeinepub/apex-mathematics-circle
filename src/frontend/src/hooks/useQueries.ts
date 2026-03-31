import { useMutation } from "@tanstack/react-query";
import { useActor } from "./useActor";

export interface ApplicationData {
  name: string;
  grade: string;
  interests: string;
  email: string;
}

export function useSubmitApplication() {
  const { actor } = useActor();
  return useMutation({
    mutationFn: async (data: ApplicationData) => {
      if (!actor) throw new Error("Not connected to backend");
      await actor.submitApplication(
        data.name,
        data.grade,
        data.interests,
        data.email,
      );
    },
  });
}
