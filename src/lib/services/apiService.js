import { api } from "@/lib/api";

class ApiService {
  async register(name, email, password, role) {
    const response = await api.post("/auth/register", {
      name,
      email,
      password,
      role,
    });
    return response.data;
  }

  async login(email, password) {
    const response = await api.post("/auth/login", { email, password });
    return response.data;
  }

  async getMe() {
    const response = await api.get("/auth/me");
    return response.data;
  }

  async changePassword(oldPassword, newPassword) {
    const response = await api.patch("/auth/change-password", {
      oldPassword,
      newPassword,
    });
    return response.data;
  }

  async getAboutData() {
    const response = await api.get("/about");
    return response.data;
  }

  async getAllServices(params) {
    const response = await api.get("/services", { params });
    return response.data;
  }

  async getServiceById(id) {
    const response = await api.get(`/services/${id}`);
    return response.data;
  }

  async createService(data) {
    const response = await api.post("/services", data);
    return response.data;
  }

  async updateService(id, data) {
    const response = await api.patch(`/services/${id}`, data);
    return response.data;
  }

  async deleteService(id) {
    const response = await api.delete(`/services/${id}`);
    return response.data;
  }

  async getAllProjects(params) {
    const response = await api.get("/projects", { params });
    return response.data;
  }

  async getProjectById(id) {
    const response = await api.get(`/projects/${id}`);
    return response.data;
  }

  async createProject(data) {
    const response = await api.post("/projects", data);
    return response.data;
  }

  async updateProject(id, data) {
    const response = await api.patch(`/projects/${id}`, data);
    return response.data;
  }

  async deleteProject(id) {
    const response = await api.delete(`/projects/${id}`);
    return response.data;
  }

  async getAllTeamMembers(params) {
    const response = await api.get("/team", { params });
    return response.data;
  }

  async getTeamMemberById(id) {
    const response = await api.get(`/team/${id}`);
    return response.data;
  }

  async createTeamMember(data) {
    const response = await api.post("/team", data);
    return response.data;
  }

  async updateTeamMember(id, data) {
    const response = await api.patch(`/team/${id}`, data);
    return response.data;
  }

  async deleteTeamMember(id) {
    const response = await api.delete(`/team/${id}`);
    return response.data;
  }

  async getAllBlogs(params) {
    const response = await api.get("/blogs", { params });
    return response.data;
  }

  async getBlogById(id) {
    const response = await api.get(`/blogs/${id}`);
    return response.data;
  }

  async createBlog(data) {
    const response = await api.post("/blogs", data);
    return response.data;
  }

  async updateBlog(id, data) {
    const response = await api.patch(`/blogs/${id}`, data);
    return response.data;
  }

  async deleteBlog(id) {
    const response = await api.delete(`/blogs/${id}`);
    return response.data;
  }

  async getAllTestimonials(params) {
    const response = await api.get("/testimonials", { params });
    return response.data;
  }

  async getTestimonialById(id) {
    const response = await api.get(`/testimonials/${id}`);
    return response.data;
  }

  async createTestimonial(data) {
    const response = await api.post("/testimonials", data);
    return response.data;
  }

  async updateTestimonial(id, data) {
    const response = await api.patch(`/testimonials/${id}`, data);
    return response.data;
  }

  async deleteTestimonial(id) {
    const response = await api.delete(`/testimonials/${id}`);
    return response.data;
  }

  async getAllFaqs() {
    const response = await api.get("/faqs");
    return response.data;
  }

  async getFaqById(id) {
    const response = await api.get(`/faqs/${id}`);
    return response.data;
  }

  async createFaq(data) {
    const response = await api.post("/faqs", data);
    return response.data;
  }

  async updateFaq(id, data) {
    const response = await api.patch(`/faqs/${id}`, data);
    return response.data;
  }

  async deleteFaq(id) {
    const response = await api.delete(`/faqs/${id}`);
    return response.data;
  }

  async getAllPricingPlans() {
    const response = await api.get("/pricing");
    return response.data;
  }

  async getPricingPlanById(id) {
    const response = await api.get(`/pricing/${id}`);
    return response.data;
  }

  async createPricingPlan(data) {
    const response = await api.post("/pricing", data);
    return response.data;
  }

  async updatePricingPlan(id, data) {
    const response = await api.patch(`/pricing/${id}`, data);
    return response.data;
  }

  async deletePricingPlan(id) {
    const response = await api.delete(`/pricing/${id}`);
    return response.data;
  }

  async getAllProducts(params) {
    const response = await api.get("/products", { params });
    return response.data;
  }

  async getProductById(id) {
    const response = await api.get(`/products/${id}`);
    return response.data;
  }

  async createProduct(data) {
    const response = await api.post("/products", data);
    return response.data;
  }

  async updateProduct(id, data) {
    const response = await api.patch(`/products/${id}`, data);
    return response.data;
  }

  async deleteProduct(id) {
    const response = await api.delete(`/products/${id}`);
    return response.data;
  }

  async getAllGalleryImages(params) {
    const response = await api.get("/gallery", { params });
    return response.data;
  }

  async getGalleryImageById(id) {
    const response = await api.get(`/gallery/${id}`);
    return response.data;
  }

  async createGalleryImage(data) {
    const response = await api.post("/gallery", data);
    return response.data;
  }

  async updateGalleryImage(id, data) {
    const response = await api.patch(`/gallery/${id}`, data);
    return response.data;
  }

  async deleteGalleryImage(id) {
    const response = await api.delete(`/gallery/${id}`);
    return response.data;
  }

  async getCounters() {
    const response = await api.get("/stats");
    return response.data;
  }

  async getAllUsers(params) {
    const response = await api.get("/users", { params });
    return response.data;
  }

  async getUserById(id) {
    const response = await api.get(`/users/${id}`);
    return response.data;
  }

  async createUser(data) {
    const response = await api.post("/users", data);
    return response.data;
  }

  async updateUser(id, data) {
    const response = await api.patch(`/users/${id}`, data);
    return response.data;
  }

  async deleteUser(id) {
    const response = await api.delete(`/users/${id}`);
    return response.data;
  }

  async sendMessage(data) {
    const response = await api.post("/messages", data);
    return response.data;
  }

  async subscribeNewsletter(email) {
    const response = await api.post("/subscribers", { email });
    return response.data;
  }
}

export const apiService = new ApiService();
