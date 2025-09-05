import PaymentForm from "@/components/paymentForm";
import { Suspense } from "react";
import Loader from "@/components/loader";
import { generateMetadata } from "@/helpers/methods";

export { generateMetadata };


export default function PaymentPage() {
    return (
      <div id="root">
          <Suspense fallback={<Loader/>}>
              <PaymentForm />
          </Suspense>
      </div>
    );
}