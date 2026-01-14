import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { api, type InsertWorkout, type Workout } from "@shared/routes";
import { 
  Dumbbell, 
  Bike, 
  Footprints, 
  Heart, 
  Activity, 
  ArrowUp, 
  ArrowDown, 
  ChevronUp, 
  ChevronDown,
  Target,
  Zap,
  Timer
} from "lucide-react";
import React from "react";

export function useWorkouts() {
  return useQuery({
    queryKey: [api.workouts.list.path],
    queryFn: async () => {
      const res = await fetch(api.workouts.list.path);
      if (!res.ok) throw new Error("Failed to fetch workouts");
      return api.workouts.list.responses[200].parse(await res.json());
    },
  });
}

export function useCreateWorkout() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (data: InsertWorkout) => {
      const res = await fetch(api.workouts.create.path, {
        method: api.workouts.create.method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      
      if (!res.ok) {
        if (res.status === 400) {
          const error = await res.json();
          throw new Error(error.message || "Validation failed");
        }
        throw new Error("Failed to create workout");
      }
      return api.workouts.create.responses[201].parse(await res.json());
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [api.workouts.list.path] });
    },
  });
}

export interface Exercise {
  name: string;
  icon: React.ElementType;
  factor: number;
}

export const EXERCISES: Record<string, Exercise> = {
  "Pushups": { icon: Activity, factor: 0.5 },
  "Squats": { icon: ArrowDown, factor: 0.6 },
  "Bench Press": { icon: Dumbbell, factor: 0.8 },
  "Deadlift": { icon: ChevronUp, factor: 1.5 },
  "Pull-ups": { icon: ArrowUp, factor: 1.0 },
  "Dumbbell Rows": { icon: Dumbbell, factor: 0.7 },
  "Overhead Press": { icon: ChevronUp, factor: 0.7 },
  "Lunges": { icon: ArrowDown, factor: 0.5 },
  "Burpees": { icon: Zap, factor: 1.2 },
  "Plank (mins)": { icon: Timer, factor: 3.0 },
  "Bicep Curls": { icon: Dumbbell, factor: 0.3 },
  "Tricep Dips": { icon: ChevronDown, factor: 0.4 },
  "Leg Press": { icon: ArrowDown, factor: 0.9 },
  "Lat Pulldown": { icon: ArrowDown, factor: 0.6 },
  "Sit-ups": { icon: Target, factor: 0.4 },
  "Mountain Climbers": { icon: Activity, factor: 0.8 },
  "Leg Extensions": { icon: Activity, factor: 0.5 },
  "Lateral Raises": { icon: Dumbbell, factor: 0.4 },
  "Treadmill (mins)": { icon: Footprints, factor: 10.0 },
  "Cycling (mins)": { icon: Bike, factor: 8.0 },
};
