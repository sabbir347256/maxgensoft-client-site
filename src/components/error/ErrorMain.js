import { Home, SearchX } from "lucide-react";
import Link from "next/link";
import PageBanner from "@/shared/PageBanner";

const ErrorMain = () => {
  return (
    <>
      <PageBanner title="Error Page" />
      <section className="py-24 text-center">
        <div className="container-x">
          <div className="float-slow mx-auto mb-6 grid h-28 w-28 place-items-center rounded-full bg-soft text-primary">
            <SearchX size={54} />
          </div>
          <h2 className="text-8xl font-bold text-primary">404</h2>
          <h3 className="mb-3 mt-2 text-3xl font-bold text-navy">Oops! Page Not Found</h3>
          <p className="mx-auto mb-8 max-w-md">The page you are looking for may have been moved, renamed or does not exist.</p>
          <Link href="/" className="inline-flex items-center gap-2 rounded-md bg-primary px-6 py-3 text-sm font-semibold uppercase text-white hover:bg-navy">
            <Home size={16} /> Back To Home
          </Link>
        </div>
      </section>
    </>
  );
};

export default ErrorMain;
