export default function Input() {
  // TODO: implement input component
  return (
    <input
      type="text"
      readOnly
      placeholder="Input"
      className="texto-corpo w-full max-w-md rounded-8 border border-stroke bg-surface-input px-3 py-2 text-foreground placeholder:text-muted shadow-sm focus:border-brand focus:outline-none focus:ring-1 focus:ring-brand"
    />
  );
}
