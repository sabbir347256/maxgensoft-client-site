"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useAuth } from "@/context/AuthContext";
import {
  useServices, useCreateService, useUpdateService, useDeleteService,
  useProjects, useCreateProject, useUpdateProject, useDeleteProject,
  useTeamMembers, useCreateTeamMember, useUpdateTeamMember, useDeleteTeamMember,
  useBlogs, useCreateBlog, useUpdateBlog, useDeleteBlog,
  useTestimonials, useCreateTestimonial, useUpdateTestimonial, useDeleteTestimonial,
  useFaqs, useCreateFaq, useUpdateFaq, useDeleteFaq,
  usePricingPlans, useCreatePricingPlan, useUpdatePricingPlan, useDeletePricingPlan,
  useUsers, useCreateUser, useUpdateUser, useDeleteUser,
} from "@/lib/hooks/useApi";
import { Plus, Trash2, Edit, RefreshCw } from "lucide-react";

const AdminDashboard = () => {
  const { user, logout } = useAuth();

  if (!user) {
    window.location.href = "/auth/login";
    return null;
  }

  const [activeTab, setActiveTab] = useState("services");

  // Services
  const { data: services, isLoading: servicesLoading } = useServices({ limit: 50 });
  const createService = useCreateService();
  const updateService = useUpdateService();
  const deleteService = useDeleteService();

  // Projects
  const { data: projects, isLoading: projectsLoading } = useProjects({ limit: 50 });
  const createProject = useCreateProject();
  const updateProject = useUpdateProject();
  const deleteProject = useDeleteProject();

  // Team
  const { data: team, isLoading: teamLoading } = useTeamMembers({ limit: 50 });
  const createTeam = useCreateTeamMember();
  const updateTeam = useUpdateTeamMember();
  const deleteTeam = useDeleteTeamMember();

  // Blogs
  const { data: blogs, isLoading: blogsLoading } = useBlogs({ limit: 50 });
  const createBlog = useCreateBlog();
  const updateBlog = useUpdateBlog();
  const deleteBlog = useDeleteBlog();

  // Testimonials
  const { data: testimonials, isLoading: testimonialsLoading } = useTestimonials({ limit: 50 });
  const createTestimonial = useCreateTestimonial();
  const updateTestimonial = useUpdateTestimonial();
  const deleteTestimonial = useDeleteTestimonial();

  // Faqs
  const { data: faqs, isLoading: faqsLoading } = useFaqs();
  const createFaq = useCreateFaq();
  const updateFaq = useUpdateFaq();
  const deleteFaq = useDeleteFaq();

  // Pricing
  const { data: pricing, isLoading: pricingLoading } = usePricingPlans();
  const createPricing = useCreatePricingPlan();
  const updatePricing = useUpdatePricingPlan();
  const deletePricing = useDeletePricingPlan();

  // Users
  const { data: users, isLoading: usersLoading } = useUsers({ limit: 50 });
  const createUser = useCreateUser();
  const updateUser = useUpdateUser();
  const deleteUser = useDeleteUser();

  const tabs = [
    { key: "services", label: "Services", count: services?.length || 0 },
    { key: "projects", label: "Projects", count: projects?.length || 0 },
    { key: "team", label: "Team Members", count: team?.length || 0 },
    { key: "blogs", label: "Blogs", count: blogs?.length || 0 },
    { key: "testimonials", label: "Testimonials", count: testimonials?.length || 0 },
    { key: "faqs", label: "FAQs", count: faqs?.length || 0 },
    { key: "pricing", label: "Pricing Plans", count: pricing?.length || 0 },
    { key: "users", label: "Users", count: users?.length || 0 },
  ];

  const handleLogout = () => {
    logout();
    window.location.href = "/auth/login";
  };

  return (
    <div className="min-h-screen bg-[#F5F7FA]">
      <header className="bg-white shadow-sm sticky top-0 z-20">
        <div className="container-x px-6 py-4 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-extrabold text-navy">Admin Dashboard</h1>
            <p className="text-sm text-slate-500">Welcome back, {user.name}</p>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-sm text-navy">{user.email}</span>
            <button
              onClick={handleLogout}
              className="px-4 py-2 rounded-lg bg-red-100 text-red-600 text-sm font-semibold hover:bg-red-200 transition-colors"
            >
              Logout
            </button>
          </div>
        </div>
      </header>

      <div className="container-x px-6 py-8">
        {/* Tabs */}
        <div className="flex gap-2 overflow-x-auto mb-8 pb-2 scrollbar-hide">
          {tabs.map((tab) => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold whitespace-nowrap transition-colors ${
                activeTab === tab.key
                  ? "bg-primary text-white"
                  : "bg-white text-slate-600 hover:bg-slate-100 border border-slate-200"
              }`}
            >
              {tab.label} <span className="text-xs">{tab.count}</span>
            </button>
          ))}
        </div>

        {/* Active Tab Content */}
        {activeTab === "services" && (
          <ResourceManager
            title="Services"
            items={services || []}
            loading={servicesLoading}
            onCreate={createService.mutate}
            isCreating={createService.isPending}
            onUpdate={updateService.mutate}
            isUpdating={updateService.isPending}
            onDelete={deleteService.mutate}
            isDeleting={deleteService.isPending}
            fields={["title", "description", "icon", "image", "details"]}
          />
        )}
        {activeTab === "projects" && (
          <ResourceManager
            title="Projects"
            items={projects || []}
            loading={projectsLoading}
            onCreate={createProject.mutate}
            isCreating={createProject.isPending}
            onUpdate={updateProject.mutate}
            isUpdating={updateProject.isPending}
            onDelete={deleteProject.mutate}
            isDeleting={deleteProject.isPending}
            fields={["title", "category", "client", "image", "description", "details"]}
          />
        )}
        {activeTab === "team" && (
          <ResourceManager
            title="Team Members"
            items={team || []}
            loading={teamLoading}
            onCreate={createTeam.mutate}
            isCreating={createTeam.isPending}
            onUpdate={updateTeam.mutate}
            isUpdating={updateTeam.isPending}
            onDelete={deleteTeam.mutate}
            isDeleting={deleteTeam.isPending}
            fields={["name", "role", "email", "phone", "image", "bio"]}
          />
        )}
        {activeTab === "blogs" && (
          <ResourceManager
            title="Blogs"
            items={blogs || []}
            loading={blogsLoading}
            onCreate={createBlog.mutate}
            isCreating={createBlog.isPending}
            onUpdate={updateBlog.mutate}
            isUpdating={updateBlog.isPending}
            onDelete={deleteBlog.mutate}
            isDeleting={deleteBlog.isPending}
            fields={["title", "author", "excerpt", "content", "image", "date"]}
          />
        )}
        {activeTab === "testimonials" && (
          <ResourceManager
            title="Testimonials"
            items={testimonials || []}
            loading={testimonialsLoading}
            onCreate={createTestimonial.mutate}
            isCreating={createTestimonial.isPending}
            onUpdate={updateTestimonial.mutate}
            isUpdating={updateTestimonial.isPending}
            onDelete={deleteTestimonial.mutate}
            isDeleting={deleteTestimonial.isPending}
            fields={["name", "role", "company", "content", "image", "rating"]}
          />
        )}
        {activeTab === "faqs" && (
          <ResourceManager
            title="FAQs"
            items={faqs || []}
            loading={faqsLoading}
            onCreate={createFaq.mutate}
            isCreating={createFaq.isPending}
            onUpdate={updateFaq.mutate}
            isUpdating={updateFaq.isPending}
            onDelete={deleteFaq.mutate}
            isDeleting={deleteFaq.isPending}
            fields={["question", "answer", "order"]}
          />
        )}
        {activeTab === "pricing" && (
          <ResourceManager
            title="Pricing Plans"
            items={pricing || []}
            loading={pricingLoading}
            onCreate={createPricing.mutate}
            isCreating={createPricing.isPending}
            onUpdate={updatePricing.mutate}
            isUpdating={updatePricing.isPending}
            onDelete={deletePricing.mutate}
            isDeleting={deletePricing.isPending}
            fields={["name", "price", "popular", "features"]}
          />
        )}
        {activeTab === "users" && (
          <ResourceManager
            title="Users"
            items={users || []}
            loading={usersLoading}
            onCreate={createUser.mutate}
            isCreating={createUser.isPending}
            onUpdate={updateUser.mutate}
            isUpdating={updateUser.isPending}
            onDelete={deleteUser.mutate}
            isDeleting={deleteUser.isPending}
            fields={["name", "email", "role", "isActive", "password"]}
          />
        )}
      </div>
    </div>
  );
};

const ResourceManager = ({
  title,
  items,
  loading,
  onCreate,
  isCreating,
  onUpdate,
  isUpdating,
  onDelete,
  isDeleting,
  fields,
}) => {
  const [editing, setEditing] = useState(null);
  const [formData, setFormData] = useState({});
  const [newItem, setNewItem] = useState({});
  const [showCreate, setShowCreate] = useState(false);

  const handleEdit = (item) => {
    setEditing(item._id);
    setFormData({ ...item });
  };

  const handleSave = async (e) => {
    e.preventDefault();
    if (editing) {
      await onUpdate({ id: editing, data: formData });
      setEditing(null);
      setFormData({});
    } else {
      await onCreate(newItem);
      setNewItem({});
      setShowCreate(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this item?")) {
      await onDelete(id);
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-sm overflow-hidden">
      <div className="p-6 border-b border-slate-100 flex items-center justify-between">
        <h2 className="text-xl font-bold text-navy">{title}</h2>
        <button
          onClick={() => setShowCreate(!showCreate)}
          className={`px-4 py-2 rounded-lg text-sm font-semibold transition-colors ${
            showCreate ? "bg-navy text-white" : "bg-primary text-white hover:bg-navy"
          }`}
        >
          {showCreate ? "Cancel" : <Plus size={18} /> Add New}
        </button>
      </div>

      {showCreate && (
        <div className="p-6 border-b border-slate-100 bg-slate-50/50">
          <form onSubmit={handleSave} className="space-y-4">
            {fields.map((field) => (
              <div key={field}>
                <label className="block text-xs font-medium text-slate-600 uppercase mb-1">
                  {field}
                </label>
                <input
                  type={field === "password" ? "password" : "text"}
                  required
                  className="w-full px-3 py-2 rounded border border-slate-200 focus:ring-2 focus:ring-primary outline-none text-sm"
                  value={newItem[field] || ""}
                  onChange={(e) => setNewItem({ ...newItem, [field]: e.target.value })}
                />
              </div>
            ))}
            <button
              type="submit"
              disabled={isCreating}
              className="w-full py-2 rounded-lg bg-primary text-white text-sm font-semibold disabled:opacity-50 transition-colors"
            >
              {isCreating ? "Creating..." : "Create"}
            </button>
          </form>
        </div>
      )}

      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <thead>
            <tr className="bg-slate-50 border-b border-slate-100">
              {fields.map((field) => (
                <th key={field} className="px-4 py-3 text-xs font-semibold text-slate-500 uppercase">
                  {field}
                </th>
              ))}
              <th className="px-4 py-3 text-xs font-semibold text-slate-500 uppercase">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {items.map((item) => (
              <tr key={item._id} className="hover:bg-slate-50 transition-colors">
                {fields.map((field) => (
                  <td key={field} className="px-4 py-3 text-sm text-slate-700">
                    {editing === item._id ? (
                      <input
                        type={field === "password" ? "password" : "text"}
                        className="w-full px-2 py-1 rounded border border-slate-200 focus:ring-2 focus:ring-primary outline-none text-sm"
                        value={formData[field] || ""}
                        onChange={(e) => setFormData({ ...formData, [field]: e.target.value })}
                      />
                    ) : (
                      item[field] ?? "-"
                    )}
                  </td>
                ))}
                <td className="px-4 py-3">
                  {editing === item._id ? (
                    <div className="flex gap-2">
                      <button
                        onClick={handleSave}
                        disabled={isUpdating}
                        className="px-3 py-1.5 rounded bg-primary text-white text-xs font-semibold disabled:opacity-50"
                      >
                        {isUpdating ? "Saving..." : "Save"}
                      </button>
                      <button
                        onClick={() => setEditing(null)}
                        className="px-3 py-1.5 rounded bg-slate-200 text-slate-600 text-xs font-semibold hover:bg-slate-300"
                      >
                        Cancel
                      </button>
                    </div>
                  ) : (
                    <div className="flex gap-2">
                      <button
                        onClick={() => handleEdit(item)}
                        className="px-3 py-1.5 rounded bg-primary text-white text-xs font-semibold hover:bg-navy"
                      >
                        <Edit size={16} /> Edit
                      </button>
                      <button
                        onClick={() => handleDelete(item._id)}
                        className="px-3 py-1.5 rounded bg-red-50 text-red-600 text-xs font-semibold hover:bg-red-100"
                      >
                        <Trash2 size={16} /> Delete
                      </button>
                    </div>
                  )}
                </td>
              </tr>
            ))}
            {items.length === 0 && (
              <tr>
                <td colSpan={fields.length + 1} className="px-4 py-8 text-center text-slate-400 text-sm">
                  No items found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {loading && (
        <div className="p-4 text-center text-sm text-slate-500">Loading...</div>
      )}
    </div>
  );
};

export default AdminDashboard;