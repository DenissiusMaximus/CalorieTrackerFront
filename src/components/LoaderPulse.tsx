const LoaderPulse = () => {
  return (
    <div className="w-full h-full flex items-center justify-center">
      <div className="relative flex h-10 w-10">
        <div className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-50/75"></div>
        <div className="relative inline-flex rounded-full h-10 w-10 bg-brand-50"></div>
      </div>
    </div>
  );
};
export default LoaderPulse;
