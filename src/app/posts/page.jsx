// app/posts/page.jsx
// import PostsPage from "./PostsPage";

import PostsPage from "@/components/pagination/page";

export const revalidate = 60; // optional ISR for SEO

const Page = async ({ searchParams }) => {
  const params = await searchParams;
  const page = parseInt(params?.page) || 1;
  const limit = 5;
  const skip = (page - 1) * limit;

  const res = await fetch(
    `https://dummyjson.com/posts?limit=${limit}&skip=${skip}`
  );
  const initialData = await res.json();
  // console.log(initialData);

  return (
    <PostsPage initialData={initialData} initialPage={page} limit={limit} />
  );
};

export default Page;
