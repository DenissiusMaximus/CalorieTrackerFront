interface MealInfoProps {
    icon: string;
    count: string;
}

export const MealInfo = ({icon, count} : MealInfoProps) => {
    return <>
        <div className={`flex items-center`}>
            <img src={icon} alt="" className={`w-[18px] h-[18px]`}/>
            <span className="text-xs">{count}</span>
        </div>
    </>;
}