import Image from "next/image";

export function BrandLogo() {
  return <Image src="/images/jeremias-logo.webp" alt="" width={1844} height={1888} sizes="40px" loading="eager" className="brand-logo"/>;
}
