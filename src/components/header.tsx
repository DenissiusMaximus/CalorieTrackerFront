import Arrow from "../assets/arrow.svg";

interface HeaderProps {
  title: string;
  backButton?: boolean;
  onBack?: () => void;
}

const Header = ({ title, backButton, onBack }: HeaderProps) => {
  return (
    <div className="w-full h-10 relative flex items-center justify-center mb-4">
      <h1 className="font-semibold text-[22px] text-main-color">{title}</h1>
      {backButton && (
        <button
          type="button"
          onClick={onBack}
          className="pointer-hover absolute top-1/2 left-0 transform -translate-y-1/2 w-[38px] h-[38px] flex items-center justify-center rounded-md border-1 border-gray-300"
        >
          <img src={Arrow} alt="Back" className="w-[30px] h-[30px]" />
        </button>
      )}
    </div>
  );
};

export default Header;
