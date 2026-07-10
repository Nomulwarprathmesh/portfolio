// import Image from "next/image";
// import Link from "next/link";

// export default function Logo() {
//   return (
//     <Link href="/" className="flex items-center">
//       <Image
//         src="/logo.png"
//         alt="Prathmesh Logo"
//         width={100}
//         height={100}
//         priority
//         className="h-60 w-auto"
//       />
//     </Link>
//   );
// }
import Image from "next/image";
import Link from "next/link";
import logo from "../../public/image.png";

export default function Logo() {
  return (
    <Link href="/" className="flex items-center">
      <Image
        src={logo}
        alt="Prathmesh Logo"
        width={logo.width}
        height={logo.height}
        priority
        className="h-auto w-auto max-w-[140px] sm:max-w-[160px]"
      />
    </Link>
  );
}
