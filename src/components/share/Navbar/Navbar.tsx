import { ModeToggle } from "@/components/mode-toggle";
import {
    Menubar,
    MenubarMenu,
    MenubarTrigger,
} from "@/components/ui/menubar"
import { NavLink } from "react-router";

const Navbar = () => {
    return (
        <div>
            <Menubar className="w-72 bg-secondary px-4 mx-auto mt-4">
                <MenubarMenu>
                    <NavLink className={({ isActive }) => isActive ? "text-blue-500 font-bold" : "text-gray-500" } to="/">
                        <MenubarTrigger>Home</MenubarTrigger>
                    </NavLink>
                </MenubarMenu>
                <MenubarMenu>
                    <NavLink className={({ isActive }) => isActive ? "text-blue-500 font-bold" : "text-gray-500" } to="/counter">
                        <MenubarTrigger>Counter</MenubarTrigger>
                    </NavLink>
                </MenubarMenu>
                <MenubarMenu>
                    <NavLink className={({ isActive }) => isActive ? "text-blue-500 font-bold" : "text-gray-500" } to="/todo">
                        <MenubarTrigger>Todo</MenubarTrigger>
                    </NavLink>
                </MenubarMenu>
                <MenubarMenu>
                    <MenubarTrigger><ModeToggle /></MenubarTrigger>     
                </MenubarMenu>
            </Menubar>
        </div>
    );
};

export default Navbar;