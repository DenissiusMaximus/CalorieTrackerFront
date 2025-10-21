export const ModalWindow = ({children, title}) => {
    return (
        <div
            className="absolute bottom-7 left-1/2 -translate-x-1/2 bg-white px-4 py-6 rounded-xl w-full max-w-md z-100 flex flex-col items-center justify-center">
            <div className="flex bg-brand-50 h-[5px] rounded-2xl w-16 self-center mt-2"></div>

            <span className={`text-xl pt-2 font-semibold pb-4`}>
                {title}
            </span>

            {children}

        </div>
    );
}