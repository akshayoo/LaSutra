import { Suspense } from "react";
import { DepartmentLanding } from "@/app/(app)/shared/components/DepartmentLanding";

type Props = { searchParams: Promise<{ category?: string | string[] }> };

export default function Page({ searchParams }: Props) {
  return (
    <Suspense fallback={<div className="department-loading">Loading accessories…</div>}>
      <DepartmentLanding department="accessories" searchParams={searchParams} />
    </Suspense>
  );
}
