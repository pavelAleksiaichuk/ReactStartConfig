import { useMediaQuery } from "./useMediaQuery";
import { BREAKPOINTS } from "@/shared/config/breakpoints";

export const useIsMobile = () => {
  return useMediaQuery(BREAKPOINTS.mobile);
};

export const useIsTablet = () => {
  return useMediaQuery(BREAKPOINTS.tablet);
};

export const useIsDesktopS = () => {
  return useMediaQuery(BREAKPOINTS.desktopS);
};

export const useIsDesktopM = () => {
  return useMediaQuery(BREAKPOINTS.desktopM);
};

export const useIsDesktopL = () => {
  return useMediaQuery(BREAKPOINTS.desktopL);
};
