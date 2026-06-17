import {
    Menubar,
    MenubarContent,
    MenubarGroup,
    MenubarItem,
    MenubarMenu,
    MenubarRadioGroup,
    MenubarRadioItem,
    MenubarSeparator,
    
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
                    <NavLink className={({ isActive }) => isActive ? "text-blue-500 font-bold" : "text-gray-500" } to="/view">
                        <MenubarTrigger>View</MenubarTrigger>
                    </NavLink>
                </MenubarMenu>
                <MenubarMenu>
                    <NavLink className={({ isActive }) => isActive ? "text-blue-500 font-bold" : "text-gray-500" } to="/profiles">
                        <MenubarTrigger>Profiles</MenubarTrigger>
                    </NavLink>
                    <MenubarContent>
                        <MenubarRadioGroup value="benoit">
                            <MenubarRadioItem value="andy">Andy</MenubarRadioItem>
                            <MenubarRadioItem value="benoit">Benoit</MenubarRadioItem>
                            <MenubarRadioItem value="Luis">Luis</MenubarRadioItem>
                        </MenubarRadioGroup>
                        <MenubarSeparator />
                        <MenubarGroup>
                            <MenubarItem inset>Edit...</MenubarItem>
                        </MenubarGroup>
                        <MenubarSeparator />
                        <MenubarGroup>
                            <MenubarItem inset>Add Profile...</MenubarItem>
                        </MenubarGroup>
                    </MenubarContent>
                </MenubarMenu>
            </Menubar>
        </div>
    );
};

export default Navbar;