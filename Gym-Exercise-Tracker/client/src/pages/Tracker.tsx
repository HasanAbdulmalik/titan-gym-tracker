import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Trash2, Save, Activity, HeartPulse, Scale, Info, Dumbbell } from "lucide-react";
import { CyberLayout } from "@/components/CyberLayout";
import { EXERCISES, useCreateWorkout, type Exercise } from "@/hooks/use-workouts";
import { useToast } from "@/hooks/use-toast";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";

// Types
interface WorkoutEntry {
  id: string;
  name: string;
  sets: number;
  reps: number;
  calories: number;
  exercise: Exercise;
}

export default function Tracker() {
  // BMI State
  const [weight, setWeight] = useState<string>("");
  const [height, setHeight] = useState<string>("");
  const [bmi, setBmi] = useState<number | null>(null);

  // Workout State
  const [selectedExercise, setSelectedExercise] = useState<string>("");
  const [sets, setSets] = useState<string>("3");
  const [reps, setReps] = useState<string>("10");
  const [entries, setEntries] = useState<WorkoutEntry[]>([]);
  const [isFinishDialogOpen, setIsFinishDialogOpen] = useState(false);

  const { toast } = useToast();
  const createWorkout = useCreateWorkout();

  // Logic
  const calculateBMI = () => {
    const w = parseFloat(weight);
    const h = parseFloat(height);
    if (!w || !h) return;
    const val = w / Math.pow(h / 100, 2);
    setBmi(val);
  };

  const addExercise = () => {
    if (!selectedExercise) return;
    
    const s = parseInt(sets) || 0;
    const r = parseInt(reps) || 0;
    const ex = EXERCISES[selectedExercise];
    
    if (s <= 0 || r <= 0) return;

    const calories = s * r * ex.factor;
    
    setEntries(prev => [
      {
        id: crypto.randomUUID(),
        name: selectedExercise,
        sets: s,
        reps: r,
        calories,
        exercise: ex
      },
      ...prev
    ]);

    // Reset basics but keep sets/reps as they often repeat
    setSelectedExercise("");
  };

  const removeEntry = (id: string) => {
    setEntries(prev => prev.filter(e => e.id !== id));
  };

  const getTotalStats = () => {
    const totalCals = entries.reduce((acc, curr) => acc + curr.calories, 0);
    const totalSets = entries.reduce((acc, curr) => acc + curr.sets, 0);
    const totalDuration = entries.length * 5 + totalSets * 2; // Rough estimate
    return { totalCals, totalSets, totalDuration };
  };

  const handleFinishWorkout = async () => {
    const stats = getTotalStats();
    try {
      await createWorkout.mutateAsync({
        totalCalories: stats.totalCals,
        totalSets: stats.totalSets,
        durationMinutes: stats.totalDuration,
        entries: entries.map(e => ({
          name: e.name,
          sets: e.sets,
          reps: e.reps,
          calories: e.calories
        }))
      });
      
      setIsFinishDialogOpen(false);
      setEntries([]);
      setWeight("");
      setHeight("");
      setBmi(null);
      
      toast({
        title: "SYSTEM UPDATE: SUCCESS",
        description: "Workout data synchronized to main server.",
        variant: "default",
        className: "bg-primary/10 border-primary text-primary font-mono",
      });
    } catch (err) {
      toast({
        title: "SYSTEM ERROR",
        description: "Failed to sync data. Check connection.",
        variant: "destructive",
      });
    }
  };

  const bmiStatus = bmi ? (
    bmi < 18.5 ? { label: "UNDERWEIGHT", color: "text-blue-400" } :
    bmi < 25 ? { label: "OPTIMAL", color: "text-primary" } :
    bmi < 30 ? { label: "OVERWEIGHT", color: "text-orange-400" } :
    { label: "OBESE", color: "text-red-500" }
  ) : null;

  return (
    <CyberLayout>
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* LEFT COLUMN: Tools */}
        <div className="lg:col-span-5 space-y-8">
          
          {/* BIOSCANNER (BMI) */}
          <section className="cyber-card p-6 rounded-lg relative group">
            <div className="absolute top-0 right-0 p-2 opacity-50 group-hover:opacity-100 transition-opacity">
              <Scale className="w-5 h-5 text-secondary" />
            </div>
            <h2 className="text-xl text-secondary mb-6 flex items-center gap-2">
              <Activity className="w-5 h-5" /> BIOSCANNER
            </h2>
            
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-xs uppercase text-muted-foreground tracking-widest">Weight (kg)</label>
                  <input 
                    type="number" 
                    value={weight}
                    onChange={(e) => setWeight(e.target.value)}
                    className="cyber-input w-full p-3 text-lg font-bold bg-background" 
                    placeholder="0.0"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs uppercase text-muted-foreground tracking-widest">Height (cm)</label>
                  <input 
                    type="number" 
                    value={height}
                    onChange={(e) => setHeight(e.target.value)}
                    className="cyber-input w-full p-3 text-lg font-bold bg-background" 
                    placeholder="0"
                  />
                </div>
              </div>

              <button 
                onClick={calculateBMI}
                className="w-full cyber-button-secondary py-3 mt-2"
              >
                Execute Scan
              </button>

              {bmi && bmiStatus && (
                <motion.div 
                  initial={{ opacity: 0, height: 0 }} 
                  animate={{ opacity: 1, height: "auto" }}
                  className="mt-4 p-4 border border-border bg-black/40 rounded"
                >
                  <div className="flex justify-between items-end mb-2">
                    <span className="text-sm text-muted-foreground">BMI INDEX</span>
                    <span className={`text-2xl font-bold ${bmiStatus.color}`}>{bmi.toFixed(1)}</span>
                  </div>
                  <div className="w-full h-2 bg-muted rounded-full overflow-hidden mb-2">
                    <div 
                      className={`h-full transition-all duration-1000 ${bmiStatus.color.replace('text-', 'bg-')}`} 
                      style={{ width: `${Math.min(Math.max((bmi / 40) * 100, 0), 100)}%` }}
                    />
                  </div>
                  <div className={`text-center font-bold tracking-widest text-sm ${bmiStatus.color}`}>
                    STATUS: {bmiStatus.label}
                  </div>
                </motion.div>
              )}
            </div>
          </section>

          {/* PROTOCOL INPUT (Logger) */}
          <section className="cyber-card p-6 rounded-lg border-t-2 border-primary">
            <h2 className="text-xl text-primary mb-6 flex items-center gap-2">
              <HeartPulse className="w-5 h-5" /> PROTOCOL INPUT
            </h2>
            
            <div className="space-y-4">
              <div className="space-y-2">
                <label className="text-xs uppercase text-muted-foreground tracking-widest">Select Exercise</label>
                <Select value={selectedExercise} onValueChange={setSelectedExercise}>
                  <SelectTrigger className="cyber-input w-full border-border bg-background py-6">
                    <SelectValue placeholder="CHOOSE MODULE..." />
                  </SelectTrigger>
                  <SelectContent className="bg-card border-border text-foreground max-h-80">
                    {Object.keys(EXERCISES).map(key => (
                      <SelectItem key={key} value={key} className="focus:bg-primary/20 focus:text-primary">
                        {key}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-xs uppercase text-muted-foreground tracking-widest">Sets</label>
                  <input 
                    type="number" 
                    value={sets}
                    onChange={(e) => setSets(e.target.value)}
                    className="cyber-input w-full p-3 text-lg font-bold bg-background text-center" 
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs uppercase text-muted-foreground tracking-widest">Reps / Mins</label>
                  <input 
                    type="number" 
                    value={reps}
                    onChange={(e) => setReps(e.target.value)}
                    className="cyber-input w-full p-3 text-lg font-bold bg-background text-center" 
                  />
                </div>
              </div>

              <button 
                onClick={addExercise}
                disabled={!selectedExercise}
                className="w-full cyber-button-primary py-4 mt-4 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <Plus className="w-5 h-5" /> Add to Sequence
              </button>
            </div>
          </section>

        </div>

        {/* RIGHT COLUMN: Log */}
        <div className="lg:col-span-7 flex flex-col h-full">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-foreground tracking-widest flex items-center gap-3">
              <span className="w-2 h-8 bg-primary block animate-pulse"></span>
              SESSION LOG
            </h2>
            <div className="text-right">
              <div className="text-xs text-muted-foreground uppercase tracking-wider">Total Burn</div>
              <div className="text-xl font-bold text-primary font-mono">
                {entries.reduce((acc, curr) => acc + curr.calories, 0).toFixed(0)} KCAL
              </div>
            </div>
          </div>

          <div className="flex-1 space-y-4 mb-8">
            <AnimatePresence>
              {entries.length === 0 ? (
                <motion.div 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="h-64 border-2 border-dashed border-border rounded-lg flex flex-col items-center justify-center text-muted-foreground"
                >
                  <Dumbbell className="w-12 h-12 mb-4 opacity-20" />
                  <p className="font-mono tracking-widest text-sm">NO DATA DETECTED</p>
                  <p className="text-xs opacity-50 mt-1">Initiate protocol to begin tracking</p>
                </motion.div>
              ) : (
                entries.map((entry) => (
                  <motion.div
                    key={entry.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 20 }}
                    className="cyber-card p-4 rounded flex items-center gap-4 group"
                  >
                  <div className="w-16 h-16 bg-black/50 rounded flex items-center justify-center border border-border shrink-0">
                    {entry.exercise.icon && React.createElement(entry.exercise.icon, { className: "w-8 h-8 text-primary" })}
                  </div>
                    
                    <div className="flex-1 min-w-0">
                      <h3 className="font-bold text-lg truncate text-foreground group-hover:text-primary transition-colors">
                        {entry.name}
                      </h3>
                      <div className="flex items-center gap-4 text-sm font-mono text-muted-foreground mt-1">
                        <span className="bg-card px-2 py-0.5 rounded border border-border">
                          <span className="text-secondary">{entry.sets}</span> SETS
                        </span>
                        <span className="text-muted-foreground">×</span>
                        <span className="bg-card px-2 py-0.5 rounded border border-border">
                          <span className="text-secondary">{entry.reps}</span> REPS
                        </span>
                      </div>
                    </div>

                    <div className="text-right mr-4">
                      <div className="text-xs text-muted-foreground uppercase">Burn</div>
                      <div className="text-lg font-bold text-primary">{entry.calories.toFixed(0)}</div>
                    </div>

                    <button
                      onClick={() => removeEntry(entry.id)}
                      className="opacity-0 group-hover:opacity-100 p-2 hover:bg-destructive/20 hover:text-destructive rounded transition-all"
                    >
                      <Trash2 className="w-5 h-5" />
                    </button>
                  </motion.div>
                ))
              )}
            </AnimatePresence>
          </div>

          <button
            onClick={() => setIsFinishDialogOpen(true)}
            disabled={entries.length === 0}
            className="w-full mt-auto py-5 bg-primary text-black font-bold text-xl uppercase tracking-widest hover:bg-primary/90 transition-all disabled:opacity-30 disabled:cursor-not-allowed rounded-md"
          >
            Complete Mission
          </button>
        </div>
      </div>

      {/* Finish Dialog */}
      <Dialog open={isFinishDialogOpen} onOpenChange={setIsFinishDialogOpen}>
        <DialogContent className="bg-card border-primary text-foreground sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="text-2xl font-display text-primary tracking-widest text-center">
              MISSION ACCOMPLISHED
            </DialogTitle>
            <DialogDescription className="text-center font-mono text-muted-foreground pt-2">
              Summary of your physical exertion protocol.
            </DialogDescription>
          </DialogHeader>
          
          <div className="grid grid-cols-2 gap-4 py-6">
            <div className="bg-black/40 p-4 rounded border border-border text-center">
              <div className="text-xs uppercase text-muted-foreground mb-1">Total Sets</div>
              <div className="text-3xl font-bold text-secondary font-mono">{getTotalStats().totalSets}</div>
            </div>
            <div className="bg-black/40 p-4 rounded border border-border text-center">
              <div className="text-xs uppercase text-muted-foreground mb-1">Caloric Burn</div>
              <div className="text-3xl font-bold text-primary font-mono">{getTotalStats().totalCals.toFixed(0)}</div>
            </div>
          </div>

          <DialogFooter className="flex-col sm:flex-col gap-3">
            <Button 
              className="w-full cyber-button-primary h-12 text-lg" 
              onClick={handleFinishWorkout}
              disabled={createWorkout.isPending}
            >
              {createWorkout.isPending ? "SAVING DATA..." : "SAVE TO ARCHIVE"}
            </Button>
            <Button 
              variant="ghost" 
              className="w-full hover:bg-white/5 text-muted-foreground hover:text-foreground"
              onClick={() => setIsFinishDialogOpen(false)}
            >
              DISCARD DATA
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </CyberLayout>
  );
}
