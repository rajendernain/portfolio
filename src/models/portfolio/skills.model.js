import mongoose from "mongoose";
import { v4 as uuidv4 } from "uuid";

const SkillModel = new mongoose.Schema({
    skillsId: {
        type: String,
        default: () => uuidv4(),
        unique: true,
    },
    userid:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"authentications",
        required:true
    },
    technologies: {
        type: String,
        required: true,
    },
    category: {
        type: String,
        required: true,
    },
    proficiency: {
        type: Number,
        min: 0,
        max: 100,
        required: true,
    },
    icon: {
        type: String,
    },
})
const SkillSchema = mongoose.models.skills || mongoose.model("skills",SkillModel);
export default SkillSchema;