"use client";

import { useState, useEffect } from "react";
import { blogAPI } from "../../../services/api";
import PostCard from "../../../components/PostCard";
import Loader from "../../../components/Loader";
import ErrorMessage from "../../../components/ErrorMessage";
import { getUserById } from "../../utils/helpers";

export default function PostsPage() {
  const [posts, setPosts] = useState([]);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchData = async () => {
    console.log(1, "ss");
    try {
      setLoading(true);
      setError(null);

      const [postsData, usersData] = await Promise.all([
        blogAPI.getAllPosts(),
        blogAPI.getAllUsers(),
      ]);

      setPosts(postsData);
      setUsers(usersData);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const getUser = (userId) => {
    return getUserById(users, userId);
  };

  if (loading) {
    return <Loader text="Loading posts..." />;
  }

  if (error) {
    return (
      <div className="container mx-auto px-4 py-8">
        <ErrorMessage message={error} onRetry={fetchData} />
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-gray-800 mb-4">Blog Posts</h1>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
          Explore our collection of insightful articles and stories from various
          authors
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {posts.map((post) => (
          <PostCard key={post.id} post={post} author={getUser(post.userId)} />
        ))}
      </div>

      {posts.length === 0 && !loading && (
        <div className="text-center py-12">
          <p className="text-gray-500 text-lg">No posts found.</p>
        </div>
      )}
    </div>
  );
}
