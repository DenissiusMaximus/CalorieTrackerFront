import {useState} from "react";
import type {Dayjs} from "dayjs";
import {DateCalendar, LocalizationProvider} from "@mui/x-date-pickers";
import {AdapterDayjs} from "@mui/x-date-pickers/AdapterDayjs";

export const CalendarModalWindow = () => {
    const [selectedDate, setSelectedDate] = useState<Dayjs | null>(null);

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