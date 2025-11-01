import { Route } from "react-router-dom";
import { ROUTES } from "../../utils/constants/routes/route.config";
import Home from "../../pages/public/Home";
import UserProviderWrapper from "../../contexts/user/UserProviderWrapper";

function PublicRoutes() {
  return (
    <>
      <Route element={<UserProviderWrapper />}>
        <Route path={ROUTES.PUBLIC.HOME.path} element={<Home />}></Route>
      </Route>
    </>
  );
}

export default PublicRoutes;
