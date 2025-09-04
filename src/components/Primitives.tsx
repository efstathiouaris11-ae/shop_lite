export function Button({ className = "", ...props }) {
  return (
    <button
      className={`px-4 py-2 rounded-2xl shadow-sm border text-sm font-medium hover:shadow transition ${className}`}
      {...props}
    />
  );
}

export function Input(props: any) {
  return (
    <input
      {...props}
      className={`px-3 py-2 rounded-xl border text-sm outline-none focus:ring w-full ${props.className || ""}`}
    />
  );
}

export function Select(props: any) {
  return (
    <select
      {...props}
      className={`px-3 py-2 rounded-xl border text-sm w-full ${props.className || ""}`}
    />
  );
}
