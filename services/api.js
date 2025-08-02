import axios from "axios";

const BASE_URL = "https://jsonplaceholder.typicode.com";

const api = axios.create({
  baseURL: BASE_URL,
  timeout: 10000,
});

export const blogAPI = {
  getAllPosts: async () => {
    try {
      const response = await api.get("/posts");
      return response.data;
    } catch (error) {
      throw new Error(`Failed to fetch posts: ${error.message}`);
    }
  },

  getPostById: async (id) => {
    try {
      const response = await api.get(`/posts/${id}`);
      return response.data;
    } catch (error) {
      throw new Error(`Failed to fetch post ${id}: ${error.message}`);
    }
  },

  getAllUsers: async () => {
    try {
      const response = await api.get("/users");
      return response.data;
    } catch (error) {
      throw new Error(`Failed to fetch users: ${error.message}`);
    }
  },

  getUserById: async (id) => {
    try {
      const response = await api.get(`/users/${id}`);
      return response.data;
    } catch (error) {
      throw new Error(`Failed to fetch user ${id}: ${error.message}`);
    }
  },

  getCommentsByPostId: async (postId) => {
    try {
      const response = await api.get(`/comments?postId=${postId}`);
      return response.data;
    } catch (error) {
      throw new Error(
        `Failed to fetch comments for post ${postId}: ${error.message}`
      );
    }
  },
};

export default blogAPI;
