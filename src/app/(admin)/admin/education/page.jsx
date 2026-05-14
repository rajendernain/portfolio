'use client'
import GetEducationSection from "@/components/admin/education/getEducation";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { GraduationCap, Plus, Trash2, BookOpen, Award } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { fetchAdminEducationData } from "@/apiData/adminApi";

export default function EducationPage(){
    const [stats, setStats] = useState({ total: 0, current: 0, completed: 0 });
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchAdminEducationData()
            .then((data) => {
                const current = data.filter(edu => edu.current).length;
                const completed = data.filter(edu => !edu.current).length;
                setStats({ total: data.length, current, completed });
            })
            .catch((err) => console.error(err))
            .finally(() => setLoading(false));
    }, []);

    return(
        <div className='min-h-screen pt-4 pb-8'>
            <div className="container mx-auto px-4 space-y-6">
                {/* Header Section */}
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                    <div>
                        <h1 className="text-3xl font-bold flex items-center gap-3">
                            <GraduationCap className="w-8 h-8 text-primary" />
                            Education Management
                        </h1>
                        <p className="text-muted-foreground mt-2">
                            Manage your academic background and achievements
                        </p>
                    </div>
                    <div className="flex flex-wrap gap-2">
                        <Link href="/admin/education/postEducation">
                            <Button className="gap-2">
                                <Plus className="w-4 h-4" />
                                Add Education
                            </Button>
                        </Link>
                        <Link href="/admin/education/delete_education">
                            <Button variant="destructive" className="gap-2">
                                <Trash2 className="w-4 h-4" />
                                Delete Records
                            </Button>
                        </Link>
                    </div>
                </div>

                {/* Stats Cards */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <Card>
                        <CardHeader className="pb-3">
                            <CardDescription className="flex items-center gap-2">
                                <BookOpen className="w-4 h-4" />
                                Total Records
                            </CardDescription>
                            <CardTitle className="text-3xl">
                                {loading ? "..." : stats.total}
                            </CardTitle>
                        </CardHeader>
                    </Card>
                    <Card>
                        <CardHeader className="pb-3">
                            <CardDescription className="flex items-center gap-2">
                                <GraduationCap className="w-4 h-4 text-blue-500" />
                                Currently Pursuing
                            </CardDescription>
                            <CardTitle className="text-3xl text-blue-500">
                                {loading ? "..." : stats.current}
                            </CardTitle>
                        </CardHeader>
                    </Card>
                    <Card>
                        <CardHeader className="pb-3">
                            <CardDescription className="flex items-center gap-2">
                                <Award className="w-4 h-4 text-green-500" />
                                Completed
                            </CardDescription>
                            <CardTitle className="text-3xl text-green-500">
                                {loading ? "..." : stats.completed}
                            </CardTitle>
                        </CardHeader>
                    </Card>
                </div>

                {/* Education List Section */}
                <Card>
                    <CardHeader>
                        <CardTitle>Education Records</CardTitle>
                        <CardDescription>
                            All your academic qualifications and achievements
                        </CardDescription>
                    </CardHeader>
                    <CardContent className="p-0">
                        <GetEducationSection/>
                    </CardContent>
                </Card>
            </div>
        </div>
    )
}