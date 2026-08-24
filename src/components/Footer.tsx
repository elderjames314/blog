import Link from "next/link";

function Footer() {
  return (
    <nav className="contaienr relative flex flex-wrap items-center justify-between mx-auto p-8">
      <div className="space-x-4 text-xl">
        <Link href="/terms">Term and condition</Link>
        <Link href="/privacy">Privacy</Link>
      </div>
    </nav>
  );
}
export default Footer;
