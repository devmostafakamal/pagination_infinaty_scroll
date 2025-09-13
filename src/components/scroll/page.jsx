"use client";

import { useEffect, useState, useRef, useCallback } from "react";

export default function Infinity({ initialData, initialPage, limit }) {
  const [posts, setPosts] = useState(initialData.posts || []);
  const [page, setPage] = useState(initialPage || 1);
  const [loading, setLoading] = useState(false);
  const [hasMore, setHasMore] = useState(initialData.total > posts.length);

  const observerRef = useRef();

  const loadMore = useCallback(async () => {
    if (loading || !hasMore) return;

    setLoading(true);
    const nextPage = page + 1;
    const skip = (nextPage - 1) * limit;

    // Server-side route already handles limit & skip
    const res = await fetch(`/api/posts?page=${nextPage}`);
    const data = await res.json();
    setPosts((prev) => [...prev, ...data.posts]);
    setPage(nextPage);
    setHasMore(posts.length + data.posts.length < data.total);
    setLoading(false);
  }, [loading, page, hasMore, posts.length, limit]);

  // Intersection Observer
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          loadMore();
        }
      },
      { threshold: 1 }
    );

    if (observerRef.current) observer.observe(observerRef.current);

    return () => {
      if (observerRef.current) observer.unobserve(observerRef.current);
    };
  }, [loadMore]);

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 p-4">
      {posts.map((post) => (
        <div key={post.id} className="p-4 border rounded shadow">
          <h2 className="font-bold">{post.title}</h2>
          <p>{post.body}</p>
        </div>
      ))}

      {loading && <p className="col-span-full text-center">Loading...</p>}

      {/* sentinel for infinite scroll */}
      <div ref={observerRef}></div>

      {!hasMore && (
        <p className="col-span-full text-center mt-4">No more posts</p>
      )}
    </div>
  );
}
