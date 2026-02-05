import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { supabase } from '../lib/supabase';
import { ArrowLeft, Clock, Info, Play, X, Dumbbell } from 'lucide-react';
import './WorkoutDetail.css';

// Types (simplified for this view)
type WorkoutDetailData = {
    id: string;
    title: string;
    duration_minutes: number;
    objective: string;
    workout_blocks: {
        id: string;
        title: string;
        type: string;
        block_order: number;
        workout_items: {
            id: string;
            item_order: number;
            prescription: any;
            notes: string;
            exercises: {
                id: string;
                name: string;
                media: any;
                description: string;
                primary_muscles: string[];
                purpose: string;
            };
        }[];
    }[];
};

export function WorkoutDetail() {
    const { workoutId } = useParams();
    const navigate = useNavigate();
    const [workout, setWorkout] = useState<WorkoutDetailData | null>(null);
    const [loading, setLoading] = useState(true);
    const [selectedExercise, setSelectedExercise] = useState<any | null>(null);

    useEffect(() => {
        async function fetchWorkout() {
            if (!workoutId) return;

            const { data, error } = await supabase
                .from('workouts')
                .select(`
          id, title, duration_minutes, objective,
          workout_blocks (
            id, title, type, block_order,
            workout_items (
              id, item_order, prescription, notes,
              exercises (
                id, name, media, description, primary_muscles, purpose
              )
            )
          )
        `)
                .eq('id', workoutId)
                .single();

            if (error) {
                console.error(error);
            } else if (data) {
                // Sort blocks and items
                const sortedData = {
                    ...data,
                    workout_blocks: data.workout_blocks
                        .sort((a, b) => a.block_order - b.block_order)
                        .map(block => ({
                            ...block,
                            workout_items: block.workout_items.sort((a, b) => a.item_order - b.item_order)
                        }))
                };
                // @ts-ignore - Supabase types are tricky with nested relations sometimes
                setWorkout(sortedData);
            }
            setLoading(false);
        }
        fetchWorkout();
    }, [workoutId]);

    if (loading) return <div className="p-4">Loading workout...</div>;
    if (!workout) return <div className="p-4">Workout not found</div>;

    return (
        <div className="workout-detail">
            {/* Header */}
            <header className="detail-header">
                <button className="back-btn" onClick={() => navigate(-1)}>
                    <ArrowLeft size={24} />
                </button>
                <div className="header-content">
                    <span className="subtitle">Workout</span>
                    <h1>{workout.title}</h1>
                    <div className="meta-info">
                        <span className="duration"><Clock size={16} /> {workout.duration_minutes} min</span>
                    </div>
                </div>
            </header>

            {/* Objective */}
            <section className="objective-card">
                <h3>Objective</h3>
                <p>{workout.objective || "Complete all blocks with focus."}</p>
            </section>

            {/* Blocks */}
            <div className="blocks-list">
                {workout.workout_blocks.map((block) => (
                    <div key={block.id} className="block-card">
                        <div className={`block-header type-${block.type}`}>
                            <span className="block-type">{block.type}</span>
                            <h3>{block.title || block.type.toUpperCase()}</h3>
                        </div>

                        <div className="items-list">
                            {block.workout_items.map((item) => (
                                <div
                                    key={item.id}
                                    className="exercise-item"
                                    onClick={() => setSelectedExercise(item.exercises)}
                                >
                                    <div className="exercise-icon">
                                        {item.exercises.media?.thumbnail ? (
                                            <img src={`/assets/${item.exercises.media.thumbnail}`} alt="" className="thumb-icon" onError={(e) => {
                                                // Fallback to icon if image fails (since we don't have images yet)
                                                (e.target as HTMLImageElement).style.display = 'none';
                                                (e.target as HTMLImageElement).nextElementSibling?.removeAttribute('hidden');
                                            }} />
                                        ) : null}
                                        <Dumbbell size={24} hidden={!!item.exercises.media?.thumbnail} />
                                    </div>

                                    <div className="exercise-info">
                                        <h4>{item.exercises.name}</h4>
                                        <div className="prescription">
                                            {formatPrescription(item.prescription)}
                                        </div>
                                    </div>

                                    <button className="info-btn">
                                        <Info size={20} />
                                    </button>
                                </div>
                            ))}
                        </div>
                    </div>
                ))}
            </div>

            {/* Exercise Modal */}
            {selectedExercise && (
                <div className="modal-overlay" onClick={() => setSelectedExercise(null)}>
                    <div className="modal-content" onClick={e => e.stopPropagation()}>
                        <button className="close-btn" onClick={() => setSelectedExercise(null)}>
                            <X size={24} />
                        </button>

                        <div className="modal-header">
                            <h2>{selectedExercise.name}</h2>
                            <div className="tags">
                                {selectedExercise.primary_muscles?.map((m: string) => (
                                    <span key={m} className="muscle-tag">{m.replace('_', ' ')}</span>
                                ))}
                            </div>
                        </div>

                        <div className="modal-body">
                            <p className="purpose"><strong>Purpose:</strong> {selectedExercise.purpose}</p>
                            <p className="description">{selectedExercise.description}</p>

                            {/* Placeholder for video */}
                            <div className="video-placeholder">
                                <Play size={48} />
                                <span>Watch Demo</span>
                            </div>
                        </div>

                        <div className="modal-footer">
                            <button className="btn-primary" onClick={() => setSelectedExercise(null)}>
                                Close
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}

function formatPrescription(Rx: any) {
    if (!Rx) return '';
    const parts = [];
    if (Rx.sets) parts.push(`${Rx.sets} Sets`);
    if (Rx.reps) parts.push(`${Rx.reps} Reps`);
    if (Rx.duration) parts.push(Rx.duration);
    if (Rx.notes) parts.push(Rx.notes);
    return parts.join(' • ');
}
