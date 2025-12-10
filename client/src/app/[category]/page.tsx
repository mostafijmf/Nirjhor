import Navbar from "@/components/layout/navbar";

interface CategoryPageProps {
  params: Promise<{ category: string }>;
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}

const CategoryPage = async ({ params, searchParams }: CategoryPageProps) => {
  const query = await searchParams;
  console.log(query);
  return (
    <>
      <Navbar />
      Hello
    </>
  );
};

export default CategoryPage;
