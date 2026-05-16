export default function MessageBubble({ sender, children }) {
  const base = "p-3 rounded-lg max-w-xs";
  const styles = sender === "user" ? "bg-[#d4af37] text-gray-900 ml-auto" : "bg-gray-700 text-gray-200 mr-auto";
  return <div className={`${base} ${styles}`}>{children}</div>;
}