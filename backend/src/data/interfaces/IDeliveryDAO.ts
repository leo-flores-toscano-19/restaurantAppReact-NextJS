export interface Delivery {
  id?: string;
  storeName: string;
  location: string;
  deliveries: number;
  month: string;
  provider: string;
}

export interface DeliveryData {
  deliveries: Delivery[];
}

export interface IDeliveryDAO {
  findAll(): Promise<DeliveryData>;
  findById(id: string): Promise<Delivery | null>;
  save(data: DeliveryData): Promise<void>;
  delete(id: string): Promise<void>;
}

