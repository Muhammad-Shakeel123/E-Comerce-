import React from "react";
import { Outlet, useLocation } from "react-router-dom";
import TopHeader from "../common/TopHeader";
import Header from "../common/Header";
import Footer from "../common/Footer";
import Line3 from "../common/Line3"

function MainLayout() {
  const location = useLocation();

  //  define which routes hide icons
  const noIconRoutes = ["/signup", "/login"];

  //  if current route matches, hide icons
  const hideIcons = noIconRoutes.includes(location.pathname);

  return (
    <div className="w-full h-full flex flex-col">
      <TopHeader />
      <div className="mt-[40px] flex justify-center">
        {hideIcons ? (
          <Header
            showSearch={true}
            showWishlist={true}
            showCart={true}
            showUser={false}
          />
        ) : (
          <Header showSearch showWishlist showCart showUser />
        )}
      </div>
         <Line3 className="w-full mt-[16px]" />
      <main>
        <Outlet />
      </main>
      <div className="flex justify-center mt-[140px]">
        <Footer />
      </div>
    </div>
  );
}

export default MainLayout;
