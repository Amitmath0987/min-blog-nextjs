import Link from "next/link";
import { truncateText, getInitials } from "../src/utils/helpers";

const PostCard = ({ post, author }) => {
  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300">
      <div className="p-6">
        <h2 className="text-xl font-semibold text-gray-800 mb-3 line-clamp-2">
          <Link
            href={`/posts/${post.id}`}
            className="hover:text-blue-600 transition-colors"
          >
            {post.title}
          </Link>
        </h2>

        <p className="text-gray-600 mb-4 leading-relaxed">
          {truncateText(post.body)}
        </p>

        <div className="flex items-center justify-between">
          <div className="flex items-center">
            <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center text-white text-sm font-medium">
              {author ? getInitials(author.name) : "U"}
            </div>
            <span className="ml-2 text-sm text-gray-700">
              {author ? author.name : "Unknown Author"}
            </span>
          </div>

          <Link
            href={`/posts/${post.id}`}
            className="text-blue-600 hover:text-blue-800 text-sm font-medium transition-colors"
          >
            Read More
          </Link>
        </div>
      </div>
    </div>
  );
};

export default PostCard;
