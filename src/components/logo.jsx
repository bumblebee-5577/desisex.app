
import Link from "next/link";

const Logo = () => {
  return (
    <Link href="/" className="flex items-center">
      <span className="text-2xl sm:text-3xl font-bold text-white tracking-tighter">desi</span>
      <span className="text-2xl sm:text-3xl font-bold bg-accent text-accent-foreground px-2 py-0.5 rounded-md ml-1 tracking-tight">
        sex
      </span>
    </Link>
  );
};

export default Logo;
