"use client";
import { useOptimistic, useState, useTransition } from "react";

// @uxid examples/server-components/src/components/battle/optimistic::OptimisticLikes
export function OptimisticLikes({ like }: { like: (count: number) => Promise<number> }) {
  const [likes, setLikes] = useState(0);
  const [optimistic, addOptimistic] = useOptimistic(likes, (value: number) => value + 1);
  const [pending, startTransition] = useTransition();
  return (
    <>
      <button /* @uxid examples/server-components/src/components/battle/optimistic::OptimisticLikes.button */
        type="button"
        onClick={() =>
          startTransition(async () => {
            addOptimistic(undefined as never);
            setLikes(await like(likes));
          })
        }
      >
        Like
      </button>
      <output data-testid="likes">{`${optimistic}${pending ? " pending" : ""}`}</output>
    </>
  );
}
