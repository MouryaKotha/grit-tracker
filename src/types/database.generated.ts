
export type Json = string | number | boolean | null | { [key: string]: Json | undefined } | Json[]

export type Database = {
  
  "graphql_public": {
          Tables: {
            [_ in never]: never
          }
          Views: {
            [_ in never]: never
          }
          Functions: {
            "graphql":
{ Args: { "extensions"?: Json,"operationName"?: string,"query"?: string,"variables"?: Json }; Returns: Json
                           }
          }
          Enums: {
            [_ in never]: never
          }
          CompositeTypes: {
            [_ in never]: never
          }
        },"public": {
          Tables: {
            "bodyweight_logs": {
                  Row: {
                    "created_at": string,"id": string,"logged_on": string,"owner_id": string,"weight_kg": number
                  }
                  ComputedFields: never
                  Insert: {
                    "created_at"?: string,"id"?: string,"logged_on"?: string,"owner_id"?: string,"weight_kg": number
                  }
                  Update: {
                    "created_at"?: string,"id"?: string,"logged_on"?: string,"owner_id"?: string,"weight_kg"?: number
                  }
                  Relationships: [
                    
                  ]
                },"exercises": {
                  Row: {
                    "created_at": string,"description": string | null,"difficulty": string,"equipment": string,"id": string,"instructions": (string)[],"is_custom": boolean | null,"mechanic": string,"name": string,"owner_id": string | null,"primary_muscles": (string)[],"rep_range_max": number,"rep_range_min": number,"rest_seconds_max": number,"rest_seconds_min": number,"secondary_muscles": (string)[],"slug": string,"tips": (string)[],"updated_at": string
                  }
                  ComputedFields: never
                  Insert: {
                    "created_at"?: string,"description"?: string | null,"difficulty"?: string,"equipment": string,"id"?: string,"instructions"?: (string)[],"is_custom"?: never,"mechanic": string,"name": string,"owner_id"?: string | null,"primary_muscles": (string)[],"rep_range_max"?: number,"rep_range_min"?: number,"rest_seconds_max"?: number,"rest_seconds_min"?: number,"secondary_muscles"?: (string)[],"slug": string,"tips"?: (string)[],"updated_at"?: string
                  }
                  Update: {
                    "created_at"?: string,"description"?: string | null,"difficulty"?: string,"equipment"?: string,"id"?: string,"instructions"?: (string)[],"is_custom"?: never,"mechanic"?: string,"name"?: string,"owner_id"?: string | null,"primary_muscles"?: (string)[],"rep_range_max"?: number,"rep_range_min"?: number,"rest_seconds_max"?: number,"rest_seconds_min"?: number,"secondary_muscles"?: (string)[],"slug"?: string,"tips"?: (string)[],"updated_at"?: string
                  }
                  Relationships: [
                    
                  ]
                },"favorite_exercises": {
                  Row: {
                    "created_at": string,"exercise_id": string,"user_id": string
                  }
                  ComputedFields: never
                  Insert: {
                    "created_at"?: string,"exercise_id": string,"user_id": string
                  }
                  Update: {
                    "created_at"?: string,"exercise_id"?: string,"user_id"?: string
                  }
                  Relationships: [
                    {
      foreignKeyName: "favorite_exercises_exercise_id_fkey"
      columns: ["exercise_id"]
isOneToOne: false
      referencedRelation: "exercises"
      referencedColumns: ["id"]
    }
                  ]
                },"plan_days": {
                  Row: {
                    "created_at": string,"id": string,"plan_id": string,"routine_id": string,"weekday": number
                  }
                  ComputedFields: never
                  Insert: {
                    "created_at"?: string,"id"?: string,"plan_id": string,"routine_id": string,"weekday": number
                  }
                  Update: {
                    "created_at"?: string,"id"?: string,"plan_id"?: string,"routine_id"?: string,"weekday"?: number
                  }
                  Relationships: [
                    {
      foreignKeyName: "plan_days_plan_id_fkey"
      columns: ["plan_id"]
isOneToOne: false
      referencedRelation: "training_plans"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "plan_days_routine_id_fkey"
      columns: ["routine_id"]
isOneToOne: false
      referencedRelation: "routines"
      referencedColumns: ["id"]
    }
                  ]
                },"profiles": {
                  Row: {
                    "activity_level": string | null,"age": number | null,"created_at": string,"display_name": string | null,"equipment": (string)[],"experience_level": string | null,"fitness_goal": string | null,"height_cm": number | null,"id": string,"limitations": string | null,"onboarding_completed_at": string | null,"session_duration_minutes": number | null,"target_muscles": (string)[],"training_days_per_week": number | null,"training_style": string | null,"updated_at": string,"weight_kg": number | null
                  }
                  ComputedFields: never
                  Insert: {
                    "activity_level"?: string | null,"age"?: number | null,"created_at"?: string,"display_name"?: string | null,"equipment"?: (string)[],"experience_level"?: string | null,"fitness_goal"?: string | null,"height_cm"?: number | null,"id": string,"limitations"?: string | null,"onboarding_completed_at"?: string | null,"session_duration_minutes"?: number | null,"target_muscles"?: (string)[],"training_days_per_week"?: number | null,"training_style"?: string | null,"updated_at"?: string,"weight_kg"?: number | null
                  }
                  Update: {
                    "activity_level"?: string | null,"age"?: number | null,"created_at"?: string,"display_name"?: string | null,"equipment"?: (string)[],"experience_level"?: string | null,"fitness_goal"?: string | null,"height_cm"?: number | null,"id"?: string,"limitations"?: string | null,"onboarding_completed_at"?: string | null,"session_duration_minutes"?: number | null,"target_muscles"?: (string)[],"training_days_per_week"?: number | null,"training_style"?: string | null,"updated_at"?: string,"weight_kg"?: number | null
                  }
                  Relationships: [
                    
                  ]
                },"routine_exercises": {
                  Row: {
                    "created_at": string,"exercise_id": string,"id": string,"notes": string | null,"position": number,"rep_max": number,"rep_min": number,"rest_seconds": number,"routine_id": string,"sets": number
                  }
                  ComputedFields: never
                  Insert: {
                    "created_at"?: string,"exercise_id": string,"id"?: string,"notes"?: string | null,"position": number,"rep_max"?: number,"rep_min"?: number,"rest_seconds"?: number,"routine_id": string,"sets"?: number
                  }
                  Update: {
                    "created_at"?: string,"exercise_id"?: string,"id"?: string,"notes"?: string | null,"position"?: number,"rep_max"?: number,"rep_min"?: number,"rest_seconds"?: number,"routine_id"?: string,"sets"?: number
                  }
                  Relationships: [
                    {
      foreignKeyName: "routine_exercises_exercise_id_fkey"
      columns: ["exercise_id"]
isOneToOne: false
      referencedRelation: "exercises"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "routine_exercises_routine_id_fkey"
      columns: ["routine_id"]
isOneToOne: false
      referencedRelation: "routines"
      referencedColumns: ["id"]
    }
                  ]
                },"routines": {
                  Row: {
                    "created_at": string,"description": string | null,"id": string,"name": string,"owner_id": string | null,"source_routine_id": string | null,"template_key": string | null,"updated_at": string
                  }
                  ComputedFields: never
                  Insert: {
                    "created_at"?: string,"description"?: string | null,"id"?: string,"name": string,"owner_id"?: string | null,"source_routine_id"?: string | null,"template_key"?: string | null,"updated_at"?: string
                  }
                  Update: {
                    "created_at"?: string,"description"?: string | null,"id"?: string,"name"?: string,"owner_id"?: string | null,"source_routine_id"?: string | null,"template_key"?: string | null,"updated_at"?: string
                  }
                  Relationships: [
                    {
      foreignKeyName: "routines_source_routine_id_fkey"
      columns: ["source_routine_id"]
isOneToOne: false
      referencedRelation: "routines"
      referencedColumns: ["id"]
    }
                  ]
                },"training_plans": {
                  Row: {
                    "created_at": string,"description": string | null,"goal": string | null,"id": string,"is_active": boolean,"level": string,"name": string,"owner_id": string | null,"slug": string | null,"source_plan_id": string | null,"started_on": string | null,"summary": string | null,"updated_at": string
                  }
                  ComputedFields: never
                  Insert: {
                    "created_at"?: string,"description"?: string | null,"goal"?: string | null,"id"?: string,"is_active"?: boolean,"level"?: string,"name": string,"owner_id"?: string | null,"slug"?: string | null,"source_plan_id"?: string | null,"started_on"?: string | null,"summary"?: string | null,"updated_at"?: string
                  }
                  Update: {
                    "created_at"?: string,"description"?: string | null,"goal"?: string | null,"id"?: string,"is_active"?: boolean,"level"?: string,"name"?: string,"owner_id"?: string | null,"slug"?: string | null,"source_plan_id"?: string | null,"started_on"?: string | null,"summary"?: string | null,"updated_at"?: string
                  }
                  Relationships: [
                    {
      foreignKeyName: "training_plans_source_plan_id_fkey"
      columns: ["source_plan_id"]
isOneToOne: false
      referencedRelation: "training_plans"
      referencedColumns: ["id"]
    }
                  ]
                },"user_preferences": {
                  Row: {
                    "created_at": string,"default_rest_seconds": number,"timezone": string,"unit_system": string,"updated_at": string,"user_id": string,"week_starts_on": number
                  }
                  ComputedFields: never
                  Insert: {
                    "created_at"?: string,"default_rest_seconds"?: number,"timezone"?: string,"unit_system"?: string,"updated_at"?: string,"user_id": string,"week_starts_on"?: number
                  }
                  Update: {
                    "created_at"?: string,"default_rest_seconds"?: number,"timezone"?: string,"unit_system"?: string,"updated_at"?: string,"user_id"?: string,"week_starts_on"?: number
                  }
                  Relationships: [
                    
                  ]
                },"workout_sessions": {
                  Row: {
                    "completed_at": string | null,"created_at": string,"id": string,"name": string,"notes": string | null,"owner_id": string,"plan_id": string | null,"routine_id": string | null,"started_at": string
                  }
                  ComputedFields: never
                  Insert: {
                    "completed_at"?: string | null,"created_at"?: string,"id"?: string,"name": string,"notes"?: string | null,"owner_id"?: string,"plan_id"?: string | null,"routine_id"?: string | null,"started_at"?: string
                  }
                  Update: {
                    "completed_at"?: string | null,"created_at"?: string,"id"?: string,"name"?: string,"notes"?: string | null,"owner_id"?: string,"plan_id"?: string | null,"routine_id"?: string | null,"started_at"?: string
                  }
                  Relationships: [
                    {
      foreignKeyName: "workout_sessions_plan_id_fkey"
      columns: ["plan_id"]
isOneToOne: false
      referencedRelation: "training_plans"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "workout_sessions_routine_id_fkey"
      columns: ["routine_id"]
isOneToOne: false
      referencedRelation: "routines"
      referencedColumns: ["id"]
    }
                  ]
                },"workout_sets": {
                  Row: {
                    "completed": boolean,"completed_at": string | null,"created_at": string,"exercise_id": string | null,"exercise_name": string,"exercise_position": number,"id": string,"owner_id": string,"reps": number | null,"rest_seconds": number | null,"session_id": string,"set_number": number,"target_rep_max": number | null,"target_rep_min": number | null,"weight_kg": number | null
                  }
                  ComputedFields: never
                  Insert: {
                    "completed"?: boolean,"completed_at"?: string | null,"created_at"?: string,"exercise_id"?: string | null,"exercise_name": string,"exercise_position": number,"id"?: string,"owner_id"?: string,"reps"?: number | null,"rest_seconds"?: number | null,"session_id": string,"set_number": number,"target_rep_max"?: number | null,"target_rep_min"?: number | null,"weight_kg"?: number | null
                  }
                  Update: {
                    "completed"?: boolean,"completed_at"?: string | null,"created_at"?: string,"exercise_id"?: string | null,"exercise_name"?: string,"exercise_position"?: number,"id"?: string,"owner_id"?: string,"reps"?: number | null,"rest_seconds"?: number | null,"session_id"?: string,"set_number"?: number,"target_rep_max"?: number | null,"target_rep_min"?: number | null,"weight_kg"?: number | null
                  }
                  Relationships: [
                    {
      foreignKeyName: "workout_sets_exercise_id_fkey"
      columns: ["exercise_id"]
isOneToOne: false
      referencedRelation: "exercises"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "workout_sets_session_id_fkey"
      columns: ["session_id"]
isOneToOne: false
      referencedRelation: "workout_sessions"
      referencedColumns: ["id"]
    }
                  ]
                }
          }
          Views: {
            [_ in never]: never
          }
          Functions: {
            "adopt_training_plan":
{ Args: { "p_activate"?: boolean,"p_template_id": string }; Returns: string
                           },
"can_use_exercise":
{ Args: { "p_exercise_id": string }; Returns: boolean
                           },
"duplicate_plan":
{ Args: { "p_plan_id": string }; Returns: string
                           },
"duplicate_routine":
{ Args: { "p_name"?: string,"p_routine_id": string }; Returns: string
                           },
"finish_workout":
{ Args: { "p_session_id": string }; Returns: undefined
                           },
"grit_available_equipment":
{ Args: Record<PropertyKey, never>; Returns: (string)[]
                           },
"grit_equipment":
{ Args: Record<PropertyKey, never>; Returns: (string)[]
                           },
"grit_muscle_regions":
{ Args: Record<PropertyKey, never>; Returns: (string)[]
                           },
"grit_muscles":
{ Args: Record<PropertyKey, never>; Returns: (string)[]
                           },
"owns_plan":
{ Args: { "p_plan_id": string }; Returns: boolean
                           },
"owns_routine":
{ Args: { "p_routine_id": string }; Returns: boolean
                           },
"personal_records":
{ Args: { "p_limit"?: number }; Returns: {
              "achieved_at": string,"best_e1rm_kg": number,"best_weight_kg": number,"best_weight_reps": number,"exercise_id": string,"exercise_name": string
            }[]
                           },
"require_user":
{ Args: Record<PropertyKey, never>; Returns: string
                           },
"save_routine":
{ Args: { "p_description": string,"p_exercises": Json,"p_name": string,"p_routine_id": string }; Returns: string
                           },
"set_active_plan":
{ Args: { "p_plan_id": string }; Returns: undefined
                           },
"start_workout":
{ Args: { "p_plan_id"?: string,"p_routine_id"?: string }; Returns: string
                           },
"weekly_training_summary":
{ Args: { "p_tz"?: string,"p_weeks"?: number }; Returns: {
              "sets": number,"volume_kg": number,"week_start": string,"workouts": number
            }[]
                           }
          }
          Enums: {
            [_ in never]: never
          }
          CompositeTypes: {
            [_ in never]: never
          }
        }
}

type DatabaseWithoutInternals = Omit<Database, '__InternalSupabase'>

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never = never
> = DefaultSchemaTableNameOrOptions extends { schema: keyof DatabaseWithoutInternals }
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
  ? (DefaultSchema["Tables"] & DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
      Row: infer R
    }
    ? R
    : never
  : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never
> = DefaultSchemaTableNameOrOptions extends { schema: keyof DatabaseWithoutInternals }
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
  ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
      Insert: infer I
    }
    ? I
    : never
  : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never
> = DefaultSchemaTableNameOrOptions extends { schema: keyof DatabaseWithoutInternals }
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
  ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
      Update: infer U
    }
    ? U
    : never
  : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never = never
> = DefaultSchemaEnumNameOrOptions extends { schema: keyof DatabaseWithoutInternals }
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
  ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
  : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never = never
> = PublicCompositeTypeNameOrOptions extends { schema: keyof DatabaseWithoutInternals }
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
  ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
  : never

export const Constants = {
  "graphql_public": {
          Enums: {
            
          }
        },"public": {
          Enums: {
            
          }
        }
} as const
