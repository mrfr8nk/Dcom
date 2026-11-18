export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "14.18"
  }
  public: {
    Tables: {
      designs: {
        Row: {
          category: string
          created_at: string
          description: string
          id: string
          image_url: string
          published: boolean
          sort_order: number
          title: string
        }
        Insert: {
          category?: string
          created_at?: string
          description?: string
          id?: string
          image_url: string
          published?: boolean
          sort_order?: number
          title: string
        }
        Update: {
          category?: string
          created_at?: string
          description?: string
          id?: string
          image_url?: string
          published?: boolean
          sort_order?: number
          title?: string
        }
        Relationships: []
      }
      posts: {
        Row: {
          content: string
          cover_url: string | null
          created_at: string
          excerpt: string
          id: string
          published: boolean
          published_at: string | null
          slug: string
          title: string
          updated_at: string
        }
        Insert: {
          content?: string
          cover_url?: string | null
          created_at?: string
          excerpt?: string
          id?: string
          published?: boolean
          published_at?: string | null
          slug: string
          title: string
          updated_at?: string
        }
        Update: {
          content?: string
          cover_url?: string | null
          created_at?: string
          excerpt?: string
          id?: string
          published?: boolean
          published_at?: string | null
          slug?: string
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      projects: {
        Row: {
          category: string
          created_at: string
          description: string
          id: string
          image_url: string | null
          name: string
          repo: string | null
          sort_order: number
          tags: string[]
          url: string | null
          visual: string
        }
        Insert: {
          category?: string
          created_at?: string
          description?: string
          id?: string
          image_url?: string | null
          name: string
          repo?: string | null
          sort_order?: number
          tags?: string[]
          url?: string | null
          visual?: string
        }
        Update: {
          category?: string
          created_at?: string
          description?: string
          id?: string
          image_url?: string | null
          name?: string
          repo?: string | null
          sort_order?: number
          tags?: string[]
          url?: string | null
          visual?: string
        }
        Relationships: []
      }
      site_settings: {
        Row: {
          key: string
          updated_at: string
          value: string
        }
        Insert: {
          key: string
          updated_at?: string
          value?: string
        }
        Update: {
          key?: string
          updated_at?: string
          value?: string
        }
        Relationships: []
      }
      skills: {
        Row: {
          group_title: string
          id: string
          level: number
          mark: string
          name: string
          sort_order: number
        }
        Insert: {
          group_title?: string
          id?: string
          level?: number
          mark?: string
          name: string
          sort_order?: number
        }
        Update: {
          group_title?: string
          id?: string
          level?: number
          mark?: string
          name?: string
          sort_order?: number
        }
        Relationships: []
      }
      snippy_collaborators: {
        Row: {
          permission: string
          snippet_id: string
          user_id: string
        }
        Insert: {
          permission?: string
          snippet_id: string
          user_id: string
        }
        Update: {
          permission?: string
          snippet_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "snippy_collaborators_snippet_id_fkey"
            columns: ["snippet_id"]
            isOneToOne: false
            referencedRelation: "snippy_snippets"
            referencedColumns: ["id"]
          },
        ]
      }
      snippy_collection_items: {
        Row: {
          collection_id: string
          snippet_id: string
        }
        Insert: {
          collection_id: string
          snippet_id: string
        }
        Update: {
          collection_id?: string
          snippet_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "snippy_collection_items_collection_id_fkey"
            columns: ["collection_id"]
            isOneToOne: false
            referencedRelation: "snippy_collections"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "snippy_collection_items_snippet_id_fkey"
            columns: ["snippet_id"]
            isOneToOne: false
            referencedRelation: "snippy_snippets"
            referencedColumns: ["id"]
          },
        ]
      }
      snippy_collections: {
        Row: {
          created_at: string
          description: string
          id: string
          name: string
          owner_id: string
        }
        Insert: {
          created_at?: string
          description?: string
          id?: string
          name: string
          owner_id: string
        }
        Update: {
          created_at?: string
          description?: string
          id?: string
          name?: string
          owner_id?: string
        }
        Relationships: []
      }
      snippy_comments: {
        Row: {
          author_id: string
          body: string
          created_at: string
          id: string
          snippet_id: string
        }
        Insert: {
          author_id: string
          body: string
          created_at?: string
          id?: string
          snippet_id: string
        }
        Update: {
          author_id?: string
          body?: string
          created_at?: string
          id?: string
          snippet_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "snippy_comments_snippet_id_fkey"
            columns: ["snippet_id"]
            isOneToOne: false
            referencedRelation: "snippy_snippets"
            referencedColumns: ["id"]
          },
        ]
      }
      snippy_limits: {
        Row: {
          attempts: number
          key: string
          window_at: string
        }
        Insert: {
          attempts?: number
          key: string
          window_at?: string
        }
        Update: {
          attempts?: number
          key?: string
          window_at?: string
        }
        Relationships: []
      }
      snippy_notifications: {
        Row: {
          actor_id: string | null
          created_at: string
          id: string
          message: string
          read: boolean
          snippet_id: string | null
          user_id: string
        }
        Insert: {
          actor_id?: string | null
          created_at?: string
          id?: string
          message: string
          read?: boolean
          snippet_id?: string | null
          user_id: string
        }
        Update: {
          actor_id?: string | null
          created_at?: string
          id?: string
          message?: string
          read?: boolean
          snippet_id?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "snippy_notifications_snippet_id_fkey"
            columns: ["snippet_id"]
            isOneToOne: false
            referencedRelation: "snippy_snippets"
            referencedColumns: ["id"]
          },
        ]
      }
      snippy_profiles: {
        Row: {
          bio: string
          created_at: string
          display_name: string
          theme: string
          user_id: string
          username: string
        }
        Insert: {
          bio?: string
          created_at?: string
          display_name?: string
          theme?: string
          user_id: string
          username: string
        }
        Update: {
          bio?: string
          created_at?: string
          display_name?: string
          theme?: string
          user_id?: string
          username?: string
        }
        Relationships: []
      }
      snippy_reactions: {
        Row: {
          created_at: string
          kind: string
          snippet_id: string
          user_id: string
        }
        Insert: {
          created_at?: string
          kind: string
          snippet_id: string
          user_id: string
        }
        Update: {
          created_at?: string
          kind?: string
          snippet_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "snippy_reactions_snippet_id_fkey"
            columns: ["snippet_id"]
            isOneToOne: false
            referencedRelation: "snippy_snippets"
            referencedColumns: ["id"]
          },
        ]
      }
      snippy_revisions: {
        Row: {
          author_id: string
          created_at: string
          description: string
          files: Json
          id: string
          snippet_id: string
          tags: string[]
          title: string
          version: number
        }
        Insert: {
          author_id: string
          created_at?: string
          description?: string
          files: Json
          id?: string
          snippet_id: string
          tags?: string[]
          title: string
          version: number
        }
        Update: {
          author_id?: string
          created_at?: string
          description?: string
          files?: Json
          id?: string
          snippet_id?: string
          tags?: string[]
          title?: string
          version?: number
        }
        Relationships: [
          {
            foreignKeyName: "snippy_revisions_snippet_id_fkey"
            columns: ["snippet_id"]
            isOneToOne: false
            referencedRelation: "snippy_snippets"
            referencedColumns: ["id"]
          },
        ]
      }
      snippy_share_secrets: {
        Row: {
          password_hash: string
          salt: string
          snippet_id: string
        }
        Insert: {
          password_hash: string
          salt: string
          snippet_id: string
        }
        Update: {
          password_hash?: string
          salt?: string
          snippet_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "snippy_share_secrets_snippet_id_fkey"
            columns: ["snippet_id"]
            isOneToOne: true
            referencedRelation: "snippy_snippets"
            referencedColumns: ["id"]
          },
        ]
      }
      snippy_snippets: {
        Row: {
          copies: number
          created_at: string
          description: string
          files: Json
          id: string
          locked: boolean
          owner_id: string
          revision: number
          tags: string[]
          title: string
          updated_at: string
          views: number
          visibility: string
        }
        Insert: {
          copies?: number
          created_at?: string
          description?: string
          files?: Json
          id?: string
          locked?: boolean
          owner_id: string
          revision?: number
          tags?: string[]
          title?: string
          updated_at?: string
          views?: number
          visibility?: string
        }
        Update: {
          copies?: number
          created_at?: string
          description?: string
          files?: Json
          id?: string
          locked?: boolean
          owner_id?: string
          revision?: number
          tags?: string[]
          title?: string
          updated_at?: string
          views?: number
          visibility?: string
        }
        Relationships: []
      }
      user_roles: {
        Row: {
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Insert: {
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      snippy_can_access: {
        Args: { edit_access?: boolean; sid: string }
        Returns: boolean
      }
      snippy_metrics: {
        Args: { event_kind: string; sid: string }
        Returns: undefined
      }
      snippy_save: {
        Args: {
          expected_revision: number
          new_description: string
          new_files: Json
          new_tags: string[]
          new_title: string
          new_visibility: string
          sid: string
        }
        Returns: {
          copies: number
          created_at: string
          description: string
          files: Json
          id: string
          locked: boolean
          owner_id: string
          revision: number
          tags: string[]
          title: string
          updated_at: string
          views: number
          visibility: string
        }
        SetofOptions: {
          from: "*"
          to: "snippy_snippets"
          isOneToOne: true
          isSetofReturn: false
        }
      }
      snippy_take_limit: {
        Args: { k: string; maximum: number; seconds: number }
        Returns: boolean
      }
    }
    Enums: {
      app_role: "admin" | "user"
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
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
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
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
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {
      app_role: ["admin", "user"],
    },
  },
} as const
