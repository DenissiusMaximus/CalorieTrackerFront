import Fire from "../assets/fire.svg?react";
import Protein from "../assets/protein.svg?react";
import Carbs from "../assets/carbs.svg?react";
import Fats from "../assets/fats.svg?react";
import Edit from "../assets/edit.svg?react";
import {MealInfo} from "./MealInfo.tsx";
import Trash from "../assets/trash.svg?react";
import {type SwipeEventData, useSwipeable} from "react-swipeable";
import {useState} from "react";
import {AnimatePresence, motion} from "framer-motion";
import {useDelay} from "../hooks/delay.tsx";

export interface MealCardProps {
  image?: string;
  name: string;
  calories: string;
  protein?: string;
  carbs?: string;
  fats?: string;
  time: string;
  ActionButtonIcon?: React.FC<React.SVGProps<SVGSVGElement>>;
  onActionButtonClick?: () => void;
  onEditButtonClick?: () => void;
  onDeleteButtonClick?: () => void;
}

export const MealCard = ({
                           image,
                           name,
                           calories,
                           protein,
                           carbs,
                           fats,
                           time,
                           ActionButtonIcon = Trash,
                           onActionButtonClick,
                           onDeleteButtonClick,
                           onEditButtonClick,
                         }: MealCardProps) => {
  const [showAdditionalButtons, setShowAdditionalButtons] = useState<boolean>(false);

  const config = {
    delta: 10,
    preventDefaultTouchmoveEvent: true,
    trackMouse: true,
  };

  const handlers = useSwipeable({
    onSwiped: (eventData) => onSwipe(eventData),
    ...config,
  });

  if (!useDelay()) return null;

  function onSwipe(eventData: SwipeEventData) {
    if (!onDeleteButtonClick && !onEditButtonClick) return;
    if (eventData.dir === "Left") {
      setShowAdditionalButtons(true);
    } else if (eventData.dir === "Right") {
      setShowAdditionalButtons(false);
    }
  }

  return (
      <div
          className="w-full rounded-md border border-gray-300 space-x-2 h-[100px] select-none overflow-hidden relative"
      >
        <AnimatePresence>
          <motion.div
              layout
              initial={{x: 0}}
              animate={{x: showAdditionalButtons ? -50 : 0}}
              transition={{type: "spring", stiffness: 300, damping: 30}}
              {...handlers}
              className={"flex flex-row items-start justify-between w-full h-full"}>

            {image && (
                <img
                    src={image}
                    alt=""
                    className="w-[100px] h-full rounded-l-md object-cover"
                />
            )}

            <div className="flex flex-col items-start justify-between w-full gap-3 flex-1 min-w-0 ml-2 py-2">
              <span className="font-semibold truncate w-full block">{name}</span>

              <MealInfo
                  icon={<Fire className="text-[var(--color-fire)]"/>}
                  count={calories}
              />
              <div className="gap-4 flex flex-row">
                {protein && (
                    <MealInfo
                        icon={<Protein className="text-[var(--color-protein)]"/>}
                        count={protein}
                    />
                )}
                {carbs && (
                    <MealInfo
                        icon={<Carbs className="text-[var(--color-carbs)]"/>}
                        count={carbs}
                    />
                )}
                {fats && (
                    <MealInfo
                        icon={<Fats className="text-[var(--color-fats)]"/>}
                        count={fats}
                    />
                )}
              </div>
            </div>

            <div className="flex flex-col items-end justify-between min-w-0 m-2 self-stretch">
              <div className="text-sm font-medium text-gray-600">{time}</div>

              {onActionButtonClick && (
                  <button
                      className="w-[28px] h-[28px] flex items-center justify-center rounded-md border-1 border-gray-300"
                      onClick={onActionButtonClick}
                  ><ActionButtonIcon className="w-5 h-5 text-[#525252]"/>
                  </button>)}


            </div>
          </motion.div>
          <motion.div
              layout
              initial={{x: 0, opacity: 1}}
              animate={{x: 0, opacity: 1}}
              exit={{x: 200, opacity: 0}}
              transition={{ duration: 0.1, ease: "easeOut" }}
              className="absolute right-0 top-0 h-full flex flex-col">
            {showAdditionalButtons && <>
              {onEditButtonClick && (
                  <button className="bg-[#ffc53a] w-[50px] h-full flex items-center justify-center"
                          onClick={onEditButtonClick}>
                    <Edit className="w-[22px] h-[22px] text-white"/>
                  </button>)}

              {onDeleteButtonClick && (
                  <button className="bg-[#ca2e55] w-[50px] h-full flex items-center justify-center"
                          onClick={onDeleteButtonClick}>
                    <Trash className="w-[22px] h-[22px] text-white"/>
                  </button>
              )}
            </>}
          </motion.div>
        </AnimatePresence>
      </div>
  );
};
