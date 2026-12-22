export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "17.2";
  };
  public: {
    Tables: {
      admin_users: {
        Row: {
          created_at: string;
          email: string;
          user_id: string;
        };
        ComputedFields: never;
        Insert: {
          created_at?: string;
          email: string;
          user_id: string;
        };
        Update: {
          created_at?: string;
          email?: string;
          user_id?: string;
        };
        Relationships: [];
      };
      faq_items: {
        Row: {
          answer: string;
          id: string;
          is_active: boolean;
          question: string;
          sort_order: number;
          updated_at: string;
        };
        ComputedFields: never;
        Insert: {
          answer: string;
          id?: string;
          is_active?: boolean;
          question: string;
          sort_order?: number;
          updated_at?: string;
        };
        Update: {
          answer?: string;
          id?: string;
          is_active?: boolean;
          question?: string;
          sort_order?: number;
          updated_at?: string;
        };
        Relationships: [];
      };
      feedbacks: {
        Row: {
          approved_at: string | null;
          author_name_private: string | null;
          comment: string;
          created_at: string;
          id: string;
          rating: number;
          service_tag: string | null;
          status: string;
        };
        ComputedFields: never;
        Insert: {
          approved_at?: string | null;
          author_name_private?: string | null;
          comment: string;
          created_at?: string;
          id?: string;
          rating: number;
          service_tag?: string | null;
          status?: string;
        };
        Update: {
          approved_at?: string | null;
          author_name_private?: string | null;
          comment?: string;
          created_at?: string;
          id?: string;
          rating?: number;
          service_tag?: string | null;
          status?: string;
        };
        Relationships: [];
      };
      keep_alive: {
        Row: {
          id: number;
          last_ping_at: string;
        };
        ComputedFields: never;
        Insert: {
          id?: number;
          last_ping_at?: string;
        };
        Update: {
          id?: number;
          last_ping_at?: string;
        };
        Relationships: [];
      };
      service_categories: {
        Row: {
          coming_soon_note: string | null;
          description: string | null;
          id: string;
          layout_type: string;
          name: string;
          slug: string;
          sort_order: number;
          status: string;
          subtitle: string | null;
          updated_at: string;
        };
        ComputedFields: never;
        Insert: {
          coming_soon_note?: string | null;
          description?: string | null;
          id?: string;
          layout_type?: string;
          name: string;
          slug: string;
          sort_order?: number;
          status?: string;
          subtitle?: string | null;
          updated_at?: string;
        };
        Update: {
          coming_soon_note?: string | null;
          description?: string | null;
          id?: string;
          layout_type?: string;
          name?: string;
          slug?: string;
          sort_order?: number;
          status?: string;
          subtitle?: string | null;
          updated_at?: string;
        };
        Relationships: [];
      };
      services: {
        Row: {
          category_id: string;
          cta_label: string | null;
          duration_label: string | null;
          example_text: string | null;
          full_description: string | null;
          group_label: string | null;
          id: string;
          image_url: string | null;
          is_active: boolean;
          note_text: string | null;
          positions_list: NonNullable<Json>;
          price_cents: number;
          price_note: string | null;
          short_description: string | null;
          sort_order: number;
          title: string;
          updated_at: string;
          whatsapp_message: string | null;
        };
        ComputedFields: never;
        Insert: {
          category_id: string;
          cta_label?: string | null;
          duration_label?: string | null;
          example_text?: string | null;
          full_description?: string | null;
          group_label?: string | null;
          id?: string;
          image_url?: string | null;
          is_active?: boolean;
          note_text?: string | null;
          positions_list?: NonNullable<Json>;
          price_cents: number;
          price_note?: string | null;
          short_description?: string | null;
          sort_order?: number;
          title: string;
          updated_at?: string;
          whatsapp_message?: string | null;
        };
        Update: {
          category_id?: string;
          cta_label?: string | null;
          duration_label?: string | null;
          example_text?: string | null;
          full_description?: string | null;
          group_label?: string | null;
          id?: string;
          image_url?: string | null;
          is_active?: boolean;
          note_text?: string | null;
          positions_list?: NonNullable<Json>;
          price_cents?: number;
          price_note?: string | null;
          short_description?: string | null;
          sort_order?: number;
          title?: string;
          updated_at?: string;
          whatsapp_message?: string | null;
        };
        Relationships: [
          {
            foreignKeyName: "services_category_id_fkey";
            columns: ["category_id"];
            isOneToOne: false;
            referencedRelation: "service_categories";
            referencedColumns: ["id"];
          },
        ];
      };
      site_settings: {
        Row: {
          about_blocks: NonNullable<Json>;
          about_title: string;
          brand_name: string;
          brand_subtitle: string;
          consultas_lede: string;
          contact_body: string;
          contact_title: string;
          contact_wa_message: string;
          faq_reminder_body: string;
          faq_reminder_title: string;
          feedbacks_empty_text: string;
          feedbacks_helper_text: string;
          feedbacks_lede: string;
          floating_wa_message: string;
          hero_cta_primary: string;
          hero_cta_secondary: string;
          hero_image_url: string | null;
          hero_intro: string;
          hero_wa_message: string;
          id: number;
          instagram_personal_handle: string;
          instagram_personal_url: string;
          instagram_pro_handle: string;
          instagram_pro_url: string;
          metodos_lede: string;
          updated_at: string;
          whatsapp_display: string;
          whatsapp_wa_me: string;
        };
        ComputedFields: never;
        Insert: {
          about_blocks?: NonNullable<Json>;
          about_title?: string;
          brand_name: string;
          brand_subtitle: string;
          consultas_lede?: string;
          contact_body?: string;
          contact_title?: string;
          contact_wa_message?: string;
          faq_reminder_body?: string;
          faq_reminder_title?: string;
          feedbacks_empty_text?: string;
          feedbacks_helper_text?: string;
          feedbacks_lede?: string;
          floating_wa_message?: string;
          hero_cta_primary?: string;
          hero_cta_secondary?: string;
          hero_image_url?: string | null;
          hero_intro?: string;
          hero_wa_message?: string;
          id?: number;
          instagram_personal_handle: string;
          instagram_personal_url: string;
          instagram_pro_handle: string;
          instagram_pro_url: string;
          metodos_lede?: string;
          updated_at?: string;
          whatsapp_display: string;
          whatsapp_wa_me: string;
        };
        Update: {
          about_blocks?: NonNullable<Json>;
          about_title?: string;
          brand_name?: string;
          brand_subtitle?: string;
          consultas_lede?: string;
          contact_body?: string;
          contact_title?: string;
          contact_wa_message?: string;
          faq_reminder_body?: string;
          faq_reminder_title?: string;
          feedbacks_empty_text?: string;
          feedbacks_helper_text?: string;
          feedbacks_lede?: string;
          floating_wa_message?: string;
          hero_cta_primary?: string;
          hero_cta_secondary?: string;
          hero_image_url?: string | null;
          hero_intro?: string;
          hero_wa_message?: string;
          id?: number;
          instagram_personal_handle?: string;
          instagram_personal_url?: string;
          instagram_pro_handle?: string;
          instagram_pro_url?: string;
          metodos_lede?: string;
          updated_at?: string;
          whatsapp_display?: string;
          whatsapp_wa_me?: string;
        };
        Relationships: [];
      };
    };
    Views: {
      public_feedbacks: {
        Row: {
          approved_at: string | null;
          comment: string | null;
          id: string | null;
          rating: number | null;
          service_tag: string | null;
        };
        ComputedFields: never;
        Insert: {
          approved_at?: string | null;
          comment?: string | null;
          id?: string | null;
          rating?: number | null;
          service_tag?: string | null;
        };
        Update: {
          approved_at?: string | null;
          comment?: string | null;
          id?: string | null;
          rating?: number | null;
          service_tag?: string | null;
        };
        Relationships: [];
      };
    };
    Functions: {
      is_admin: { Args: Record<PropertyKey, never>; Returns: boolean };
    };
    Enums: {
      [_ in never]: never;
    };
    CompositeTypes: {
      [_ in never]: never;
    };
  };
};

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">;

type DefaultSchema = DatabaseWithoutInternals[Extract<
  keyof Database,
  "public"
>];

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals;
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R;
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R;
      }
      ? R
      : never
    : never;

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals;
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I;
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I;
      }
      ? I
      : never
    : never;

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals;
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U;
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U;
      }
      ? U
      : never
    : never;

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals;
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never;

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals;
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never;

export const Constants = {
  public: {
    Enums: {},
  },
} as const;

export type AboutBlock = {
  heading: string;
  paragraphs: string[];
};

export type SiteSettings = Tables<"site_settings">;
export type ServiceCategory = Tables<"service_categories">;
export type Service = Tables<"services">;
export type FaqItem = Tables<"faq_items">;
export type Feedback = Tables<"feedbacks">;
export type PublicFeedback = Tables<"public_feedbacks">;
