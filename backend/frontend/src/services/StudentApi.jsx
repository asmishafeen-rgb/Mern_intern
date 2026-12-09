import axios from "axios";

// Create Axios instance
const API_URL = `${import.meta.env.VITE_API_URL}/api/students`;

const API = axios.create({
    baseURL: API_URL,
    withCredentials: true
});

// GET all students
export const getStudents = async () => {
    const response = await API.get("/");
    return response.data;
};

// POST - Add student
export const addStudent = async (student) => {
    const response = await API.post("/", student);
    return response.data;
};

// PUT - Update student
export const updateStudent = async (id, student) => {
    const response = await API.put(`/${id}`, student);
    return response.data;
};

// DELETE student
export const deleteStudent = async (id) => {
    const response = await API.delete(`/${id}`);
    return response.data;
};

// REGISTER student
export const registerStudent = async (student) => {
    const response = await API.post("/register", student);
    return response.data;
};

// LOGIN student
export const loginStudent = async (student) => {
    const response = await API.post("/login", student);
    return response.data;
};

// GET student profile
export const getProfile = async () => {
    const response = await API.get("/profile");
    return response.data;
};

export default API;