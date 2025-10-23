import {AnimatePresence, motion} from "framer-motion";
import {useDispatch} from "react-redux";
import {modalActions} from "../redux/slice.ts";

interface ModalWindowProps {
    children: React.ReactNode;
    title: string;
}

export const ModalWindow = ({children, title}: ModalWindowProps) => {
    const dispatch = useDispatch();

    return (
        <AnimatePresence>
            <motion.div
                drag="y"
                dragConstraints={{ top: 0, bottom: 0 }}
                onDragEnd={() => dispatch(modalActions.closeModal())}

                className="absolute bottom-7 left-1/2 -translate-x-1/2 bg-white px-4 py-6 rounded-xl w-[90%] max-w-md z-100 flex flex-col items-center justify-center">
                <div className="flex bg-brand-50 h-[5px] rounded-2xl w-16 self-center"></div>

                <span className={`text-xl pt-2 font-semibold pb-4`}>{title}</span>

                {children}
            </motion.div>
        </AnimatePresence>
    );
};
