import type { Order } from "@/types/order";

export default function OrderDetails({
  order,
  open,
  onOpenChange,
}: {
  order: Order;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  void order;
  void open;
  void onOpenChange;
  return <div>OrderDetails</div>;
}
