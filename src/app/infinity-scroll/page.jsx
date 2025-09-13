// app/infinity-scroll/page.jsx

import Infinity from "../../components/scroll/page";

export const revalidate = 60;

const Page = async ({ searchParams }) => {
  const params = await searchParams;
  const page = parseInt(params?.page) || 1;
  const limit = 5;
  const skip = (page - 1) * limit;

  const res = await fetch(
    `https://dummyjson.com/posts?limit=${limit}&skip=${skip}`
  );
  const initialData = await res.json();

  return (
    <Infinity initialData={initialData} initialPage={page} limit={limit} />
  );
};

export default Page;
