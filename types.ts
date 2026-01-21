
export enum OrderStatus {
  PENDING = '进行中',
  COMPLETED = '已完成',
  CANCELLED = '已取消',
  IN_TRANSIT = '运输中',
  ASSIGNED = '已分配员'
}

export interface Order {
  id: string;
  type: string;
  weight: string;
  date: string;
  timeSlot: string;
  status: OrderStatus;
  reward?: string;
  finalWeight?: string;
  cancelReason?: string;
}

export interface UserStats {
  carbonReduced: number;
  waterSaved: number;
  energyPoints: number;
  monthlyRecycleKg: number;
}
