import React from 'react'
import Kenat from 'kenat';
import { getHolidaysForYear, MonthGrid } from 'kenat';



export default function Home() {
    // console.log(today.format('YYYY-MM-DD'));
    const holidaysIn2017 = getHolidaysForYear(2017);
    const monthGrid = new MonthGrid({ year: 2018, month: 2, startWeekOnSunday: true });

    const grids = monthGrid.generate();
    console.log(grids);


    return (
        <div>

            <div className="flex justify-between w-96" >
                {grids.headers.map(header => {
                    return <div key={header}> {header} </div>
                })}
            </div>
            <div className="grid grid-cols-7 h-96 w-96 mt-6 gap-1 ">
                {grids.days.map(day => {
                    if (day)
                        return <div className={`${day.ethiopian} bg-slate-100 rounded-lg flex justify-center items-center hover:bg-slate-200 transition-all hover:-translate-y-1`}> {day.ethiopian.day} </div>
                    return <div className={` bg-slate-100 rounded-lg flex justify-center items-center hover:bg-slate-200 transition-all hover:-translate-y-1`}></div>
                })}
            </div>
        </div>
    )
}
