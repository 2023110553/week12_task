import { axiosInstance } from "./axiosInstance";

export const getPosts = async () => {
    const res = await axiosInstance.get('/posts');
    return res.data;
};

export const getPost = async (postId) => {
    const res = await axiosInstance.get(`/posts/${postId}`);
    return res.data;
};

export const createPost = async (formData) => {
    const res = await axiosInstance.post("/posts", formData);
    return res.data;
};

export const updatePost = async (postId, formData) => {
    const res = await axiosInstance.patch(`/posts/${postId}`, formData);
    return res.data;
};

export const deletePost = async (postId) => {
    const res = await axiosInstance.delete(`/posts/${postId}`);
    return res.data;
};