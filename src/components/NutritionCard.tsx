interface NutritionCardProps {
    icon: unknown;
    name: string;
    count: string;
}

export const NutritionCard = ({icon, name, count}: NutritionCardProps) => {
    return <>
        <div className="flex flex-col flex-1 h-38 rounded-md border border-gray-300 px-4 py-3">
            <div className="text-2xl font-semibold text-left">
                {count}
            </div>

            <div className="text-sm font-medium text-gray-600">
                {name}
            </div>

            <div className={`flex justify-center items-center mt-5 mb-4`}>
                <img src={icon} alt="Protein" className="w-8"/>
            </div>
        </div>
    </>;
}