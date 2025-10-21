import {ModalWindow} from "./ModalWindow.tsx";
import Input from "./input.tsx";
import Button from "./Button.tsx";

export const AddMealEntryModalWindow = () => {
    return <>
        <ModalWindow title={"Add Food"}>
            <div className="gap-3 w-full flex flex-col">
                <Input
                    placeholder="Search for recipes"
                    name="search"
                    className="w-full"
                />
                <Button>Add a custom recipe</Button>
            </div>
        </ModalWindow>
    </>
}