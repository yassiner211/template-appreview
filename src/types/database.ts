export interface Database {
  public: {
    Tables: {
      apps: {
        Row: {
          id: string;
          name: string;
          description: string;
          category: string;
          rating: number;
          image_url: string;
          is_featured: boolean;
          is_trending: boolean;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          name: string;
          description: string;
          category: string;
          rating: number;
          image_url: string;
          is_featured?: boolean;
          is_trending?: boolean;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          name?: string;
          description?: string;
          category?: string;
          rating?: number;
          image_url?: string;
          is_featured?: boolean;
          is_trending?: boolean;
          created_at?: string;
          updated_at?: string;
        };
      };
    };
  };
}

export type App = Database['public']['Tables']['apps']['Row'];
