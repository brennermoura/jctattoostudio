// import { useState } from 'react';
// import { Button } from '@/components/ui/button';
// import { Palette, Menu, X } from 'lucide-react';
// import { useTheme } from './ThemeProvider';

// export default function Header() {
//   const { theme, toggleTheme } = useTheme();
//   const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

//   const scrollToSection = (sectionId: string) => {
//     const element = document.getElementById(sectionId);
//     if (element) {
//       element.scrollIntoView({ behavior: 'smooth' });
//       setIsMobileMenuOpen(false);
//     }
//   };

//   return (
//     <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b">
//       <div className="container mx-auto px-4 py-4 flex items-center justify-between">
//         {/* Logo */}
//         <div className="flex items-center space-x-2">
//           <div className="w-8 h-8 bg-gradient-to-br from-red-500 to-orange-500 rounded-full flex items-center justify-center">
//             <span className="text-white font-bold text-sm">TS</span>
//           </div>
//           <span className="text-xl font-bold">Tattoo Studio</span>
//         </div>

//         {/* Desktop Navigation */}
//         <nav className="hidden md:flex items-center space-x-6">
//           <button
//             onClick={() => scrollToSection('portfolio')}
//             className="text-foreground/80 hover:text-foreground transition-colors"
//           >
//             Portfolio
//           </button>
//           <button
//             onClick={() => scrollToSection('about')}
//             className="text-foreground/80 hover:text-foreground transition-colors"
//           >
//             About Us
//           </button>
//           <button
//             onClick={() => scrollToSection('contact')}
//             className="text-foreground/80 hover:text-foreground transition-colors"
//           >
//             Contact
//           </button>
//         </nav>

//         {/* Theme Toggle & CTA Button */}
//         <div className="flex items-center space-x-4">
//           <Button
//             variant="ghost"
//             size="icon"
//             onClick={toggleTheme}
//             className="w-9 h-9"
//             title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
//           >
//             <Palette className="h-4 w-4" />
//           </Button>

//           <Button
//             onClick={() => scrollToSection('contact')}
//             className="hidden sm:inline-flex bg-gradient-to-r from-red-500 to-orange-500 hover:from-red-600 hover:to-orange-600"
//           >
//             Book Appointment
//           </Button>

//           {/* Mobile Menu Button */}
//           <Button
//             variant="ghost"
//             size="icon"
//             className="md:hidden"
//             onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
//           >
//             {isMobileMenuOpen ? (
//               <X className="h-4 w-4" />
//             ) : (
//               <Menu className="h-4 w-4" />
//             )}
//           </Button>
//         </div>
//       </div>

//       {/* Mobile Menu */}
//       {isMobileMenuOpen && (
//         <div className="md:hidden bg-background border-t">
//           <nav className="container mx-auto px-4 py-4 space-y-4">
//             <button
//               onClick={() => scrollToSection('portfolio')}
//               className="block w-full text-left text-foreground/80 hover:text-foreground transition-colors py-2"
//             >
//               Portfolio
//             </button>
//             <button
//               onClick={() => scrollToSection('about')}
//               className="block w-full text-left text-foreground/80 hover:text-foreground transition-colors py-2"
//             >
//               About Us
//             </button>
//             <button
//               onClick={() => scrollToSection('contact')}
//               className="block w-full text-left text-foreground/80 hover:text-foreground transition-colors py-2"
//             >
//               Contact
//             </button>
//             <Button
//               onClick={() => scrollToSection('contact')}
//               className="w-full bg-gradient-to-r from-red-500 to-orange-500 hover:from-red-600 hover:to-orange-600"
//             >
//               Book Appointment
//             </Button>
//           </nav>
//         </div>
//       )}
//     </header>
//   );
// }

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Sun, Moon, Menu, X } from "lucide-react"; // Importa os ícones Sun e Moon
import { useTheme } from "./ThemeProvider";

export default function Header() {
  const { theme, toggleTheme } = useTheme();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      setIsMobileMenuOpen(false);
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center space-x-2">
          <div className="w-8 h-8 bg-gradient-to-br from-red-500 to-orange-500 rounded-full flex items-center justify-center">
            <span className="text-white font-bold text-sm">JC</span>
          </div>
          <span className="text-xl font-bold">Tattoo Studio</span>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center space-x-6">
          <button
            onClick={() => scrollToSection("portfolio")}
            className="text-foreground/80 hover:text-foreground transition-colors"
          >
            Portfólio
          </button>
          <button
            onClick={() => scrollToSection("about")}
            className="text-foreground/80 hover:text-foreground transition-colors"
          >
            Sobre
          </button>
          <button
            onClick={() => scrollToSection("contact")}
            className="text-foreground/80 hover:text-foreground transition-colors"
          >
            Contatos
          </button>
        </nav>

        {/* Theme Toggle & CTA Button */}
        <div className="flex items-center space-x-4">
          <Button
            variant="ghost"
            size="icon"
            onClick={toggleTheme}
            className="w-9 h-9"
            title={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
          >
            {theme === "dark" ? (
              <Sun className="h-4 w-4" /> // Ícone de Sol para Light Mode
            ) : (
              <Moon className="h-4 w-4" /> // Ícone de Lua para Dark Mode
            )}
          </Button>

          <Button
            onClick={() => scrollToSection("contact")}
            className="hidden sm:inline-flex bg-gradient-to-r from-red-500 to-orange-500 hover:from-red-600 hover:to-orange-600"
          >
            Agendar horário
          </Button>

          {/* Mobile Menu Button */}
          <Button
            variant="ghost"
            size="icon"
            className="md:hidden"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? (
              <X className="h-4 w-4" />
            ) : (
              <Menu className="h-4 w-4" />
            )}
          </Button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-background border-t">
          <nav className="container mx-auto px-4 py-4 space-y-4">
            <button
              onClick={() => scrollToSection("portfolio")}
              className="block w-full text-left text-foreground/80 hover:text-foreground transition-colors py-2"
            >
              Portfólio
            </button>
            <button
              onClick={() => scrollToSection("about")}
              className="block w-full text-left text-foreground/80 hover:text-foreground transition-colors py-2"
            >
              Sobre
            </button>
            <button
              onClick={() => scrollToSection("contact")}
              className="block w-full text-left text-foreground/80 hover:text-foreground transition-colors py-2"
            >
              Contatos
            </button>
            <Button
              onClick={() => scrollToSection("contact")}
              className="w-full bg-gradient-to-r from-red-500 to-orange-500 hover:from-red-600 hover:to-orange-600"
            >
              Agendar horário
            </Button>
          </nav>
        </div>
      )}
    </header>
  );
}
