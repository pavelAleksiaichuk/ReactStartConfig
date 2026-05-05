import type { ReactNode } from "react";
import { memo } from "react";

import Header from "@/widgets/Header";
import Footer from "@/widgets/Footer";

type LayoutProps = {
  children: ReactNode;
};

export const Layout = memo<LayoutProps>(({ children }) => {
  return (
    <>
      <Header />
      <main>{children}</main>
      <Footer />
    </>
  );
});
