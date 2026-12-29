export default function UnderConstruction({
  children,
}: {
  children?: React.ReactNode;
}) {
  return (
    <div
      role="status"
      className="fold-tr border border-amber/40 bg-amber/10 text-foreground px-5 py-4 mb-10 text-sm"
    >
      <strong className="font-semibold">Under construction.</strong>{" "}
      {children ?? "This page is being finalised and will be updated soon."}
    </div>
  );
}