"use client";

import { useRouter } from "next/navigation";
import React, { useEffect, useState } from "react";

function BlogOverview({ blogs: initialBlogs }) {
  const [isOpen, setIsOpen] = useState(false);
  const [blogs, setBlogs] = useState(initialBlogs); // copy props into state
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [loading, setLoading] = useState(false);
  const [editingBlog, setEditingBlog] = useState(null); // ⬅️ Add this for edit mode
  const router = useRouter();

  useEffect(() => {
    router.refresh();
  }, []);

  // ⬅️ Open modal for Add
  const openAddModal = () => {
    setEditingBlog(null);
    setTitle("");
    setDescription("");
    setIsOpen(true);
  };

  // ⬅️ Open modal for Edit
  const openEditModal = (blog) => {
    setEditingBlog(blog);
    setTitle(blog.title);
    setDescription(blog.description);
    setIsOpen(true);
  };

  const handleSave = async () => {
    if (!title || !description) {
      alert("Please fill out all fields.");
      return;
    }
    setLoading(true);
    try {
      let res, data;

      if (editingBlog) {
        // Edit mode
        res = await fetch(`/api/update-blog?id=${editingBlog._id}`, {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ title, description }),
        });
        data = await res.json();

        if (data.success) {
          setBlogs((prev) =>
            prev.map((b) =>
              b._id === editingBlog._id ? { ...b, title, description } : b
            )
          );
          alert("Blog updated successfully!");
        } else {
          alert(data.message || "Cannot update blog");
        }
      } else {
        // Add mode
        res = await fetch("/api/add-blog", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ title, description }),
        });
        data = await res.json();

        if (data.success) {
          alert("Blog added successfully ✅");
          // Optional: add new blog to UI instantly
          setBlogs((prev) => [...prev, data.blog]); // Ensure API returns new blog
        } else {
          alert(`Error: ${data.message}`);
        }
      }

      setIsOpen(false);
      setTitle("");
      setDescription("");
      setEditingBlog(null);
    } catch (error) {
      console.error(error);
      alert("Something went wrong!");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    try {
      const res = await fetch(`/api/delete-blog?id=${id}`, {
        method: "DELETE",
      });
      const data = await res.json();

      if (data.success) {
        setBlogs((prev) => prev.filter((blog) => blog._id !== id));
      } else {
        alert(data.message || "Cannot delete blog");
      }
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="bg-gradient-to-r from-purple-500 to-blue-600 p-6 min-h-screen">
      <div>
        <button
          onClick={openAddModal} // ⬅️ changed here
          className="px-6 py-2 bg-gray-300 border rounded"
        >
          Add New Blog
        </button>
      </div>

      {/* Blog List Section */}
      <div className="mt-6 bg-white p-4 rounded shadow">
        <h2 className="text-xl font-bold mb-3">Blog List</h2>
        {blogs.length === 0 ? (
          <p>No blogs found</p>
        ) : (
          <>
            {blogs.map((blog) => (
              <div key={blog._id} className="border-b pb-3">
                <h3 className="font-semibold">{blog.title}</h3>
                <p className="text-gray-600">{blog.description}</p>

                <div className="flex gap-2 mt-2">
                  <button
                    onClick={() => openEditModal(blog)} // ⬅️ changed here
                    className="px-3 py-1 text-sm bg-blue-500 text-white rounded hover:bg-blue-600"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(blog._id)}
                    className="px-3 py-1 text-sm bg-red-500 text-white rounded hover:bg-red-600"
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </>
        )}
      </div>

      {/* Modal for Add/Edit */}
      {isOpen && (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-40 z-50">
          <div className="bg-white p-6 rounded-lg w-96 shadow-lg">
            <h2 className="text-xl font-semibold mb-4">
              {editingBlog ? "Edit Blog" : "Add New Blog"}{" "}
              {/* ⬅️ dynamic title */}
            </h2>
            <input
              type="text"
              placeholder="Enter Title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full px-3 py-2 mb-3 border rounded"
            />
            <textarea
              placeholder="Enter Description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full px-3 py-2 mb-3 border rounded"
            />
            <div className="flex justify-end gap-2">
              <button
                onClick={() => setIsOpen(false)}
                className="px-4 py-2 bg-gray-300 rounded"
              >
                Cancel
              </button>
              <button
                onClick={handleSave}
                disabled={loading}
                className="px-4 py-2 bg-blue-600 text-white rounded"
              >
                {loading ? "Saving..." : "Save Changes"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default BlogOverview;
