import { Heart } from "lucide-react";
import { Shell } from "@/components/shell";

export default function SavedPage() {
  return (
    <Shell>
      <main className="mx-auto max-w-5xl px-4 py-8">
        <p className="font-bold text-teal-700">Saved flights</p>
        <h1 className="text-4xl font-black">Favorite routes ready for rebooking.</h1>
        <div className="mt-8 rounded-lg bg-white p-6 shadow-premium">
          <Heart className="text-teal-700" />
          <p className="mt-4 font-black">DEL to DXB · SB204</p>
          <p className="text-slate-600">Refundable nonstop fare with 30 live seats.</p>
        </div>
      </main>
    </Shell>
  );
}
