import Link from "next/link";

const Header = () => {
  return (
    <header className="bg-blue-600 text-white shadow-lg">
      <div className="container mx-auto px-4 py-4">
        <nav className="flex items-center justify-between">
          <Link
            href="/"
            className="text-2xl font-bold hover:text-blue-200 transition-colors"
          >
            Mini Blog
          </Link>
          <div className="space-x-6">
            <Link href="/" className="hover:text-blue-200 transition-colors">
              Home
            </Link>
            <Link
              href="/posts"
              className="hover:text-blue-200 transition-colors"
            >
              Posts
            </Link>
          </div>
        </nav>
      </div>
    </header>
  );
};

export default Header;
