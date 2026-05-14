"use client"

import * as React from "react"
import {
  IconDashboard,
} from "@tabler/icons-react"
import {
  Home,
  User,
  Code2,
  Briefcase,
  GraduationCap,
  FolderKanban,
  Award,
  Trophy,
  Wrench,
  PenLine,
  Mail,
} from "lucide-react"
import { NavUser } from "@/components/ui/nav-user"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar"
import {
  Avatar,
  AvatarFallback,
} from "@/components/ui/avatar"
import {NavProject} from "@/components/sidebar/nav-project";
import {getUserProfileData} from "@/apiData/adminApi"

const data = {
  navProject:[
    {
      title: "Dashboard",
      url: "/admin/",
      icon: IconDashboard,
    },
    {
      title: "Hero Section",
      url: "#",
      icon: Home,
      isActive: false,
      items: [
        {
          title: "get data",
          url: "/admin/hero",
        },
        {
          title: "post data",
          url: "/admin/hero/postData",
        },
        {
          title: "update data",
          url: "/admin/hero/updateData",
        },
      ],
    },
    {
      title: "About Section",
      url: "#",
      icon: User,
      items: [
        {
          title: "Get Method",
          url: "/admin/about",
        },
        {
          title: "Post Method",
          url: "/admin/about/post",
        },
        {
          title: "Update Method",
          url: "/admin/about/update",
        },
      ],
    },
    {
      title: "Skill Section",
      url: "#",
      icon: Code2,
      items: [
        {
          title: "Get Method",
          url: "/admin/skills/get_skills",
        },
        {
          title: "Post Method",
          url: "/admin/skills/post_skills",
        },
        {
          title: "Update Method",
          url: "#",
        },
        {
          title: "Delete Method",
          url: "/admin/skills/delete_skills",
        },
      ],
    },
    {
      title: "Experience Section",
      url: "#",
      icon: Briefcase,
      items: [
        {
          title: "Get Method",
          url: "/admin/experience",
        },
        {
          title: "Post Method",
          url: "/admin/experience/postExperience",
        },
        // {
        //   title: "Update Method",
        //   url: "#",
        // },
        {
          title: "Delete Method",
          url: "/admin/experience/delete_experience",
        },
      ],
    },
    {
      title: "Education Section",
      url: "#",
      icon: GraduationCap,
      items: [
        {
          title: "Get Method",
          url: "/admin/education",
        },
        {
          title: "Post Method",
          url: "/admin/education/postEducation",
        },
        // {
        //   title: "Update Method",
        //   url: "#",
        // },
        {
          title: "Delete Method",
          url: "/admin/education/delete_education",
        },
      ],
    },
    {
      title: "Project Section",
      url: "#",
      icon: FolderKanban,
      items: [
        {
          title: "Get Method",
          url: "/admin/projects/get_projects",
        },
        {
          title: "Post Method",
          url: "/admin/projects/post_projects",
        },
        {
          title: "Update Method",
          url: "#",
        },
        {
          title: "Delete Method",
          url: "/admin/projects/delete_projects",
        },
      ],
    },
    {
      title: "Certification Section",
      url: "#",
      icon: Award,
      items: [
        {
          title: "Get Method",
          url: "/admin/certification/get_certification",
        },
        {
          title: "Post Method",
          url: "/admin/certification/post_certification",
        },
        // {
        //   title: "Update Method",
        //   url: "#",
        // },
        {
          title: "Delete Method",
          url: "/admin/certification/delete_certification",
        },
      ],
    },
    {
      title: "Achievement Section",
      url: "#",
      icon: Trophy,
      items: [
        {
          title: "Get Method",
          url: "/admin/achievement/get_achievement",
        },
        {
          title: "Post Method",
          url: "/admin/achievement/post_achievement",
        },
        // {
        //   title: "Update Method",
        //   url: "#",
        // },
        {
          title: "Delete Method",
          url: "/admin/achievement/delete_achievement",
        },
      ],
    },
    {
      title: "Service Section",
      url: "#",
      icon: Wrench,
      items: [
        {
          title: "Get Method",
          url: "/admin/service/get_service",
        },
        {
          title: "Post Method",
          url: "/admin/service/post_service",
        },
        // {
        //   title: "Update Method",
        //   url: "#",
        // },
        {
          title: "Delete Method",
          url: "/admin/service/delete_service",
        },
      ],
    },
    {
      title: "Blog Section",
      url: "#",
      icon: PenLine,
      items: [
        {
          title: "Get Method",
          url: "/admin/blogs",
        },
        {
          title: "Post Method",
          url: "/admin/blogs/post_blog",
        },
        {
          title: "Delete Method",
          url: "/admin/blogs/delete_blog",
        },
      ],
    },
    {
      title: "Contact Section",
      url: "#",
      icon: Mail,
      items: [
        {
          title: "Get Method",
          url: "/admin/contact/get_contact",
        },
        {
          title: "Post Method",
          url: "/admin/contact/post_contact",
        },
        {
          title: "Update Method",
          url: "/admin/contact/update_contact",
        }
      ],
    },
  ],
}

export function AppSidebar({
  ...props
}) {
  const [userData, setUserData] = React.useState({});

  React.useEffect(() => {
    const fetchUser = async () => {
      try {
        const profileResponse = await getUserProfileData();

        if (profileResponse?.success) {
          const user = profileResponse.data;
          setUserData({
            _id: user._id,
            name: user.full_name || user.username || "User",
            email: user.email || "",
          });
        }
      } catch (error) {
        console.error("Error fetching user data for sidebar:", error);
      }
    };
    fetchUser();
  }, []);

  return (
    <Sidebar collapsible="offcanvas" {...props}>
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton asChild className="data-[slot=sidebar-menu-button]:p-1.5!">
              <a href="#">
                <Avatar className="size-5! rounded-sm grayscale">
                  <AvatarFallback className="rounded-sm text-[10px]">
                    {userData?.name?.charAt(0).toUpperCase() || "U"}
                  </AvatarFallback>
                </Avatar>
                <span className="text-base font-semibold">{userData?.name || "Loading..."}</span>
              </a>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>
      <SidebarContent>
        <NavProject items={data.navProject} />
      </SidebarContent>
      <SidebarFooter>
        <NavUser user={userData} />
      </SidebarFooter>
    </Sidebar>
  );
}
