import Image from "next/image";

export function BrandLogo() {
  return <Image src="/images/jeremias-logo.svg" alt="" width={687} height={229} unoptimized loading="eager" className="brand-logo"/>;
}
