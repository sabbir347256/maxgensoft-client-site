import { apiService } from "./apiService";

/**
 * @typedef {Object} SiteData
 * @property {Object[]} services
 * @property {Object[]} projects
 * @property {Object[]} team
 * @property {Object[]} blogs
 * @property {Object[]} testimonials
 * @property {Object[]} faqs
 * @property {Object[]} pricing
 * @property {Object[]} products
 * @property {Object[]} counters
 * @property {Object|null} about
 * @property {Object|null} hero
 * @property {Object|null} contactInfo
 * @property {Object|null} footer
 * @property {Object[]} process
 * @property {Object|null} whyChoose
 * @property {Object|null} consultation
 * @property {Object|null} serviceDetails
 */

class SiteDataApi {
  async getAllSiteData() {
    try {
      const [
        servicesRes,
        projectsRes,
        teamRes,
        blogsRes,
        testimonialsRes,
        faqsRes,
        pricingRes,
        productsRes,
        countersRes,
        aboutRes,
        heroRes,
        contactRes,
        footerRes,
        processRes,
        whyChooseRes,
        consultationRes,
        serviceDetailsRes,
      ] = await Promise.allSettled([
        apiService.getAllServices({ limit: 50 }),
        apiService.getAllProjects({ limit: 50 }),
        apiService.getAllTeamMembers({ limit: 50 }),
        apiService.getAllBlogs({ limit: 50 }),
        apiService.getAllTestimonials({ limit: 50 }),
        apiService.getAllFaqs(),
        apiService.getAllPricingPlans(),
        apiService.getAllProducts({ limit: 50 }),
        apiService.getCounters(),
        apiService.getAboutData(),
        apiService.getHeroData(),
        apiService.getContactInfo(),
        apiService.getFooterData(),
        apiService.getProcessSteps(),
        apiService.getWhyChooseData(),
        apiService.getConsultationData(),
        apiService.getServiceDetailsData(),
      ]);

      return {
        services: servicesRes.status === "fulfilled" ? servicesRes.value.data.data : [],
        projects: projectsRes.status === "fulfilled" ? projectsRes.value.data.data : [],
        team: teamRes.status === "fulfilled" ? teamRes.value.data.data : [],
        blogs: blogsRes.status === "fulfilled" ? blogsRes.value.data.data : [],
        testimonials: testimonialsRes.status === "fulfilled" ? testimonialsRes.value.data.data : [],
        faqs: faqsRes.status === "fulfilled" ? faqsRes.value.data : [],
        pricing: pricingRes.status === "fulfilled" ? pricingRes.value.data : [],
        products: productsRes.status === "fulfilled" ? productsRes.value.data.data : [],
        counters: countersRes.status === "fulfilled" ? countersRes.value.data : [],
        about: aboutRes.status === "fulfilled" ? aboutRes.value.data : null,
        hero: heroRes.status === "fulfilled" ? heroRes.value.data : null,
        contactInfo: contactRes.status === "fulfilled" ? contactRes.value.data : null,
        footer: footerRes.status === "fulfilled" ? footerRes.value.data : null,
        process: processRes.status === "fulfilled" ? processRes.value.data : [],
        whyChoose: whyChooseRes.status === "fulfilled" ? whyChooseRes.value.data : null,
        consultation: consultationRes.status === "fulfilled" ? consultationRes.value.data : null,
        serviceDetails: serviceDetailsRes.status === "fulfilled" ? serviceDetailsRes.value.data : null,
      };
    } catch (error) {
      console.error("Failed to fetch site data:", error);
      return this.getEmptySiteData();
    }
  }

  getEmptySiteData() {
    return {
      services: [],
      projects: [],
      team: [],
      blogs: [],
      testimonials: [],
      faqs: [],
      pricing: [],
      products: [],
      counters: [],
      about: null,
      hero: null,
      contactInfo: null,
      footer: null,
      process: [],
      whyChoose: null,
      consultation: null,
      serviceDetails: null,
    };
  }
}

export const siteDataApi = new SiteDataApi();