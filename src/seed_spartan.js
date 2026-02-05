
import { createClient } from '@supabase/supabase-js';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Hardcoded for script use, reading from .env manually if needed, or just passed via shell.
// Ideally usage: VITE_SUPABASE_URL=... VITE_SUPABASE_ANON_KEY=... node src/seed_spartan.js
const supabaseUrl = process.env.VITE_SUPABASE_URL;
const supabaseKey = process.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseKey) {
    console.error("Missing environment variables VITE_SUPABASE_URL or VITE_SUPABASE_ANON_KEY");
    process.exit(1);
}

const supabase = createClient(supabaseUrl, supabaseKey);

async function seed() {
    const dataPath = path.resolve(__dirname, 'data/spartan.json');
    const rawData = fs.readFileSync(dataPath, 'utf-8');
    const spartan = JSON.parse(rawData);

    console.log('Seeding Spartan Program...');

    // 1. Insert Program
    const { data: programData, error: programError } = await supabase
        .from('programs')
        .upsert({
            slug: spartan.program.program_id,
            name: spartan.program.name,
            description: spartan.program.description,
            difficulty: spartan.program.difficulty,
            duration_weeks: 3, // Calculated from workout weeks
            tags: spartan.program.tags
        }, { onConflict: 'slug' })
        .select()
        .single();

    if (programError) throw programError;
    const programId = programData.id;
    console.log(`Program created: ${programId}`);

    // 2. Insert Exercises
    console.log('Inserting exercises...');
    for (const ex of spartan.exercise_library) {
        const { error } = await supabase
            .from('exercises')
            .upsert({
                id: ex.exercise_id,
                name: ex.name,
                category: ex.category,
                description: ex.description,
                purpose: ex.purpose,
                equipment: ex.equipment,
                primary_muscles: ex.primary_muscles,
                media: ex.media
            }, { onConflict: 'id' });

        if (error) console.error(`Error inserting exercise ${ex.exercise_id}:`, error);
    }

    // 3. Insert Workouts, Blocks, Items
    console.log('Inserting workouts...');

    // Clean up existing workouts for this program to avoid duplication on re-seed
    const { error: deleteError } = await supabase.from('workouts').delete().eq('program_id', programId);
    if (deleteError) console.error("Error cleaning up workouts:", deleteError);

    for (const [index, w] of spartan.workouts.entries()) {
        const { data: workoutData, error: workoutError } = await supabase
            .from('workouts')
            .insert({
                program_id: programId,
                week: w.week,
                day: w.day,
                workout_order: index + 1,
                title: w.title,
                duration_minutes: w.duration_minutes
            })
            .select()
            .single();

        if (workoutError) {
            console.error(`Error inserting workout ${w.title}:`, workoutError);
            continue;
        }

        const workoutId = workoutData.id;

        if (w.blocks) {
            for (const [bIndex, b] of w.blocks.entries()) {
                const { data: blockData, error: blockError } = await supabase
                    .from('workout_blocks')
                    .insert({
                        workout_id: workoutId,
                        block_order: bIndex + 1,
                        type: b.type,
                        title: b.title
                    })
                    .select()
                    .single();

                if (blockError) {
                    console.error(`Error inserting block ${b.title}:`, blockError);
                    continue;
                }

                const blockId = blockData.id;

                if (b.items) {
                    const itemsToInsert = b.items.map((item, iIndex) => ({
                        block_id: blockId,
                        exercise_id: item.exercise_id,
                        item_order: iIndex + 1,
                        prescription: item.prescription || {},
                        notes: item.prescription?.notes || null
                    }));

                    const { error: itemsError } = await supabase
                        .from('workout_items')
                        .insert(itemsToInsert);

                    if (itemsError) console.error("Error inserting items:", itemsError);
                }
            }
        }
    }

    console.log('Seeding complete!');
}

seed().catch(console.error);
