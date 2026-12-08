/* eslint-disable */
// Generated fallback route tree. TanStack's file-route plugin can regenerate this
// file during development and production builds.
import { Route as rootRouteImport } from "./routes/__root";
import { Route as IndexRouteImport } from "./routes/index";
import { Route as AboutRouteImport } from "./routes/about";
import { Route as CategoriesRouteImport } from "./routes/categories";
import { Route as BrandsRouteImport } from "./routes/brands";
import { Route as DistributorProgramRouteImport } from "./routes/distributor-program";
import { Route as GalleryRouteImport } from "./routes/gallery";
import { Route as ContactRouteImport } from "./routes/contact";

const IndexRoute = IndexRouteImport.update({
  id: "/",
  path: "/",
  getParentRoute: () => rootRouteImport,
} as any);
const AboutRoute = AboutRouteImport.update({
  id: "/about",
  path: "/about",
  getParentRoute: () => rootRouteImport,
} as any);
const CategoriesRoute = CategoriesRouteImport.update({
  id: "/categories",
  path: "/categories",
  getParentRoute: () => rootRouteImport,
} as any);
const BrandsRoute = BrandsRouteImport.update({
  id: "/brands",
  path: "/brands",
  getParentRoute: () => rootRouteImport,
} as any);
const DistributorProgramRoute = DistributorProgramRouteImport.update({
  id: "/distributor-program",
  path: "/distributor-program",
  getParentRoute: () => rootRouteImport,
} as any);
const GalleryRoute = GalleryRouteImport.update({
  id: "/gallery",
  path: "/gallery",
  getParentRoute: () => rootRouteImport,
} as any);
const ContactRoute = ContactRouteImport.update({
  id: "/contact",
  path: "/contact",
  getParentRoute: () => rootRouteImport,
} as any);

export const routeTree = rootRouteImport._addFileChildren({
  IndexRoute,
  AboutRoute,
  CategoriesRoute,
  BrandsRoute,
  DistributorProgramRoute,
  GalleryRoute,
  ContactRoute,
} as any);

declare module "@tanstack/react-router" {
  interface FileRoutesByPath {
    "/": { id: "/"; path: "/"; fullPath: "/"; preLoaderRoute: typeof IndexRouteImport; parentRoute: typeof rootRouteImport };
    "/about": { id: "/about"; path: "/about"; fullPath: "/about"; preLoaderRoute: typeof AboutRouteImport; parentRoute: typeof rootRouteImport };
    "/categories": { id: "/categories"; path: "/categories"; fullPath: "/categories"; preLoaderRoute: typeof CategoriesRouteImport; parentRoute: typeof rootRouteImport };
    "/brands": { id: "/brands"; path: "/brands"; fullPath: "/brands"; preLoaderRoute: typeof BrandsRouteImport; parentRoute: typeof rootRouteImport };
    "/distributor-program": { id: "/distributor-program"; path: "/distributor-program"; fullPath: "/distributor-program"; preLoaderRoute: typeof DistributorProgramRouteImport; parentRoute: typeof rootRouteImport };
    "/gallery": { id: "/gallery"; path: "/gallery"; fullPath: "/gallery"; preLoaderRoute: typeof GalleryRouteImport; parentRoute: typeof rootRouteImport };
    "/contact": { id: "/contact"; path: "/contact"; fullPath: "/contact"; preLoaderRoute: typeof ContactRouteImport; parentRoute: typeof rootRouteImport };
  }
}
