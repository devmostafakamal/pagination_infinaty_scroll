import Link from "next/link";
import React from "react";

function Navbar() {
  return (
    <nav className="flex items-center gap-4 justify-around">
      <Link href="/" className="text-xl font-bold">
        Welcome to my website
      </Link>
      <ul className="flex items-center gap-4">
        <li>
          <Link href="/login" className="">
            Login
          </Link>
        </li>
        <li>
          <Link href="/register">Register</Link>
        </li>
        <li>
          <Link href="/private/dashboard">Dashboard</Link>
        </li>
        <li>
          <Link href="/private/settings">Settings</Link>
        </li>
        <form>
          <button
            type="submit"
            className="px-4 py-2 bg-gray-200 text-black rounded shadow-md"
          >
            Logout
          </button>
        </form>
      </ul>
    </nav>
  );
}

export default Navbar;
