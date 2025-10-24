import {type Dayjs} from "dayjs";
import {DateCalendar, LocalizationProvider} from "@mui/x-date-pickers";
import {AdapterDayjs} from "@mui/x-date-pickers/AdapterDayjs";
import useModal from "../hooks/modal.tsx";
import dayjs from "dayjs";
import useDate from "../hooks/date.tsx";
import {useState} from "react";


export const CalendarModalWindow = () => {
    const [selectedDate, setSelectedDate] = useState<Dayjs | null>(null);

    const {setCurrentDate} = useDate();

    const {closeModal} = useModal();

    return (
        <div
            className="absolute bottom-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white px-4 py-6 rounded-xl w-[80%] max-w-md z-100 flex flex-col items-center justify-center">
            <div>{selectedDate?.format("DD MMMM, YYYY") || "Select a date"}</div>

            <LocalizationProvider dateAdapter={AdapterDayjs}>
                <DateCalendar
                    value={selectedDate}
                    onChange={(newDate) => {
                        setSelectedDate(newDate as Dayjs);
                    }}
                    sx={{
                        "& .MuiPickersDay-root": {
                            color: "#343434",

                            fontSize: "14px",
                            fontWeight: 400,
                        },
                        "& .MuiPickersDay-root.Mui-selected": {
                            backgroundColor: "#7fb800",
                            color: "#fff",
                        },
                        "& .MuiPickersDay-root.Mui-selected:hover": {
                            backgroundColor: "#7fb800",
                            color: "#fff",
                        },
                        "& .MuiPickersDay-root:hover": {
                            backgroundColor: "rgba(127,184,0,0.2)",
                            color: "#000",
                        },
                        "& .MuiPickersDay-today": {
                            borderColor: "#7fb800",
                            color: "#7fb800",
                        },
                        "& .MuiPickersDay-root.Mui-disabled": {
                            color: "#ccc",
                        },
                        "& .MuiPickersYear-root": {
                            color: "#020000",
                            fontSize: "16px",
                        },
                        "& .MuiPickersYear-root.Mui-selected": {
                            backgroundColor: "#7fb800",
                            color: "#fff",
                        },
                        "& .MuiPickersYear-root:hover": {
                            backgroundColor: "rgba(127,184,0,0.2)",
                            color: "#000",
                        },
                        "& .MuiPickersDay-root.Mui-selected:hover, & .MuiPickersDay-root.Mui-selected:focus": {
                            backgroundColor: "#7fb800",
                            color: "#fff",
                        },
                        "& .MuiPickersDay-root, & .MuiPickersDay-root.Mui-selected, & .MuiPickersDay-root.Mui-selected:hover, & .MuiPickersDay-root.Mui-selected:focus, & .MuiPickersDay-today": {
                            fontWeight: 400,
                        },
                    }}
                />
            </LocalizationProvider>
            <div className={"flex flex-row justify-end w-full mt-4 space-x-4 mr-8"}>
                <button
                    className="text-brand-50"
                    onClick={() => {
                        closeModal()
                    }}>
                    Cancel
                </button>
                <button className="text-brand-50"
                        onClick={() => {
                            setCurrentDate(selectedDate as Dayjs || dayjs())
                            closeModal()
                        }}>Ok
                </button>
            </div>
        </div>
    );
};
