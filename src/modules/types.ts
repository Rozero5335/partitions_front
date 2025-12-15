export interface Partition {
  id: number;
  title: string;
  type: string;
  rw_index: number;
  thickness: number;
  description: string;
  image: string; // Имя файла в Minio
}

export interface CartInfo {
  calculation_id: number;
  items_count: number;
}
