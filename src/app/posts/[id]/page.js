"use client";

import { useState, useEffect, useCallback } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { blogAPI } from "../../../../services/api";
import Loader from "../../../../components/Loader";
import ErrorMessage from "../../../../components/ErrorMessage";
import { getInitials } from "../../../utils/helpers";

export default function PostDetailPage() {
  const params = useParams();
  const postId = params.id;

  const [post, setPost] = useState(null);
  const [author, setAuthor] = useState(null);
  const [comments, setComments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchPostData = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);

      const [postData, commentsData] = await Promise.all([
        blogAPI.getPostById(postId),
        blogAPI.getCommentsByPostId(postId),
      ]);

      setPost(postData);
      setComments(commentsData);

      const authorData = await blogAPI.getUserById(postData.userId);
      setAuthor(authorData);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [postId]);

  useEffect(() => {
    if (postId) {
      fetchPostData();
    }
  }, [postId, fetchPostData]);

  if (loading) {
    return <Loader text="Loading post..." />;
  }

  if (error) {
    return (
      <div className="container mx-auto px-4 py-8">
        <ErrorMessage message={error} onRetry={fetchPostData} />
      </div>
    );
  }

  if (!post) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-800 mb-4">
            Post Not Found
          </h1>
          <Link href="/posts" className="text-blue-600 hover:text-blue-800">
            Back to Posts
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-4xl mx-auto">
        <div className="mb-6">
          <Link
            href="/posts"
            className="inline-flex items-center text-blue-600 hover:text-blue-800 transition-colors"
          >
            <svg
              className="w-4 h-4 mr-2"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M15 19l-7-7 7-7"
              />
            </svg>
            Back to Posts
          </Link>
        </div>

        <article className="bg-white rounded-lg shadow-lg overflow-hidden">
          <div className="p-8">
            <h1 className="text-3xl font-bold text-gray-800 mb-6">
              {post.title}
            </h1>

            {author && (
              <div className="flex items-center mb-6 pb-6 border-b border-gray-200">
                <div className="w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center text-white text-lg font-medium">
                  {getInitials(author.name)}
                </div>
                <div className="ml-4">
                  <h3 className="text-lg font-semibold text-gray-800">
                    {author.name}
                  </h3>
                  <p className="text-gray-600">{author.email}</p>
                </div>
              </div>
            )}

            <div className="prose prose-lg max-w-none">
              <p className="text-gray-700 leading-relaxed whitespace-pre-line">
                {post.body}
              </p>
            </div>
          </div>
        </article>

        <div className="mt-12">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">
            Comments ({comments.length})
          </h2>

          {comments.length > 0 ? (
            <div className="space-y-6">
              {comments.map((comment) => (
                <div
                  key={comment.id}
                  className="bg-white rounded-lg shadow-md p-6"
                >
                  <div className="flex items-start">
                    <div className="w-10 h-10 bg-gray-500 rounded-full flex items-center justify-center text-white text-sm font-medium">
                      {getInitials(comment.name)}
                    </div>
                    <div className="ml-4 flex-1">
                      <div className="flex items-center mb-2">
                        <h4 className="font-semibold text-gray-800">
                          {comment.name}
                        </h4>
                        <span className="mx-2 text-gray-400">•</span>
                        <a
                          href={`mailto:${comment.email}`}
                          className="text-sm text-blue-600 hover:text-blue-800"
                        >
                          {comment.email}
                        </a>
                      </div>
                      <p className="text-gray-700 leading-relaxed">
                        {comment.body}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="bg-gray-50 rounded-lg p-8 text-center">
              <p className="text-gray-500">No comments yet.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
