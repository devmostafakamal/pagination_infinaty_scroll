import DateNavigator from "@/components/date/DateNavigator";
import PostsPage from "@/components/pagination/page";
import ClientPagination from "@/components/pagination/page";
import Link from "next/link";
import Infinity from "./infinity-scroll/page";

export default function Home() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-purple-500 to-blue-600 p-6">
      <div className="container mx-auto flex items-center justify-center flex-col">
        <h2 className="text-4xl font-bold text-white mb-6">
          Browse our blog collection
        </h2>
        <Link
          href={`/blogs`}
          className="bg-blue-100 text-black font-bold px-6 py-2 rounded"
        >
          Explore blogs
        </Link>
        {/* <DateNavigator /> */}
        {/* <ClientPagination /> */}
        <PostsPage />
        <Infinity />
      </div>
    </div>
  );
}
