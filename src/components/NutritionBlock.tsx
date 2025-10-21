interface NutritionBlockProps {
    background: string;
    nutrientAmount: number;
    nutrientName: string;
}
export const NutritionBlock = ({background, nutrientAmount, nutrientName}: NutritionBlockProps) => {
    return <>
        <div className="flex rounded-md w-25 h-16">
            <div className={`${background} w-100 rounded-md px-4 py-1 shadow-[0_4px_6px_0_#afa7a7]`}>
                <div className="text-center text-white font-bold">{nutrientAmount}g</div>
                <div className="text-center text-white">{nutrientName}</div>
            </div>
        </div>
    </>;
}
export default NutritionBlock;