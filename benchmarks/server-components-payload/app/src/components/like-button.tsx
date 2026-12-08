"use client";
import { useState } from "react";

// @uxid benchmarks/server-components-payload/app/src/components/like-button::LikeButton
export function LikeButton({ post }: { post: string }) {
  const [likes, setLikes] = useState(0);
  return (
    <button /* @uxid benchmarks/server-components-payload/app/src/components/like-button::LikeButton.button */ type="button" data-post={post} onClick={() => setLikes(likes + 1)}>
      {likes === 0 ? "Like" : `Liked ${likes}`}
    </button>
  );
}
