import PageContainer from "@/components/dashboard/page-container";
import PasswordForm from "@/components/dashboard/profile/password-form";
import ProfileForm from "@/components/dashboard/profile/profile-form";
import { getUser } from "@/fetch-api/user";
import { ROUTES } from "@/lib/routes";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Profile",
};

const ProfilePage = async () => {
  const { data } = await getUser();

  return (
    <PageContainer
      title="Personal Information"
      breadcrumb={{ label: "Profile", path: ROUTES.dashboard.profile }}
      className="max-lg:px-0 min-h-[90vh]"
    >
      <ProfileForm user={data?.payload?.user} />
      <PasswordForm user={data?.payload?.user} />
    </PageContainer>
  );
};

export default ProfilePage;
