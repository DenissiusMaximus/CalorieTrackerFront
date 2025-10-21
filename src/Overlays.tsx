import type {Dispatch, SetStateAction} from "react";
import {createPortal} from "react-dom";

const mountElement = document.getElementById("overlays");

interface OverlayProps {
    isOpen: boolean;
    Overlay: React.ComponentType;
    setIsOpen: Dispatch<SetStateAction<boolean>>;
}

export const Overlays = ({isOpen, setIsOpen, Overlay}: OverlayProps) => {
    if (!mountElement) return null;

    return createPortal(
        <>{isOpen &&
            <div className="z-50 fixed inset-0 bg-black/10 backdrop-blur-[3px] flex"
                 onClick={() => {
                     setIsOpen(false)
                 }}>
                <div onClick={(e) => e.stopPropagation()}>
                    <Overlay/>
                </div>
            </div>}</>,
        mountElement
    );
}