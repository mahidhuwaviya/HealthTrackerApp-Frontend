import {
    // Activity, // used by the disabled "Weight" button below
    Droplets,
    Utensils,
    Dumbbell,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";

interface QuickAddModalProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    onAddMeal: () => void;
    onLogWorkout: () => void;
    onLogWater: () => void;
}

export const QuickAddModal = ({ open, onOpenChange, onAddMeal, onLogWorkout, onLogWater }: QuickAddModalProps) => {
    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="glass-card border-primary/10 sm:max-w-md max-w-[95vw] max-h-[90dvh] overflow-y-auto">
                <DialogHeader>
                    <DialogTitle className="gradient-text">Log Daily Metric</DialogTitle>
                </DialogHeader>
                <div className="grid grid-cols-2 gap-4 py-4">
                    <Button
                        variant="outline"
                        className="h-24 flex-col gap-2 border-primary/10 hover:bg-primary/5"
                        onClick={() => {
                            onAddMeal();
                            onOpenChange(false);
                        }}
                    >
                        <Utensils className="text-calories" /> <span>Meal</span>
                    </Button>
                    <Button
                        variant="outline"
                        className="h-24 flex-col gap-2 border-primary/10 hover:bg-primary/5"
                        onClick={() => {
                            onLogWater();
                            onOpenChange(false);
                        }}
                    >
                        <Droplets className="text-water" /> <span>Water</span>
                    </Button>
                    {/*
                      DISABLED: "Weight" had no onClick, so tapping it did nothing.
                      Intended use: a quick weigh-in. The backend already has a WeightEntry
                      table (weight_entry: weight_kg, log_date, profile_id) that nothing writes
                      to yet. To build it:
                        - backend: POST /api/weight { weightKg, date } that saves a WeightEntry
                          and also updates UserProfileData.currentWeightKg (+ BMI), and
                          GET /api/weight?range=... for history;
                        - frontend: a small popup like WaterLogPopup (kg/lbs toggle, convert to
                          kg before sending), then a weight-trend chart on the Health page
                          showing progress toward targetWeightKg.
                      Until then the profile wizard is the only way to change weight.
                    <Button variant="outline" className="h-24 flex-col gap-2 border-primary/10 hover:bg-primary/5">
                        <Activity className="text-heart" /> <span>Weight</span>
                    </Button>
                    */}
                    <Button
                        variant="outline"
                        className="h-24 flex-col gap-2 border-primary/10 hover:bg-primary/5"
                        onClick={() => {
                            onLogWorkout();
                            onOpenChange(false);
                        }}
                    >
                        <Dumbbell className="text-primary" /> <span>Workout</span>
                    </Button>
                </div>
                <Button className="w-full bg-primary text-primary-foreground" onClick={() => onOpenChange(false)}>Done</Button>
            </DialogContent>
        </Dialog>
    );
};
