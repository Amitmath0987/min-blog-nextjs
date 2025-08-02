import { getCurrentYear } from "../src/utils/helpers";

const Footer = () => {
  return (
    <footer className="bg-gray-800 text-white mt-12">
      <div className="container mx-auto px-4 py-8">
        <div className="text-center">
          <p className="text-gray-300">
            © {getCurrentYear()} Mini Blog Platform. Built with Next.js and
            Tailwind CSS.
          </p>
          <p className="text-gray-400 text-sm mt-2">Made by @Amit-Mathur</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
