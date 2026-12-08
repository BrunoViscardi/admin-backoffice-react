import CardCommissions from "./components/CardCommisions";
import CardOrders from "./components/CardOrders";
import CardUsers from "./components/CardUsers";

export default function Dashboard() {
  return (
    <div>
      <h1>Dashboaaard</h1>
      <CardUsers />
      <CardOrders />
      <CardCommissions />
    </div>
  );
}
