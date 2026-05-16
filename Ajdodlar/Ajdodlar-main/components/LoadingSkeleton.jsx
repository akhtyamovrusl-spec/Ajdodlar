export default function LoadingSkeleton({ className }) {
  return <div className={`bg-gray-700 rounded ${className || "h-6 w-full"} animate-pulse`}></div>;
}