import { supabase } from './supabaseClient';

export async function generateWorkoutPlan(preferences) {
  if (!supabase) throw new Error('Supabase is not configured.');
  const { data, error } = await supabase.functions.invoke('generate-workout-plan', {
    body: { action: 'generate', preferences },
  });

  if (error) {
    const message = data?.error || error.message;
    throw new Error(message || 'Could not generate a workout plan.');
  }
  if (!data?.plan) throw new Error(data?.error || 'The plan service returned no workout plan.');
  return data;
}
