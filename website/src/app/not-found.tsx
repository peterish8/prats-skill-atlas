import Link from "next/link";
import { FolderOpen, ArrowRight } from "lucide-react";
export default function NotFound() {
  return (
    <div className="not-found">
      <FolderOpen size={42} />
      <span className="eyebrow">A LITTLE OFF THE MAP</span>
      <h1>We couldn’t find that page.</h1>
      <p>The collection is still here. Let’s find what you need.</p>
      <Link href="/library" className="primary-button">
        Explore the library <ArrowRight size={16} />
      </Link>
    </div>
  );
}
