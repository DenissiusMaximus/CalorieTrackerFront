import Fire from "../assets/fire.svg?react";
import Protein from "../assets/protein.svg?react";
import Carbs from "../assets/carbs.svg?react";
import Fats from "../assets/fats.svg?react";
import {MealInfo} from "./MealInfo.tsx";
import Trash from "../assets/trash.svg?react";

export interface MealCardProps {
    image?: string;
    name: string;
    calories: string;
    protein?: string;
    carbs?: string;
    fats?: string;
    time: string;
    ActionButonIcon?: React.FC<React.SVGProps<SVGSVGElement>>;
}

export const MealCard = ({
                             image,
                             name,
                             calories,
                             protein,
                             carbs,
                             fats,
                             time,
                             ActionButonIcon = Trash
                         }: MealCardProps) => {
    return <>
        <div
            className="flex flex-row items-start justify-between w-full rounded-md border border-gray-300 space-x-2 h-[100px]">

            {image && (
                <img src={image} alt="" className="w-[100px] h-[100px] rounded-l-md object-cover"/>
            )}

            <div className="flex flex-col items-start justify-between w-full gap-3 flex-1 min-w-0 ml-2 py-2">
                            <span className="font-semibold truncate w-full block">
                              {name}
                            </span>

                <MealInfo icon={<Fire className="text-[var(--color-fire)]"/>} count={calories}/>
                <div className="gap-4 flex flex-row">
                    {protein && <MealInfo icon={<Protein className="text-[var(--color-protein)]"/>} count={protein}/>}
                    {carbs && <MealInfo icon={<Carbs className="text-[var(--color-carbs)]"/>} count={carbs}/>}
                    {fats && <MealInfo icon={<Fats className="text-[var(--color-fats)]"/>} count={fats}/>}

                </div>
            </div>

            <div className="flex flex-col items-end justify-between min-w-0 m-2 self-stretch">
                <div className="text-sm font-medium text-gray-600">
                    {time}
                </div>

                <button
                    className="w-[28px] h-[28px] flex items-center justify-center rounded-md border-1 border-gray-300"
                >
                    <ActionButonIcon className="w-[30px] h-[30px] text-[#525252]"/>
                </button>
            </div>
        </div>
    </>;
}