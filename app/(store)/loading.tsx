import { AssayMark } from "@/components/ui/AssayMark";

export default function Loading() {
  return (
    <div
      aria-live="polite"
      aria-busy="true"
      style={{
        minHeight: "60vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        opacity: 0.5,
      }}
    >
      <AssayMark size={20} title="Loading" />
    </div>
  );
}
