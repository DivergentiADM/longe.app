import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { supabase } from '../lib/supabase';
import { Database } from '../types/supabase';
import { ChevronDown, ChevronRight, CheckCircle2, Circle } from 'lucide-react';
import './ProgramView.css';

type Workout = Database['public']['Tables']['workouts']['Row'];

export function ProgramView() {
    const [workouts, setWorkouts] = useState<Workout[]>([]);
    const [loading, setLoading] = useState(true);
    const [expandedWeek, setExpandedWeek] = useState<number>(1);
    const navigate = useNavigate();

    useEffect(() => {
        async function fetchProgram() {
            // Hardcoded slug for now, could be dynamic
            const { data: program } = await supabase
                .from('programs')
                .select('id')
                .eq('slug', 'spartan-3-summits-2026')
                .single();

            if (program) {
                const { data } = await supabase
                    .from('workouts')
                    .select('*')
                    .eq('program_id', program.id)
                    .order('workout_order');

                if (data) setWorkouts(data);
            }
            setLoading(false);
        }
        fetchProgram();
    }, []);

    const workoutsByWeek = workouts.reduce((acc, workout) => {
        const week = workout.week;
        if (!acc[week]) acc[week] = [];
        acc[week].push(workout);
        return acc;
    }, {} as Record<number, Workout[]>);

    if (loading) return <div className="p-4">Loading program...</div>;

    return (
        <div className="program-view">
            <header className="page-header">
                <h1>Spartan Hardcore</h1>
                <p className="subtitle">3 Summits • 3 Weeks</p>
            </header>

            <div className="weeks-list">
                {[1, 2, 3].map((week) => (
                    <div key={week} className={`week-group ${expandedWeek === week ? 'expanded' : ''}`}>
                        <div
                            className="week-header"
                            onClick={() => setExpandedWeek(expandedWeek === week ? 0 : week)}
                        >
                            <h3>Week {week}</h3>
                            {expandedWeek === week ? <ChevronDown size={20} /> : <ChevronRight size={20} />}
                        </div>

                        {expandedWeek === week && (
                            <div className="days-list">
                                {workoutsByWeek[week]?.map((workout) => (
                                    <div
                                        key={workout.id}
                                        className="day-card"
                                        onClick={() => navigate(`/workout/${workout.id}`)}
                                    >
                                        <div className="day-status">
                                            <Circle size={18} className="text-muted" />
                                        </div>
                                        <div className="day-info">
                                            <span className="day-label">Day {workout.day}</span>
                                            <h4>{workout.title}</h4>
                                            <span className="duration">{workout.duration_minutes} min</span>
                                        </div>
                                        <ChevronRight size={16} className="text-muted" />
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                ))}
            </div>
        </div>
    );
}
