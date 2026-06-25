'use client'
import GetEducationSection from "@/components/admin/education/getEducation";


export default function EducationPage(){
    return(
        <div className='min-h-screen pt-4 pb-8'>
            <div className="container mx-auto px-4 space-y-6">
                <GetEducationSection/>
            </div>
        </div>
    )
}