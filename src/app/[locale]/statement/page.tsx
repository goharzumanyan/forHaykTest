import Statement from "@/components/statement";
import { Suspense } from "react";
import Loader from "@/components/loader";

export default function StatementPage() {
  return (
    <div id="root">
      <Suspense fallback={<Loader/>}>
        <Statement />
      </Suspense>
    </div>
  );
}