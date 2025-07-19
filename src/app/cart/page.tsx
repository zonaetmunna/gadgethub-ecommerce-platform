import { CartPage } from "@/components/cart/cart-page";
import { Spotlight } from "@/components/ui/aceternity/spotlight";

export default function Cart() {
  return (
    <div className="min-h-screen bg-black/[0.96] antialiased bg-grid-white/[0.02] relative overflow-hidden">
      <Spotlight
        className="-top-40 left-0 md:left-60 md:-top-20"
        fill="white"
      />
      <div className="relative z-10">
        <CartPage />
      </div>
    </div>
  );
}
