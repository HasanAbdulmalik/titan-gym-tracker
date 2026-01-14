import { useWorkouts } from "@/hooks/use-workouts";
import { CyberLayout } from "@/components/CyberLayout";
import { Calendar, Clock, Activity, Flame } from "lucide-react";
import { format } from "date-fns";

export default function History() {
  const { data: workouts, isLoading, error } = useWorkouts();

  if (isLoading) {
    return (
      <CyberLayout>
        <div className="flex flex-col items-center justify-center h-[60vh] gap-4">
          <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
          <p className="text-primary font-mono animate-pulse tracking-widest">LOADING ARCHIVES...</p>
        </div>
      </CyberLayout>
    );
  }

  if (error) {
    return (
      <CyberLayout>
        <div className="text-destructive text-center p-12 bg-destructive/10 border border-destructive rounded-lg">
          <h2 className="text-2xl font-bold mb-2">SYSTEM FAILURE</h2>
          <p>{error.message}</p>
        </div>
      </CyberLayout>
    );
  }

  return (
    <CyberLayout>
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center justify-between mb-8 border-b border-border pb-4">
          <h1 className="text-3xl font-bold text-primary tracking-widest font-display">
            DATA ARCHIVES
          </h1>
          <div className="text-sm font-mono text-muted-foreground">
            ENTRIES: <span className="text-foreground">{workouts?.length || 0}</span>
          </div>
        </div>

        <div className="space-y-6">
          {workouts?.length === 0 ? (
            <div className="text-center py-20 opacity-50">
              <Activity className="w-16 h-16 mx-auto mb-4" />
              <p className="font-mono text-xl">NO RECORDS FOUND</p>
            </div>
          ) : (
            workouts?.map((workout) => (
              <div 
                key={workout.id} 
                className="cyber-card p-6 rounded-lg group hover:border-primary/50 transition-all"
              >
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                  
                  {/* Header info */}
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <span className="w-2 h-2 bg-primary rounded-full"></span>
                      <h3 className="font-bold text-lg text-foreground font-mono">
                        {workout.createdAt ? format(new Date(workout.createdAt), "MMM dd, yyyy • HH:mm") : "UNKNOWN DATE"}
                      </h3>
                    </div>
                    <div className="flex items-center gap-6 text-sm text-muted-foreground">
                      <div className="flex items-center gap-2">
                        <Clock className="w-4 h-4 text-secondary" />
                        <span>{workout.durationMinutes || 45} MIN</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Activity className="w-4 h-4 text-secondary" />
                        <span>{workout.totalSets} SETS</span>
                      </div>
                    </div>
                  </div>

                  {/* Stats Box */}
                  <div className="bg-black/40 px-6 py-3 rounded border border-border flex items-center gap-4 min-w-[180px]">
                    <div className="p-2 bg-primary/10 rounded-full">
                      <Flame className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <div className="text-xs uppercase text-muted-foreground font-bold tracking-wider">Burned</div>
                      <div className="text-2xl font-bold text-primary font-mono leading-none">
                        {workout.totalCalories.toFixed(0)}
                      </div>
                    </div>
                  </div>

                </div>

                {/* Expanded Details Preview (First 3 items) */}
                <div className="mt-6 pt-4 border-t border-border grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2">
                  {workout.entries.slice(0, 3).map((entry: any, i: number) => (
                    <div key={i} className="flex items-center gap-2 text-xs text-muted-foreground bg-white/5 p-2 rounded">
                      <span className="text-secondary font-bold">{entry.sets}x{entry.reps}</span>
                      <span className="truncate">{entry.name}</span>
                    </div>
                  ))}
                  {workout.entries.length > 3 && (
                    <div className="flex items-center justify-center text-xs text-muted-foreground italic">
                      +{workout.entries.length - 3} more exercises
                    </div>
                  )}
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </CyberLayout>
  );
}
