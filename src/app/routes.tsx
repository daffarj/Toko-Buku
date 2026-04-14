import { createBrowserRouter } from "react-router";
import { CustomerLayout } from "./components/CustomerLayout";
import { AdminLayout } from "./components/AdminLayout";
import ProductList from "./pages/ProductList";
import ProductDetail from "./pages/ProductDetail";
import Cart from "./pages/Cart";
import OrderConfirmation from "./pages/OrderConfirmation";
import PaymentMethod from "./pages/PaymentMethod";
import PaymentCode from "./pages/PaymentCode";
import PaymentSuccess from "./pages/PaymentSuccess";
import PaymentFailed from "./pages/PaymentFailed";
import AdminDashboard from "./pages/admin/AdminDashboard";
import AdminProductList from "./pages/admin/AdminProductList";
import AddProduct from "./pages/admin/AddProduct";
import EditProduct from "./pages/admin/EditProduct";

function AdminPlaceholder({ title }: { title: string }) {
  return (
    <div className="bg-white rounded-xl shadow-sm p-10 text-center">
      <div className="text-4xl mb-4">🚧</div>
      <h2 className="text-lg font-semibold text-[#1F2937] mb-2">{title}</h2>
      <p className="text-sm text-[#6B7280]">Halaman ini sedang dalam pengembangan</p>
    </div>
  );
}

export const router = createBrowserRouter([
  {
    path: "/",
    Component: CustomerLayout,
    children: [
      { index: true, Component: ProductList },
      { path: "product/:id", Component: ProductDetail },
      { path: "cart", Component: Cart },
      { path: "order-confirmation", Component: OrderConfirmation },
      { path: "payment", Component: PaymentMethod },
      { path: "payment/code", Component: PaymentCode },
      { path: "payment/success", Component: PaymentSuccess },
      { path: "payment/failed", Component: PaymentFailed },
    ],
  },
  {
    path: "/admin",
    Component: AdminLayout,
    children: [
      { index: true, Component: AdminDashboard },
      { path: "products", Component: AdminProductList },
      { path: "products/add", Component: AddProduct },
      { path: "products/edit/:id", Component: EditProduct },
      { path: "orders", Component: () => <AdminPlaceholder title="Kelola Pesanan" /> },
      { path: "users", Component: () => <AdminPlaceholder title="Kelola Pengguna" /> },
      { path: "settings", Component: () => <AdminPlaceholder title="Pengaturan" /> },
    ],
  },
]);