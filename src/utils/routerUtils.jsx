import NotFoundView from "../component/notfound/NotFoundView";

// TODO 실제 있는 경로만 import하도록 리펙터링
const modules = import.meta.glob("../component/**/*Main.jsx", { eager: true });

const componentMap = {};

Object.keys(modules).forEach((path) => {
  const fileName = path.split("/").pop().replace(".jsx", "");
  componentMap[fileName] = modules[path][fileName];
});

export const componentConvert = (value) => {
  const componentName =
    value
      .split(" ")
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join("") + "Main";
  const Component = componentMap[componentName];
  return Component ? <Component /> : <NotFoundView />;
};

export const generatePath = (value) => {
  return value;
};

export const generateRoute = (menuList) => {
  const rootItem = menuList.find(
    (item) => item.envParentId === null || item.envParentId === "",
  );
  if (!rootItem) {
    return [];
  }
  const buildRoutes = (parentId) => {
    return menuList
      .filter((item) => item.envParentId === parentId)
      .map((menu) => {
        const childRoutes = buildRoutes(menu.envId);

        const path = generatePath(menu.envLogicName);

        const routeObject = {
          path: path,
          element: componentConvert(menu.envLogicName),
        };

        if (childRoutes.length > 0) {
          routeObject.children = childRoutes;
        }

        return routeObject;
      });
  };
  return buildRoutes(rootItem.envId);
};
