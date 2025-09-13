"use client";

import { useState, useEffect } from "react";
import { useSearchParams, useRouter } from "next/navigation";

const PostsPage = ({ initialData, initialPage, limit }) => {
  // ✅ Use optional chaining and fallback values
  const [posts, setPosts] = useState(initialData?.posts || []);
  const [page, setPage] = useState(initialPage || 1);
  const [total, setTotal] = useState(initialData?.total || 0);
  const [loading, setLoading] = useState(false);
  const buttonsPerPage = 10; // show 10 buttons at a time
  const totalPages = Math.ceil(total / limit);
  const currentGroup = Math.floor((page - 1) / buttonsPerPage);
  const startPage = currentGroup * buttonsPerPage + 1;
  const endPage = Math.min(startPage + buttonsPerPage - 1, totalPages);
  const searchParams = useSearchParams();
  const router = useRouter();

  const fetchPage = async (pageNumber) => {
    setLoading(true);
    const skip = (pageNumber - 1) * limit;

    try {
      const res = await fetch(
        `https://dummyjson.com/posts?limit=${limit}&skip=${skip}`
      );
      const data = await res.json();
      setPosts(data?.posts || []);
      setPage(pageNumber);
      setTotal(data?.total || 0);

      // Update URL without reload
      router.replace(`/posts?page=${pageNumber}`);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  // Handle manual URL change
  useEffect(() => {
    const urlPage = parseInt(searchParams.get("page")) || 1;
    if (urlPage !== page) fetchPage(urlPage);
  }, [searchParams]);

  return (
    <div className="max-w-4xl mx-auto p-4">
      {/* Posts */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {loading
          ? Array.from({ length: limit }).map((_, i) => (
              <div
                key={i}
                className="p-4 border rounded shadow animate-pulse h-32"
              />
            ))
          : posts.map((post) => (
              <div key={post.id} className="p-4 border rounded shadow">
                <h2 className="font-bold">{post.title}</h2>
                <p>{post.body}</p>
              </div>
            ))}
      </div>

      {/* Pagination */}
      <div className="flex justify-center mt-6 space-x-2 flex-wrap">
        <button
          onClick={() => fetchPage(page - 1)}
          disabled={page === 1 || loading}
          className="px-3 py-1 bg-gray-200 rounded disabled:opacity-50"
        >
          Prev
        </button>

        {/* Page Number Buttons */}
        {Array.from({ length: endPage - startPage + 1 }, (_, i) => {
          const pageNumber = startPage + i;
          return (
            <button
              key={pageNumber}
              onClick={() => fetchPage(pageNumber)}
              className={`px-3 py-1 rounded ${
                page === pageNumber ? "bg-blue-500 text-white" : "bg-gray-200"
              }`}
            >
              {pageNumber}
            </button>
          );
        })}

        <button
          onClick={() => fetchPage(page + 1)}
          disabled={page === totalPages || loading}
          className="px-3 py-1 bg-gray-200 rounded disabled:opacity-50"
        >
          Next
        </button>
      </div>
    </div>
  );
};

export default PostsPage;
