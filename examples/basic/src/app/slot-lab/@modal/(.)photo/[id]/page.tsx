"use client";

import { useRouter } from "@farm.js/core/client";

// @uxid examples/basic/src/app/slot-lab/@modal/(.)photo/[id]/page::PhotoModal
export default function PhotoModal({
  params,
}: {
  params: {
    id: string;
  };
}) {
  const router = useRouter();

  return (
    <div /* @uxid examples/basic/src/app/slot-lab/@modal/(.)photo/[id]/page::PhotoModal.div */
      role="dialog"
      aria-modal="true"
      aria-label={`Photo ${params.id}`}
      className="fixed inset-0 grid place-items-center bg-black/60 p-6"
      data-testid="intercepted-photo"
    >
      <article className="grid gap-4 rounded-lg bg-white p-6 text-slate-950">
        <h2>Intercepted photo {params.id}</h2>
        <button /* @uxid examples/basic/src/app/slot-lab/@modal/(.)photo/[id]/page::PhotoModal.button */ type="button" onClick={() => router.back()}>
          Close photo
        </button>
      </article>
    </div>
  );
}
