"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Menu, Search, User, X } from "lucide-react";

const Header: React.FC = () => {
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [loggedIn, setLoggedIn] = useState(false);
  const [search, setSearch] = useState("");
  const [userMenuOpen, setUserMenuOpen] = useState(false);

  useEffect(() => {
    const checkLogin = async () => {
      try {
        const res = await fetch("/api/auth/me", {
          credentials: "include",
        });

        setLoggedIn(res.ok);
      } catch {
        setLoggedIn(false);
      }
    };

    checkLogin();
  }, []);

  // ✅ Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: any) => {
      if (!event.target.closest(".user-menu")) {
        setUserMenuOpen(false);
      }
    };

    document.addEventListener("click", handleClickOutside);
    return () => {
      document.removeEventListener("click", handleClickOutside);
    };
  }, []);

  const handleSearch = () => {
    if (!search.trim()) return;
    window.location.href = `/properties?location=${search}`;
  };

  const handleLogout = async () => {
    const res = await fetch("/api/auth/logout", {
      method: "POST",
    });

    const data = await res.json();
    alert(data.message);

    window.location.href = "/login";
  };

  return (
    <header className="w-full shadow-md bg-white sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">

        {/* Logo */}
        <Link href="/" className="text-2xl font-serif text-yellow-600">
          Esate Private Limited
        </Link>

        {/* Desktop Menu */}
        <nav className="hidden md:flex items-center gap-6 font-serif text-black">
          <Link href="/" className="hover:text-yellow-600">Home</Link>
          <Link href="/property" className="hover:text-yellow-600">Properties</Link>
          <Link href="/about" className="hover:text-yellow-600">About Us</Link>
          <Link href="/contact" className="hover:text-yellow-600">Contact Us</Link>
        </nav>

        {/* Search Bar */}
        <div className="hidden md:flex items-center text-black border rounded-lg px-2 py-1 w-64">
          <input
            type="text"
            placeholder="Search location..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="outline-none w-full text-sm"
          />
          <button onClick={handleSearch} className="cursor-pointer">
            <Search />
          </button>
        </div>

        {/* ✅ User Dropdown */}
        {loggedIn ? (
          <div className="relative user-menu">
            <button onClick={() => setUserMenuOpen(!userMenuOpen)}>
              <User className="cursor-pointer text-black" />
            </button>

            {userMenuOpen && (
              <div className="absolute right-0 mt-2 w-40 bg-white border rounded-lg shadow-md z-50">

                <Link
                  href="/profile"
                  className="block px-4 py-2 text-sm text-black hover:bg-gray-100"
                  onClick={() => setUserMenuOpen(false)}
                >
                  Profile
                </Link>

                <button
                  onClick={handleLogout}
                  className="w-full text-left px-4 py-2 text-sm text-red-500 hover:bg-gray-100"
                >
                  Logout
                </button>
              </div>
            )}
          </div>
        ) : (
          <div className="hidden md:flex text-black items-center gap-3">
            <Link href="/login" className="text-sm font-serif hover:text-yellow-600">
              Login
            </Link>
            <Link
              href="/signup"
              className="bg-yellow-500 hover:bg-yellow-600 font-serif text-white px-4 py-1 rounded-lg text-sm"
            >
              Signup
            </Link>
          </div>
        )}

        {/* Mobile Menu Button */}
        <button
          className="md:hidden"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white px-4 pb-4 font-serif shadow">
          <nav className="flex flex-col gap-3">
            <Link href="/" onClick={() => setIsOpen(false)}>Home</Link>
            <Link href="/property" onClick={() => setIsOpen(false)}>Properties</Link>
            <Link href="/about" onClick={() => setIsOpen(false)}>About Us</Link>
            <Link href="/contact" onClick={() => setIsOpen(false)}>Contact Us</Link>
          </nav>

          {/* Mobile Search */}
          <div className="mt-3 flex border rounded px-2 py-1">
            <input
              type="text"
              placeholder="Search location..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="outline-none w-full text-sm"
            />
            <button onClick={handleSearch}>
              <Search />
            </button>
          </div>

          {/* Mobile Auth */}
          {!loggedIn ? (
            <div className="flex gap-3 mt-3">
              <Link href="/login" className="text-sm">
                Login
              </Link>
              <Link
                href="/signup"
                className="bg-yellow-600 text-white px-3 py-1 rounded text-sm"
              >
                Signup
              </Link>
            </div>
          ) : (
            <div className="mt-3 flex flex-col gap-2">
              <Link href="/profile" className="text-sm">
                Profile
              </Link>
              <button
                onClick={handleLogout}
                className="text-left text-red-500 text-sm"
              >
                Logout
              </button>
            </div>
          )}
        </div>
      )}
    </header>
  );
};

export default Header;