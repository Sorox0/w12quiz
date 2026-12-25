export interface Book {
  title: string;
  category: number;
}

export interface ApiResponse<Type> {
  items: Type[];
}