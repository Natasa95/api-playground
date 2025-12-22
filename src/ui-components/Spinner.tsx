const Spinner: React.FC<{ active: boolean }> = ({ active }) => {
  return (
    <div
      className={[
        "h-4 w-4 rounded-full border-2 border-black/30 border-t-black",
        active ? "animate-spin" : "opacity-40",
      ].join(" ")}
    />
  );
};

export default Spinner;
