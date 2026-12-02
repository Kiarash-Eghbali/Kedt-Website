"use client";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import useThemeChange from "@/hooks/useThemeChange";
import { faMoon, faSun, faBars } from "@fortawesome/free-solid-svg-icons";

import { useMenuContext } from "@/contexts/MenuContext";

function ThemeButton() {
	const { isDark, toggleTheme } = useThemeChange();
	const { isOpen, setIsOpen } = useMenuContext();
	return (
		<>
			<div className="flex items-center relative z-10 justify-center  gap-3">
				<button
					onClick={toggleTheme}
					className={`theme-toggle w-9 h-9 rounded-md flex items-center justify-center border ${isDark ? "border-[#252525] hover:bg-[#252525]" : "border-gray-600 hover:bg-gray-200"} cursor-pointer transition-all duration-150`}
					aria-label={isDark ? "فعال‌کردن تم روشن" : "فعال‌کردن تم تاریک"}
				>
					<FontAwesomeIcon
						icon={isDark ? faSun : faMoon}
						className={isDark ? "text-white text-sm" : "text-gray-600 text-sm"}
					/>
				</button>
				<button
					aria-label="بازکردن منوی موبایل"
					aria-controls="mobile-menu"
					aria-expanded={isOpen}
					onClick={() => setIsOpen(true)}
					className={`menu-toggle w-9 h-9 relative z-50 rounded-md flex items-center md:hidden justify-center border ${isDark ? "border-[#252525] hover:bg-[#252525]" : "border-gray-600 hover:bg-gray-200"} cursor-pointer transition-all duration-150`}
				>
					<FontAwesomeIcon
						icon={faBars}
						className={isDark ? "text-white text-sm" : "text-gray-600 text-sm"}
					/>
				</button>
			</div>
		</>
	);
}

export default ThemeButton;
