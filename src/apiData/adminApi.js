import axios from "axios";

const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL || "";


export const getAdminHeroData=async ()=> {

    try {
        const res = await axios.get(`${BASE_URL}/api/admin/hero/gethero`);
        // Return only the data part
        return res.data?.data ?? [];
    } catch (err) {
        console.error("Error fetching experience:", err);
        throw new Error("Failed to load experience data");
    }
}

export const getUserProfileData=async ()=> {

    try {
        const res = await axios.get(`${BASE_URL}/api/auth/profile`);
        // Return only the data part
        return res.data;
    } catch (err) {
        console.error("Error fetching user profile:", err);
        throw new Error("Failed to load user data");
    }
}

export const getProjectData=async ()=> {

    try {
        const res = await axios.get(`${BASE_URL}/api/admin/projects/getprojects`);
        // Return only the data part
        return res.data?.data ?? [];
    } catch (err) {
        console.error("Error fetching experience:", err);
        throw new Error("Failed to load project data");
    }
}

export const getSkillsData=async ()=> {

    try {
        const res = await axios.get(`${BASE_URL}/api/admin/skills/getskills?page=1&limit=10`);
        // Return only the data part
        return res.data;
    } catch (err) {
        console.error("Error fetching experience:", err);
        throw new Error("Failed to load project data");
    }
}

export const fetchAdminAboutData = async ()=>{
    try {
        const res = await axios.get(`${BASE_URL}/api/admin/about/getabout`);
        // Return only the data part
        return res.data?.data ?? [];
    } catch (err) {
        console.error("Error fetching experience:", err);
        throw new Error("Failed to load experience data");
    }
}

export const fetchAdminExperienceData = async () => {
    try {
        const res = await axios.get(`${BASE_URL}/api/admin/experience/getexp`);
        // Return only the data part
        return res.data?.data ?? [];
    } catch (err) {
        console.error("Error fetching experience:", err);
        throw new Error("Failed to load experience data");
    }
};

export const fetchAdminEducationData = async () => {
    try {
        const res = await axios.get(`${BASE_URL}/api/admin/education/geteducation/`);
        // Return only the data part
        return res.data?.data ?? [];
    } catch (err) {
        console.error("Error fetching experience:", err);
        throw new Error("Failed to load experience data");
    }
}
export const fetchAdminCertificationData = async () => {
    try {
        const res = await axios.get(`${BASE_URL}/api/admin/certificates/getcertificates/`);
        // Return only the data part
        return res.data?.data ?? [];
    } catch (err) {
        console.error("Error fetching experience:", err);
        throw new Error("Failed to load experience data");
    }
}
export const fetchAdminAchievementData = async () => {
    try {
        const res = await axios.get(`${BASE_URL}/api/admin/achievement/getachievement`);
        // Return only the data part
        return res.data?.data ?? [];
    } catch (err) {
        console.error("Error fetching experience:", err);
        throw new Error("Failed to load experience data");
    }
}
export const fetchAdminServiceData = async () => {
    try {
        const res = await axios.get(`${BASE_URL}/api/admin/service/getservice`);
        // Return only the data part
        return res.data?.data ?? [];
    } catch (err) {
        console.error("Error fetching experience:", err);
        throw new Error("Failed to load experience data");
    }
}

export const fetchAdminBlogData = async () => {
    try {
        const res = await axios.get(`${BASE_URL}/api/admin/blog/getblog`);
        // Return only the data part
        return res.data?.data ?? [];
    } catch (err) {
        console.error("Error fetching experience:", err);
        throw new Error("Failed to load experience data");
    }
}

export const fetchAdminHeroData = async () => {
    try {
        const res = await axios.get(`${BASE_URL}/api/admin/hero/gethero`);
        // Return only the data part
        return res.data?.data ?? [];
    } catch (err) {
        console.error("Error fetching experience:", err);
        throw new Error("Failed to load experience data");
    }
}

export const postHeroData = async (payload) => {
    try {
                const res = await axios.post(
                    `${BASE_URL}/api/portfolio/hero/postSection`,
                    payload,
                    {
                        headers: {
                            "Content-Type": "multipart/form-data",
                        },
                    }
                );
                return res.data;



    } catch (err) {
        console.error("Error posting hero:", err);
        throw new Error(
            err?.response?.data?.message || err?.response?.data?.error || "Failed to save hero data"
        );
    }
}

export const postProjectData = async (payload) => {
    try {
        // const res = await axios.post(`${BASE_URL}/api/portfolio/hero/postSection`, payload);
        // return res.data;
                const res = await axios.post(
                    `${BASE_URL}/api/portfolio/projects/postProjects`,
                    payload,
                    {
                        headers: {
                            "Content-Type": "multipart/form-data",
                        },
                    }
                );
                return res.data;

    } catch (err) {
        console.error("Error posting project:", err);
        throw new Error(
            err?.response?.data?.message || err?.response?.data?.error || "Failed to save project data"
        );
    }
}

export const deleteProjectData = async (projectId) => {
    if (!projectId) {
        throw new Error("projectId is required");
    }
    try {
        const res = await axios.delete(
            `${BASE_URL}/api/portfolio/projects/deleteProjects`,
            {
                data: { projectId },
            }
        );
        return res.data;
    } catch (err) {
        console.error("Error deleting project:", err);
        throw new Error(
            err?.response?.data?.message || err?.response?.data?.error || "Failed to delete project"
        );
    }
}

export const updateHeroData = async (heroId, payload) => {
    if (!heroId) {
        throw new Error("heroId is required");
    }

    const isFormData = payload instanceof FormData;

    try {
        const res = await axios.patch(
            `${BASE_URL}/api/portfolio/hero/updateSection`,
            payload,
            {
                params: { heroId },
                headers: isFormData ? { "Content-Type": "multipart/form-data" } : {},
            }
        );
        return res.data;
    } catch (err) {
        console.error("Error updating hero:", err);
        throw new Error(
            err?.response?.data?.message || err?.response?.data?.error || "Failed to update hero data"
        );
    }
}

export const fetchContactData = async () => {
    try {
        const res = await axios.get(`${BASE_URL}/api/admin/contact/getcontacts`);
        // Return only the data part
        return res.data?.data ?? [];
    } catch (err) {
        console.error("Error fetching experience:", err);
        throw new Error("Failed to load experience data");
    }
}

export const postContactData = async (payload) => {
    try {
        const res = await axios.post(`${BASE_URL}/api/portfolio/contact/postContact`, payload);
        return res.data;
    } catch (err) {
        console.error("Error posting contact:", err);
        throw new Error(
            err?.response?.data?.message || "Failed to save contact data"
        );
    }
}

export const updateContactData = async (contactId, payload) => {
    if (!contactId) {
        throw new Error("contactId is required");
    }
    try {
        const res = await axios.patch(
            `${BASE_URL}/api/portfolio/contact/updateContact`,
            payload,
            {
                params: { contactId },
            }
        );
        return res.data;
    } catch (err) {
        console.error("Error updating contact:", err);
        throw new Error(
            err?.response?.data?.message || "Failed to update contact data"
        );
    }
}

export const postAboutData = async (payload) => {
    try {
        const res = await axios.post(`${BASE_URL}/api/portfolio/about/postAbout`, payload);
        return res.data;
    } catch (err) {
        console.error("Error posting about:", err);
        throw new Error(
            err?.response?.data?.message || err?.response?.data?.error || "Failed to save about data"
        );
    }
}

export const updateAboutData = async (aboutId, payload) => {
    if (!aboutId) {
        throw new Error("aboutId is required");
    }
    try {
        const res = await axios.patch(
            `${BASE_URL}/api/portfolio/about/updateAbout`,
            payload,
            {
                params: { aboutId },
            }
        );
        return res.data;
    } catch (err) {
        console.error("Error updating about:", err);
        throw new Error(
            err?.response?.data?.message || err?.response?.data?.error || "Failed to update about data"
        );
    }
}

export const postBlogData = async (payload) => {
    try {
        const res = await axios.post(`${BASE_URL}/api/portfolio/blog/postBlogs`, payload);
        return res.data;
    } catch (err) {
        console.error("Error posting blog:", err);
        throw new Error(
            err?.response?.data?.message || "Failed to save blog data"
        );
    }
}

export const bulkUploadBlogs = async (payload) => {
    try {
        const res = await axios.post(`${BASE_URL}/api/portfolio/blog/bulkUpload`, payload);
        return res.data;
    } catch (err) {
        console.error("Error bulk uploading blogs:", err);
        throw new Error(
            err?.response?.data?.message || "Failed to bulk upload blogs"
        );
    }
}

export const deleteBlogData = async (payload) => {
    try {
        const res = await axios.delete(`${BASE_URL}/api/portfolio/blog/deleteBlogs`, {
            data: payload,
        });
        return res.data;
    } catch (err) {
        console.error("Error deleting blog:", err);
        throw new Error(
            err?.response?.data?.message || "Failed to delete blog"
        );
    }
}

export const postServiceData = async (payload) => {
    try {
        const res = await axios.post(`${BASE_URL}/api/portfolio/service/postServices`, payload);
        return res.data;
    } catch (err) {
        console.error("Error posting service:", err);
        throw new Error(
            err?.response?.data?.message || "Failed to save service data"
        );
    }
}

export const bulkUploadServices = async (payload) => {
    try {
        const res = await axios.post(`${BASE_URL}/api/portfolio/service/bulkServices`, payload);
        return res.data;
    } catch (err) {
        console.error("Error bulk uploading services:", err);
        throw new Error(
            err?.response?.data?.message || "Failed to bulk upload services"
        );
    }
}

export const deleteServiceData = async (userid, payload) => {
    if (!userid) {
        throw new Error("userid is required");
    }
    try {
        const res = await axios.delete(`${BASE_URL}/api/portfolio/service/deleteServices`, {
            params: { userid },
            data: payload,
        });
        return res.data;
    } catch (err) {
        console.error("Error deleting service:", err);
        throw new Error(
            err?.response?.data?.message || "Failed to delete service"
        );
    }
}

export const postAchievementData = async (payload) => {
    try {
        const res = await axios.post(`${BASE_URL}/api/portfolio/achievement/postAchievement`, payload);
        return res.data;
    } catch (err) {
        console.error("Error posting achievement:", err);
        throw new Error(
            err?.response?.data?.message || "Failed to save achievement data"
        );
    }
}

export const bulkUploadAchievements = async (payload) => {
    try {
        const res = await axios.post(`${BASE_URL}/api/portfolio/achievement/bulkAchievement`, payload);
        return res.data;
    } catch (err) {
        console.error("Error bulk uploading achievements:", err);
        throw new Error(
            err?.response?.data?.message || "Failed to bulk upload achievements"
        );
    }
}

export const deleteAchievementData = async (userid, payload) => {
    if (!userid) {
        throw new Error("userid is required");
    }
    try {
        const res = await axios.delete(`${BASE_URL}/api/portfolio/achievement/deleteAchievement`, {
            params: { userid },
            data: payload,
        });
        return res.data;
    } catch (err) {
        console.error("Error deleting achievement:", err);
        throw new Error(
            err?.response?.data?.message || "Failed to delete achievement"
        );
    }
}

export const postCertificationData = async (payload) => {
    try {
        const res = await axios.post(`${BASE_URL}/api/portfolio/certificates/postCertificate`, payload);
        return res.data;
    } catch (err) {
        console.error("Error posting certification:", err);
        throw new Error(
            err?.response?.data?.message || "Failed to save certification data"
        );
    }
}

export const bulkUploadCertifications = async (payload) => {
    try {
        const res = await axios.post(`${BASE_URL}/api/portfolio/certificates/bulkUpload`, payload);
        return res.data;
    } catch (err) {
        console.error("Error bulk uploading certifications:", err);
        throw new Error(
            err?.response?.data?.message || "Failed to bulk upload certifications"
        );
    }
}

export const deleteCertificationData = async (payload) => {
    try {
        const res = await axios.delete(`${BASE_URL}/api/portfolio/certificates/deleteCertificate`, {
            data: payload,
        });
        return res.data;
    } catch (err) {
        console.error("Error deleting certification:", err);
        throw new Error(
            err?.response?.data?.message || "Failed to delete certification"
        );
    }
}

export const deleteEducationData = async (userid, payload) => {
    if (!userid) {
        throw new Error("userid is required");
    }
    try {
        const res = await axios.delete(`${BASE_URL}/api/portfolio/education/deleteEdu`, {
            params: { userid },
            data: payload,
        });
        return res.data;
    } catch (err) {
        console.error("Error deleting education:", err);
        throw new Error(
            err?.response?.data?.message || "Failed to delete education"
        );
    }
}

export const postEducationData = async (payload) => {
    try {
        const res = await axios.post(`${BASE_URL}/api/portfolio/education/postEdu`, payload);
        return res.data;
    } catch (err) {
        console.error("Error posting education:", err);
        throw new Error(
            err?.response?.data?.message || "Failed to save education data"
        );
    }
}

export const postExperienceData = async (payload) => {
    try {
        const res = await axios.post(`${BASE_URL}/api/portfolio/experience/postExp`, payload);
        return res.data;
    } catch (err) {
        console.error("Error posting experience:", err);
        throw new Error(
            err?.response?.data?.message || "Failed to save experience data"
        );
    }
}

export const deleteExperienceData = async (payload) => {
    try {
        const res = await axios.delete(`${BASE_URL}/api/portfolio/experience/deleteExp`, {
            data: payload,
        });
        return res.data;
    } catch (err) {
        console.error("Error deleting experience:", err);
        throw new Error(
            err?.response?.data?.message || "Failed to delete experience"
        );
    }
}

export const postSkillsData = async (payload) => {
    try {
        const res = await axios.post(`${BASE_URL}/api/admin/skills/postSkills`, payload);
        console.log(res.data);
        return res.data;
    } catch (err) {
        console.error("Error posting skills data:", err);
        throw new Error(
            err?.response?.data?.message || "Failed to save skills data"
        );
    }
}