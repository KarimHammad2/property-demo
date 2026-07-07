import { createContext, useContext } from "react";

type MobileNavContextValue = {
  openMobileNav: () => void;
};

const MobileNavContext = createContext<MobileNavContextValue>({
  openMobileNav: () => {},
});

export function MobileNavProvider({
  openMobileNav,
  children,
}: {
  openMobileNav: () => void;
  children: React.ReactNode;
}) {
  return (
    <MobileNavContext.Provider value={{ openMobileNav }}>
      {children}
    </MobileNavContext.Provider>
  );
}

export function useMobileNav() {
  return useContext(MobileNavContext);
}
