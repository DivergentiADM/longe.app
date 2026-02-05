export type Json =
    | string
    | number
    | boolean
    | null
    | { [key: string]: Json | undefined }
    | Json[]

export type Database = {
    public: {
        Tables: {
            health_metrics: {
                Row: {
                    created_at: string
                    date: string
                    id: string
                    metric_type: string
                    notes: string | null
                    unit: string | null
                    user_id: string
                    value: number
                }
                Insert: {
                    created_at?: string
                    date: string
                    id?: string
                    metric_type: string
                    notes?: string | null
                    unit?: string | null
                    user_id: string
                    value: number
                }
                Update: {
                    created_at?: string
                    date?: string
                    id?: string
                    metric_type?: string
                    notes?: string | null
                    unit?: string | null
                    user_id?: string
                    value?: number
                }
                Relationships: []
            }
            objectives: {
                Row: {
                    altitude_m: number | null
                    created_at: string
                    description: string | null
                    id: string
                    notes: string | null
                    status: string | null
                    target_date: string | null
                    title: string
                    user_id: string
                }
                Insert: {
                    altitude_m?: number | null
                    created_at?: string
                    description?: string | null
                    id?: string
                    notes?: string | null
                    status?: string | null
                    target_date?: string | null
                    title: string
                    user_id: string
                }
                Update: {
                    altitude_m?: number | null
                    created_at?: string
                    description?: string | null
                    id?: string
                    notes?: string | null
                    status?: string | null
                    target_date?: string | null
                    title: string
                    user_id: string
                }
                Relationships: []
            }
            profiles: {
                Row: {
                    avatar_url: string | null
                    full_name: string | null
                    id: string
                    updated_at: string | null
                    username: string | null
                    website: string | null
                }
                Insert: {
                    avatar_url?: string | null
                    full_name?: string | null
                    id: string
                    updated_at?: string | null
                    username?: string | null
                    website?: string | null
                }
                Update: {
                    avatar_url?: string | null
                    full_name?: string | null
                    id?: string
                    updated_at?: string | null
                    username?: string | null
                    website?: string | null
                }
                Relationships: []
            }
            trainings: {
                Row: {
                    created_at: string
                    date: string
                    distance_km: number | null
                    duration_minutes: number | null
                    elevation_gain_m: number | null
                    id: string
                    intensity: number | null
                    notes: string | null
                    type: string
                    user_id: string
                }
                Insert: {
                    created_at?: string
                    date: string
                    distance_km?: number | null
                    duration_minutes?: number | null
                    elevation_gain_m?: number | null
                    id?: string
                    intensity?: number | null
                    notes?: string | null
                    type: string
                    user_id: string
                }
                Update: {
                    created_at?: string
                    date?: string
                    distance_km?: number | null
                    duration_minutes?: number | null
                    elevation_gain_m?: number | null
                    id?: string
                    intensity?: number | null
                    notes?: string | null
                    type: string
                    user_id: string
                }
                Relationships: []
            }
        }
        Views: {
            [_ in never]: never
        }
        Functions: {
            [_ in never]: never
        }
        Enums: {
            [_ in never]: never
        }
        CompositeTypes: {
            [_ in never]: never
        }
    }
}
