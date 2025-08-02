import { sizeClasses } from "../src/utils/helpers";

const Loader = ({ size = "medium", text = "Loading..." }) => {
  return (
    <div className="flex flex-col items-center justify-center py-8">
      <div
        className={`animate-spin rounded-full border-4 border-blue-200 border-t-blue-600 ${sizeClasses[size]}`}
      ></div>
      <p className="mt-4 text-gray-600">{text}</p>
    </div>
  );
};

export default Loader;
