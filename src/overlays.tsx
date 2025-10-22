import {createPortal} from "react-dom";
import {useDispatch, useSelector} from "react-redux";
import {mainActions} from "./redux/slice.ts";
import type {RootState} from "./redux/store.ts";
import {AddMealEntryModalWindow} from "./components/AddMealEntryModalWindow.tsx";
import AddProductModal from "./components/AddProductModal.tsx";
import {LocalizationProvider} from '@mui/x-date-pickers/LocalizationProvider';
import {AdapterDayjs} from '@mui/x-date-pickers/AdapterDayjs';
import {DateCalendar} from '@mui/x-date-pickers/DateCalendar';
import {useState} from "react";
import type {Dayjs} from "dayjs";

const mountElement = document.getElementById("overlays");

export const Overlays = () => {
    const dispatch = useDispatch();
    const modalId = useSelector((state: RootState) => state.modalId);

    if (!mountElement) return null;

    return createPortal(
        <>
            {modalId && (
                <div
                    className="z-50 fixed inset-0 bg-black/10 backdrop-blur-[3px] flex"
                    onClick={() => {
                        dispatch(mainActions.closeModal());
                    }}
                >
                    <div onClick={(e) => e.stopPropagation()}>
                        <OverlayById id={modalId}/>
                    </div>
                </div>
            )}
        </>,
        mountElement
    );
};

const OverlayById = ({id}: { id: string }) => {
    switch (id) {
        case "addMealEntry":
            return (
                <>
                    <AddMealEntryModalWindow/>
                </>
            );
        case "addProduct":
            return (
                <>
                    <AddProductModal/>
                </>
            );
        case "calendar":
            return (
                <>
                    <CalendarModalWindow/>
                </>
            );
    }
};

const CalendarModalWindow = () => {
    const [selectedDate, setSelectedDate] = useState<Dayjs  | null>(null);
    
    return (
        <div
            className="absolute bottom-1/2 left-1/2 -translate-x-1/2 bg-white px-4 py-6 rounded-xl w-[80%] max-w-md z-100 flex flex-col items-center justify-center">
            <div>
                {selectedDate?.format('DD MMMM, YYYY') || 'Select a date'}
            </div>
            
            <LocalizationProvider dateAdapter={AdapterDayjs}>
                <DateCalendar
                    value={selectedDate}
                    onChange={(newDate) => {
                        setSelectedDate(newDate);
                    }}
                    sx={{
                        '& .MuiPickersDay-root': {
                            color: '#020000',
                            fontSize: "16px"
                        },
                        '& .MuiPickersDay-root.Mui-selected': {
                            backgroundColor: '#7fb800',
                            color: '#fff',
                        },
                        '& .MuiPickersDay-root:hover': {
                            backgroundColor: 'rgba(127,184,0,0.2)',
                            color: '#000',
                        },
                        '& .MuiPickersDay-today': {     
                            borderColor: '#7fb800',
                            color: '#7fb800',
                        },
                        '& .MuiPickersDay-root.Mui-disabled': {
                            color: '#ccc',
                        },
                        '& .MuiPickersYear-root': {
                            color: '#020000',
                            fontSize: '16px',
                        },
                        '& .MuiPickersYear-root.Mui-selected': {
                            backgroundColor: '#7fb800',
                            color: '#fff',
                        },
                        '& .MuiPickersYear-root:hover': {
                            backgroundColor: 'rgba(127,184,0,0.2)',
                            color: '#000',
                        },
                    }}
                />
            </LocalizationProvider>

            <div className={"flex flex-row justify-end w-full mt-4 space-x-4 mr-8"}>
                <button className="text-brand-50">
                    Cancel
                </button>
                <button className="text-brand-50">
                    Ok
                </button>

            </div>
        </div>
    );
}
