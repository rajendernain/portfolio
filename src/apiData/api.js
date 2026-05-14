import axios from "axios";


const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL || "";
const CATEGORY_ID = process.env.NEXT_PUBLIC_CATEGORY_ID;
const HERO_ID = process.env.NEXT_PUBLIC_HERO_ID;
const USER_ID = process.env.NEXT_PUBLIC_USERID


export const getHeroData=async ()=> {

    try {
        const res = await axios.get(`${BASE_URL}/api/portfolio/hero/getSection`, {
            params: {
                heroId: HERO_ID
            }
        });
        // Return only the data part
        return res.data?.data ?? [];
    } catch (err) {
        console.error("Error fetching experience:", err);
        throw new Error("Failed to load experience data");
    }
}

export const getUserSkillsData=async ()=> {

    try {
        const res = await axios.get(`${BASE_URL}/api/portfolio/skills/getSkills`, {
            params: {
                userid: USER_ID
            }
        });
        // Return only the data part
        return res.data;
    } catch (err) {
        console.error("Error fetching experience:", err);
        throw new Error("Failed to load experience data");
    }
}

export const getContactData=async ()=> {

    try {
        const res = await axios.get(`${BASE_URL}/api/portfolio/contact/getContact`, {
            params: {
                heroId: HERO_ID,
                userid: USER_ID
            }
        });
        // Return only the data part
        return res.data?.data ?? [];
    } catch (err) {
        console.error("Error fetching contact details:", err);
        throw new Error("Failed to load contact details");
    }
}

/**
 * Submit visitor contact form message
 * @param {Object} data - Form data {name, email, subject, message}
 */
export const submitContactForm = async (data) => {
    try {
        const res = await axios.post(`${BASE_URL}/api/portfolio/contact/submitMessage`, data);
        return { success: res.data.success, message: res.data.message };
    } catch (err) {
        console.error("Error submitting contact form:", err);
        return {
            success: false,
            error: err.response?.data?.message || "Failed to send message",
        };
    }
};

export const fetchAboutData = async ()=>{
    try {
        const res = await axios.get(`${BASE_URL}/api/portfolio/about/getAbout`,{
            params:{
                userid:USER_ID
            }
        });
        // Return only the data part
        return res.data?.data ?? [];
    } catch (err) {
        console.error("Error fetching experience:", err);
        throw new Error("Failed to load experience data");
    }
}

export const fetchEdutData = async ()=>{
    try {
        const res = await axios.get(`${BASE_URL}/api/portfolio/education/getEdu`,{
            params:{
                userid:USER_ID
            }
        });
        // Return only the data part
        return res.data?.data ?? [];
    } catch (err) {
        console.error("Error fetching education:", err);
        throw new Error("Failed to load education data");
    }
}

export const fetchProjectData = async ()=>{
    try {
        const res = await axios.get(`${BASE_URL}/api/portfolio/projects/getProjects`,{
            params:{
                userid:USER_ID
            }
        });
        // Return only the data part
        return res.data?.data ?? [];
    } catch (err) {
        console.error("Error fetching project data:", err);
        throw new Error("Failed to load project data");
    }
}

export const fetchCertificateData = async ()=>{
    try {
        const res = await axios.get(`${BASE_URL}/api/portfolio/certificates/getCertificates`,{
            params:{
                userid:USER_ID
            }
        });
        // Return only the data part
        return res.data?.data ?? [];
    } catch (err) {
        console.error("Error fetching cert data:", err);
        throw new Error("Failed to load cert data");
    }
}

export const fetchAchievementData = async ()=>{
    try {
        const res = await axios.get(`${BASE_URL}/api/portfolio/achievement/getAchievement`,{
            params:{
                userid:USER_ID
            }
        });
        // Return only the data part
        return res.data?.data ?? [];
    } catch (err) {
        console.error("Error fetching achievement data:", err);
        throw new Error("Failed to load achievement data");
    }
}

export const fetchExperienceData = async () => {
    try {
        const res = await axios.get(`${BASE_URL}/api/portfolio/experience/getExp`, {
            params: {
                categoryId: CATEGORY_ID
            }
        });
        // Return only the data part
        return res.data?.data ?? [];
    } catch (err) {
        console.error("Error fetching experience:", err);
        throw new Error("Failed to load experience data");
    }
};

