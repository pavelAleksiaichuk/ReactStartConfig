import type { ComponentType } from "react";

import Layout from "@/app/layouts/Layout";
import Home from "@/pages/Home";
import About from "@/pages/About";

const NotFound = () => <h1>404 Not Found</h1>;

const normalizePath = (path: string) => {
  if (path === "/") return "/index.html";
  return path;
};

const routes: Record<string, ComponentType> = {
  "/index.html": Home,
  "/about.html": About,
};

function App() {
  const path = normalizePath(window.location.pathname);

  const Page = routes[path] || NotFound;

  return (
    <Layout>
      <Page />
    </Layout>
  );
}

export default App;
