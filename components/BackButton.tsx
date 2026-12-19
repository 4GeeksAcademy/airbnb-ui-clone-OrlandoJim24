import Link from "next/link";

const BackButton = () => {
  return (
    <Link
      href="/catalog"
      className="inline-flex items-center gap-2 py-4 text-sm font-medium text-gray-900 hover:underline"
    >
      <span aria-hidden="true">←</span>
      Back to catalog
    </Link>
  );
};

export default BackButton;
