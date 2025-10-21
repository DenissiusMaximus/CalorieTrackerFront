interface SearchResultProps {
  title: string;
  count?: number;
}

const SearchResults = ({ title, count }: SearchResultProps) => {
  return (
    <div className="text-main-color text-[18px] font-semibold flex gap-1 items-center">
      {title}
      {count !== undefined && (
        <span className=" w-6 h-6 bg-brand-50 rounded-full shrink-0 flex items-center justify-center text-white text-xs">
          {count}
        </span>
      )}
    </div>
  );
};

export default SearchResults;
