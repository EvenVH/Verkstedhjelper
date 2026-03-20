export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

export type Database = {
  public: {
    Tables: {
      jobs: {
        Row: {
          completed_at: string | null;
          created_at: string;
          id: string;
          notes: string | null;
          owner_id: string;
          status: "done" | "in_progress" | "open";
          title: string;
          updated_at: string;
          vehicle_id: string;
        };
        Insert: {
          completed_at?: string | null;
          created_at?: string;
          id?: string;
          notes?: string | null;
          owner_id: string;
          status?: "done" | "in_progress" | "open";
          title: string;
          updated_at?: string;
          vehicle_id: string;
        };
        Update: {
          completed_at?: string | null;
          created_at?: string;
          id?: string;
          notes?: string | null;
          owner_id?: string;
          status?: "done" | "in_progress" | "open";
          title?: string;
          updated_at?: string;
          vehicle_id?: string;
        };
        Relationships: [
          {
            foreignKeyName: "jobs_vehicle_id_fkey";
            columns: ["vehicle_id"];
            isOneToOne: false;
            referencedRelation: "vehicles";
            referencedColumns: ["id"];
          },
        ];
      };
      media_assets: {
        Row: {
          caption: string | null;
          created_at: string;
          id: string;
          job_id: string | null;
          owner_id: string;
          storage_path: string;
          vehicle_id: string | null;
        };
        Insert: {
          caption?: string | null;
          created_at?: string;
          id?: string;
          job_id?: string | null;
          owner_id: string;
          storage_path: string;
          vehicle_id?: string | null;
        };
        Update: {
          caption?: string | null;
          created_at?: string;
          id?: string;
          job_id?: string | null;
          owner_id?: string;
          storage_path?: string;
          vehicle_id?: string | null;
        };
        Relationships: [
          {
            foreignKeyName: "media_assets_job_id_fkey";
            columns: ["job_id"];
            isOneToOne: false;
            referencedRelation: "jobs";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "media_assets_vehicle_id_fkey";
            columns: ["vehicle_id"];
            isOneToOne: false;
            referencedRelation: "vehicles";
            referencedColumns: ["id"];
          },
        ];
      };
      vehicles: {
        Row: {
          created_at: string;
          id: string;
          make: string;
          model: string;
          notes: string | null;
          odometer_km: number | null;
          owner_id: string;
          registration_number: string;
          updated_at: string;
          vin: string | null;
          year: number | null;
        };
        Insert: {
          created_at?: string;
          id?: string;
          make: string;
          model: string;
          notes?: string | null;
          odometer_km?: number | null;
          owner_id: string;
          registration_number: string;
          updated_at?: string;
          vin?: string | null;
          year?: number | null;
        };
        Update: {
          created_at?: string;
          id?: string;
          make?: string;
          model?: string;
          notes?: string | null;
          odometer_km?: number | null;
          owner_id?: string;
          registration_number?: string;
          updated_at?: string;
          vin?: string | null;
          year?: number | null;
        };
        Relationships: [];
      };
    };
    Views: Record<string, never>;
    Functions: Record<string, never>;
    Enums: {
      job_status: "done" | "in_progress" | "open";
    };
    CompositeTypes: Record<string, never>;
  };
};
