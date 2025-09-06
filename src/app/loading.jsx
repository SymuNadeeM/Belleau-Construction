const Loading = () => {
  return (
    <div className="flex items-center justify-center min-h-screen">
      <div className="relative">
        <div className="relative w-24 h-24">
          <div
            className="absolute w-full h-full rounded-full border-[3px] border-gray-100/50 border-r-primary border-b-primary animate-spin"
            style={{ animationDuration: "3s" }}
          />
          <div
            className="absolute w-full h-full rounded-full border-[3px] border-gray-100/10 border-t-primary animate-spin"
            style={{ animationDuration: "2s", animationDirection: "reverse" }}
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-tr from-primary/10 via-transparent to-primary/5 animate-pulse rounded-full blur-sm" />
      </div>
    </div>
  );
};

export default Loading;
