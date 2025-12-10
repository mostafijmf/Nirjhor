import { getAllCategories } from "@/fetch-api/category";
import { NIRJHOR_EMAIL, NIRJHOR_PHONE, SITE_NAME } from "@/lib/secret";
import { ICategory } from "@/types";
import { Facebook, Instagram, Mail, MessageSquareMore, Phone } from "lucide-react";
import Link from "next/link";

const Footer = async () => {
  const { data } = await getAllCategories();

  return (
    <footer className="w-full bg-primary dark:bg-primary-foreground text-white body-font">
      <div className="container py-20 flex max-lg:flex-wrap justify-between items-start gap-10">
        <div className="lg:max-w-96 w-full">
          <h1 className="text-3xl font-semibold mb-5 uppercase">{SITE_NAME}</h1>
          <ul className="flex flex-col gap-y-3">
            <li>
              {SITE_NAME} is working with premium clothing. We want people to love their clothes and be confident while
              wearing them.
            </li>
            <li>
              <Link href={`mailto:${NIRJHOR_EMAIL}`}>
                <Mail className="size-5 inline-block mr-3" />
                <span>{NIRJHOR_EMAIL}</span>
              </Link>
            </li>
            <li>
              <Link href="tel:+97470431360">
                <Phone className="w-5 h-5 inline-block mr-3" />
                <span>{NIRJHOR_PHONE}</span>
              </Link>
            </li>
          </ul>
        </div>
        <div className="w-max">
          <ul className="flex flex-col gap-y-3">
            <li className="text-lg font-medium">Category</li>
            {data?.payload?.categories?.map((category: ICategory) => (
              <li key={category._id}>
                <Link href={category.slug}>{category.name}</Link>
              </li>
            ))}
            {/* <li>
                            <Link href={"/shop?cat=polo-t-shirt"}>Polo T-shirt</Link>
                        </li>
                        <li>
                            <Link href={"/shop?cat=hoodies"}>Hoodies</Link>
                        </li>
                        <li>
                            <Link href={"/shop?cat=shorts"}>Shorts</Link>
                        </li> */}
          </ul>
        </div>
        <div className="w-max">
          <ul className="flex flex-col gap-y-3">
            <li className="text-lg font-medium">Policy</li>
            <li>
              <Link href={"/terms-and-conditions"}>Terms and Conditions</Link>
            </li>
            <li>
              <Link href={"/privacy-policy"}>Privacy Policy</Link>
            </li>
            <li>
              <Link href={"/return-exchange"}>Return and Exchange</Link>
            </li>
          </ul>
        </div>
        <div className="w-max">
          <ul className="flex flex-col gap-y-3">
            <li className="text-lg font-medium">Payment Method</li>
            <li>Cash On Delivery (COD)</li>
          </ul>
        </div>
      </div>
      <div className="bg-white/5 text-white">
        <div className="container py-4 flex flex-wrap flex-col sm:flex-row justify-between items-center">
          <p className="text-center sm:text-left">
            &copy; {new Date().getFullYear()} All right reserved by —
            <Link href="/" rel="noopener noreferrer" className="text-gray-400 ml-1 text-sm font-bold font-sans uppercase">
              {SITE_NAME}
            </Link>
          </p>
          <div className="flex items-center justify-center gap-x-4 mt-3">
            <Link
              href={`https://wa.me/${NIRJHOR_PHONE}?text=`}
              className="hover:text-white/80"
              title="Whatsapp"
              target="_blank"
            >
              <MessageSquareMore className="size-6" />
            </Link>
            {/* <Link
              href={"https://www.tiktok.com/@rashedul.islam.rafi?is_from_webapp=1&sender_device=pc"}
              className="hover:text-white/80"
              title="Tiktok"
              target="_blank"
            >
              <Icons icon={"bxl:tiktok"} className="size-6" />
            </Link> */}
            <Link
              href={"#"}
              target="_blank"
              className="hover:text-white/80"
              title="Facebook"
            >
              <Facebook className="size-6" />
            </Link>
            <Link
              href={"#"}
              className="hover:text-white/80"
              title="Instagram"
              target="_blank"
            >
              <Instagram className="size-6" />
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
