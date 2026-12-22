"use client";

import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { apiService } from "@/lib/services/apiService";

export const queryKeys = {
  services: ["services"],
  servicesList: (params) => ["services", "list", params],
  service: (id) => ["services", id],
  projects: ["projects"],
  projectsList: (params) => ["projects", "list", params],
  project: (id) => ["projects", id],
  team: ["team"],
  teamList: (params) => ["team", "list", params],
  teamMember: (id) => ["team", id],
  blogs: ["blogs"],
  blogsList: (params) => ["blogs", "list", params],
  blog: (id) => ["blogs", id],
  testimonials: ["testimonials"],
  testimonialsList: (params) => ["testimonials", "list", params],
  faqs: ["faqs"],
  faq: (id) => ["faqs", id],
  pricing: ["pricing"],
  pricingPlan: (id) => ["pricing", id],
  products: ["products"],
  productsList: (params) => ["products", "list", params],
  product: (id) => ["products", id],
  gallery: ["gallery"],
  galleryList: (params) => ["gallery", "list", params],
  galleryImage: (id) => ["gallery", id],
  counters: ["stats"],
  users: ["users"],
  usersList: (params) => ["users", "list", params],
  user: (id) => ["users", id],
  authMe: ["auth", "me"],
};

export function useServices(params, options) {
  return useQuery({
    queryKey: queryKeys.servicesList(params),
    queryFn: async () => {
      const response = await apiService.getAllServices(params);
      return response.data.data;
    },
    staleTime: 5 * 60 * 1000,
    ...options,
  });
}

export function useService(id, options) {
  return useQuery({
    queryKey: queryKeys.service(id),
    queryFn: async () => {
      const response = await apiService.getServiceById(id);
      return response.data;
    },
    enabled: !!id,
    staleTime: 5 * 60 * 1000,
    ...options,
  });
}

export function useCreateService(options) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data) => apiService.createService(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.services });
    },
    ...options,
  });
}

export function useUpdateService(options) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }) => apiService.updateService(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.services });
    },
    ...options,
  });
}

export function useDeleteService(options) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id) => apiService.deleteService(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.services });
    },
    ...options,
  });
}

export function useProjects(params, options) {
  return useQuery({
    queryKey: queryKeys.projectsList(params),
    queryFn: async () => {
      const response = await apiService.getAllProjects(params);
      return response.data.data;
    },
    staleTime: 5 * 60 * 1000,
    ...options,
  });
}

export function useProject(id, options) {
  return useQuery({
    queryKey: queryKeys.project(id),
    queryFn: async () => {
      const response = await apiService.getProjectById(id);
      return response.data;
    },
    enabled: !!id,
    staleTime: 5 * 60 * 1000,
    ...options,
  });
}

export function useCreateProject(options) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data) => apiService.createProject(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.projects });
    },
    ...options,
  });
}

export function useUpdateProject(options) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }) => apiService.updateProject(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.projects });
    },
    ...options,
  });
}

export function useDeleteProject(options) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id) => apiService.deleteProject(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.projects });
    },
    ...options,
  });
}

export function useTeamMembers(params, options) {
  return useQuery({
    queryKey: queryKeys.teamList(params),
    queryFn: async () => {
      const response = await apiService.getAllTeamMembers(params);
      return response.data.data;
    },
    staleTime: 5 * 60 * 1000,
    ...options,
  });
}

export function useTeamMember(id, options) {
  return useQuery({
    queryKey: queryKeys.teamMember(id),
    queryFn: async () => {
      const response = await apiService.getTeamMemberById(id);
      return response.data;
    },
    enabled: !!id,
    staleTime: 5 * 60 * 1000,
    ...options,
  });
}

export function useCreateTeamMember(options) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data) => apiService.createTeamMember(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.team });
    },
    ...options,
  });
}

export function useUpdateTeamMember(options) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }) => apiService.updateTeamMember(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.team });
    },
    ...options,
  });
}

export function useDeleteTeamMember(options) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id) => apiService.deleteTeamMember(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.team });
    },
    ...options,
  });
}

export function useBlogs(params, options) {
  return useQuery({
    queryKey: queryKeys.blogsList(params),
    queryFn: async () => {
      const response = await apiService.getAllBlogs(params);
      return response.data;
    },
    staleTime: 5 * 60 * 1000,
    ...options,
  });
}

export function useBlog(id, options) {
  return useQuery({
    queryKey: queryKeys.blog(id),
    queryFn: async () => {
      const response = await apiService.getBlogById(id);
      return response.data;
    },
    enabled: !!id,
    staleTime: 5 * 60 * 1000,
    ...options,
  });
}

export function useCreateBlog(options) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data) => apiService.createBlog(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.blogs });
    },
    ...options,
  });
}

export function useUpdateBlog(options) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }) => apiService.updateBlog(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.blogs });
    },
    ...options,
  });
}

export function useDeleteBlog(options) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id) => apiService.deleteBlog(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.blogs });
    },
    ...options,
  });
}

export function useTestimonials(params, options) {
  return useQuery({
    queryKey: queryKeys.testimonialsList(params),
    queryFn: async () => {
      const response = await apiService.getAllTestimonials(params);
      return response.data.data;
    },
    staleTime: 5 * 60 * 1000,
    ...options,
  });
}

export function useTestimonial(id, options) {
  return useQuery({
    queryKey: queryKeys.testimonial(id),
    queryFn: async () => {
      const response = await apiService.getTestimonialById(id);
      return response.data;
    },
    enabled: !!id,
    staleTime: 5 * 60 * 1000,
    ...options,
  });
}

export function useCreateTestimonial(options) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data) => apiService.createTestimonial(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.testimonials });
    },
    ...options,
  });
}

export function useUpdateTestimonial(options) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }) => apiService.updateTestimonial(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.testimonials });
    },
    ...options,
  });
}

export function useDeleteTestimonial(options) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id) => apiService.deleteTestimonial(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.testimonials });
    },
    ...options,
  });
}

export function useFaqs(options) {
  return useQuery({
    queryKey: queryKeys.faqs,
    queryFn: async () => {
      const response = await apiService.getAllFaqs();
      return response.data;
    },
    staleTime: 5 * 60 * 1000,
    ...options,
  });
}

export function useFaq(id, options) {
  return useQuery({
    queryKey: queryKeys.faq(id),
    queryFn: async () => {
      const response = await apiService.getFaqById(id);
      return response.data;
    },
    enabled: !!id,
    staleTime: 5 * 60 * 1000,
    ...options,
  });
}

export function useCreateFaq(options) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data) => apiService.createFaq(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.faqs });
    },
    ...options,
  });
}

export function useUpdateFaq(options) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }) => apiService.updateFaq(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.faqs });
    },
    ...options,
  });
}

export function useDeleteFaq(options) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id) => apiService.deleteFaq(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.faqs });
    },
    ...options,
  });
}

export function usePricingPlans(options) {
  return useQuery({
    queryKey: queryKeys.pricing,
    queryFn: async () => {
      const response = await apiService.getAllPricingPlans();
      return response.data;
    },
    staleTime: 5 * 60 * 1000,
    ...options,
  });
}

export function usePricingPlan(id, options) {
  return useQuery({
    queryKey: queryKeys.pricingPlan(id),
    queryFn: async () => {
      const response = await apiService.getPricingPlanById(id);
      return response.data;
    },
    enabled: !!id,
    staleTime: 5 * 60 * 1000,
    ...options,
  });
}

export function useCreatePricingPlan(options) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data) => apiService.createPricingPlan(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.pricing });
    },
    ...options,
  });
}

export function useUpdatePricingPlan(options) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }) => apiService.updatePricingPlan(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.pricing });
    },
    ...options,
  });
}

export function useDeletePricingPlan(options) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id) => apiService.deletePricingPlan(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.pricing });
    },
    ...options,
  });
}

export function useProducts(params, options) {
  return useQuery({
    queryKey: queryKeys.productsList(params),
    queryFn: async () => {
      const response = await apiService.getAllProducts(params);
      return response.data.data;
    },
    staleTime: 5 * 60 * 1000,
    ...options,
  });
}

export function useProduct(id, options) {
  return useQuery({
    queryKey: queryKeys.product(id),
    queryFn: async () => {
      const response = await apiService.getProductById(id);
      return response.data;
    },
    enabled: !!id,
    staleTime: 5 * 60 * 1000,
    ...options,
  });
}

export function useCreateProduct(options) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data) => apiService.createProduct(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.products });
    },
    ...options,
  });
}

export function useUpdateProduct(options) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }) => apiService.updateProduct(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.products });
    },
    ...options,
  });
}

export function useDeleteProduct(options) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id) => apiService.deleteProduct(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.products });
    },
    ...options,
  });
}

export function useGallery(params, options) {
  return useQuery({
    queryKey: queryKeys.galleryList(params),
    queryFn: async () => {
      const response = await apiService.getAllGalleryImages(params);
      return response.data.data;
    },
    staleTime: 5 * 60 * 1000,
    ...options,
  });
}

export function useGalleryImage(id, options) {
  return useQuery({
    queryKey: queryKeys.galleryImage(id),
    queryFn: async () => {
      const response = await apiService.getGalleryImageById(id);
      return response.data;
    },
    enabled: !!id,
    staleTime: 5 * 60 * 1000,
    ...options,
  });
}

export function useCreateGalleryImage(options) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data) => apiService.createGalleryImage(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.gallery });
    },
    ...options,
  });
}

export function useUpdateGalleryImage(options) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }) => apiService.updateGalleryImage(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.gallery });
    },
    ...options,
  });
}

export function useDeleteGalleryImage(options) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id) => apiService.deleteGalleryImage(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.gallery });
    },
    ...options,
  });
}

export function useCounters(options) {
  return useQuery({
    queryKey: queryKeys.counters,
    queryFn: async () => {
      const response = await apiService.getCounters();
      return response.data;
    },
    staleTime: 5 * 60 * 1000,
    ...options,
  });
}

export function useUsers(params, options) {
  return useQuery({
    queryKey: queryKeys.usersList(params),
    queryFn: async () => {
      const response = await apiService.getAllUsers(params);
      return response.data.data;
    },
    staleTime: 5 * 60 * 1000,
    ...options,
  });
}

export function useUser(id, options) {
  return useQuery({
    queryKey: queryKeys.user(id),
    queryFn: async () => {
      const response = await apiService.getUserById(id);
      return response.data;
    },
    enabled: !!id,
    staleTime: 5 * 60 * 1000,
    ...options,
  });
}

export function useCreateUser(options) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data) => apiService.createUser(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.users });
    },
    ...options,
  });
}

export function useUpdateUser(options) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }) => apiService.updateUser(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.users });
    },
    ...options,
  });
}

export function useDeleteUser(options) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id) => apiService.deleteUser(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.users });
    },
    ...options,
  });
}

export function useAuthMe(options) {
  return useQuery({
    queryKey: queryKeys.authMe,
    queryFn: async () => {
      const response = await apiService.getMe();
      return response.data;
    },
    staleTime: 5 * 60 * 1000,
    retry: false,
    ...options,
  });
}

export function useLogin() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ email, password }) => apiService.login(email, password),
    onSuccess: (response) => {
      const { token, user } = response.data;
      localStorage.setItem("accessToken", token);
      queryClient.setQueryData(queryKeys.authMe, { success: true, message: "Login successful", data: user });
    },
  });
}

export function useChangePassword() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ oldPassword, newPassword }) => apiService.changePassword(oldPassword, newPassword),
    onSuccess: (response) => {
      const { token } = response.data;
      localStorage.setItem("accessToken", token);
      queryClient.invalidateQueries({ queryKey: queryKeys.authMe });
    },
  });
}

export function useSendMessage(options) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data) => apiService.sendMessage(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["messages"] });
    },
    ...options,
  });
}

export function useSubscribeNewsletter(options) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (email) => apiService.subscribeNewsletter(email),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["subscribers"] });
    },
    ...options,
  });
}