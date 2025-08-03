import type { Theme } from "./types";

export const getThemeClasses = (theme: Theme) => {
  switch (theme) {
    case "light":
      return {
        bodyContainer:
          "relative min-h-screen bg-white font-sans transition-all duration-500 ease-in-out",
        header:
          " fixed top-0 left-0 right-0 bg-gray-100 shadow-md z-[999] h-[66px]",
        headerContent:
          " px-4 py-3 flex items-center justify-between max-w-7xl mx-auto",
        navbar: " flex items-center gap-4",
        dropdown: "relative",
        dropdownBtn:
          " px-4 py-2 flex items-center gap-2 bg-blue-200 hover:bg-blue-400 transition-all duration-300 rounded-lg font-semibold border border-blue-300",
        dropdownMenu:
          " absolute right-0 mt-2 w-48 bg-blue-50 rounded-lg shadow-lg border border-blue-300",
        dropdownItem:
          " px-4 py-2 block w-full rounded-lg text-left hover:bg-blue-400 transition-all duration-500",
        sidebarMenuButton:
          " w-10 h-10 p-2 bg-gray-100 hover:bg-blue-200 flex justify-center items-center rounded-full transition-all duration-500",
        sidebarMenu:
          "flex flex-col absolute w-[300px] top-[66px] bg-gray-100 shadow p-4 h-screen transition-all duration-500",
        sidebarLinks:
          " p-3 font-semibold hover:bg-blue-400 rounded-md transition-all duration-300 flex gap-4 items-center ",
        logo: " text-xl font-bold text-gray-950",
        title: "text-3xl lg:text-4xl font-bold text-gray-950 mb-4",
        main: "py-20 bg-white",
        paraText: "text-gray-900 leading-relaxed mb-6 ",
        primaryButton:
          " px-6 py-3 bg-blue-600 text-white rounded-2xl hover:bg-bluee-500 transition-all duration-300 cursor-pointer font-bold ",
        content1: "px-4 md:px-6 lg:px-8 bg-white py-8 lg:py-10 shadow-sm",
        content2: "px-4 md:px-6 lg:px-8 bg-gray-100 py-8 lg:py-10 shadow-sm",
        sectionTitle:
          "text-3xl lg:text-4xl font-bold text-gray-950 mb-4 text-center",
        list: " space-y-4",
        listItem: " flex items-center gap-4 p-4 bg-white rounded-lg shadow-sm",
        grid: " grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6",
        card: " bg-white rounded-lg shadow-md p-6 hover:shadow-lg hover:bg-blue-200   transition-all duration-500",
        cardTitle: " text-xl lg:text-2xl font-bold text-gray-950 mb-4",
        productCard:
          "bg-white rounded-lg shadow-sm overflow-hidden hover:shadow-md transition-all duration-500",
        productImage: " w-full h-48 object-cover",
        productCardTitle: " font-semibold text-gray-900 mb-2",
      };

    case "dark":
      return {
        bodyContainer:
          "relative min-h-screen bg-gray-900 font-serif transition-all duration-500 ease-in-out",
        header:
          " fixed top-0 left-0 right-0 bg-gray-800 shadow-sm z-[999] h-[66px]",
        headerContent:
          " px-4 py-3 flex items-center justify-between max-w-7xl mx-auto",
        navbar: " flex items-center gap-4",
        dropdown: "relative",
        dropdownBtn:
          " px-4 py-2 flex items-center gap-2 bg-gray-700 hover:bg-gray-600 transition-all duration-300 rounded-lg font-semibold border border-emerald-100 text-white",
        dropdownMenu:
          " absolute right-0 mt-2 w-48 bg-gray-800 rounded-lg shadow-lg border border-gray-500",
        dropdownItem:
          " px-4 py-2 block w-full rounded-lg text-left hover:bg-gray-600 transition-all duration-500 text-white hover:text-emerald-100",
        sidebarMenuButton:
          " w-10 h-10 p-2 bg-gray-800 hover:bg-gray-700 text-white flex justify-center items-center rounded-full transition-all duration-500",
        sidebarMenu:
          "flex flex-col absolute w-[300px] top-[66px] bg-gray-700 shadow p-4 h-screen transition-all duration-500",
        sidebarLinks:
          " p-3 font-semibold hover:bg-gray-600 rounded-md text-emerald-100 hover:text-emerald-400 transition-all duration-300 flex gap-4 items-center ",
        logo: " text-xl font-bold text-emerald-400",
        main: "py-20 bg-gray-900",
        title: "text-3xl lg:text-4xl font-bold text-white mb-4",
        paraText: "text-gray-400 leading-relaxed mb-6 ",
        primaryButton:
          " px-6 py-3 bg-emerald-500 text-white rounded-2xl hover:bg-emerald-600 shadow-md hover:shadow-sm transition-all duration-300 cursor-pointer font-bold text-lg  ",
        content1: "px-4 md:px-6 lg:px-8 bg-gray-900 py-8 lg:py-10 shadow-sm",
        content2: "px-4 md:px-6 lg:px-8 bg-gray-800 py-8 lg:py-10 shadow-sm",
        sectionTitle:
          "text-3xl lg:text-4xl font-bold text-gray-100 mb-4 text-center",
        list: " space-y-4",
        listItem:
          " flex items-center gap-4 p-4 bg-gray-900 text-white rounded-xl border border-blue-700",
        grid: " grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6",
        card: " bg-gray-900 rounded-xl p-8 border border-blue-500 shadow-lg hover:bg-gray-950 transition-all duration-500",
        cardTitle: " text-xl lg:text-2xl font-bold text-white mb-4",
        productCard:
          "bg-gray-900 rounded-xl shadow-lg overflow-hidden border border-blue-950 hover:border-blue-900 hover:shadow-xl transition-all duration-500",
        productImage: " w-full h-48 object-cover",
        productCardTitle: " font-semibold text-gray-100 mb-2 text-lg",
      };

    case "colorful":
      return {
        bodyContainer:
          "relative min-h-screen bg-gradient-to-br from-pink-100 to-purple-600 font-pacifico transition-all duration-500 ease-in-out",
        header:
          " fixed top-0 left-0 right-0 bg-gray-800 shadow-sm z-[999] h-[66px] bg-gradient-to-br from-pink-600 to-purple-600",
        headerContent:
          " px-4 py-3 flex items-center justify-between max-w-7xl mx-auto",
        navbar: " flex items-center gap-4",
        dropdown: "relative",
        dropdownBtn:
          " px-4 py-2 flex items-center gap-2 bg-white/20 backdrop-blur hover:bg-white/30 transition-all duration-300 rounded-xl font-semibold text-white shadow-sm shadow-white/40",
        dropdownMenu:
          " absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border border-white/20",
        dropdownItem:
          " px-4 py-2 block w-full rounded-lg text-left hover:bg-pink-200 text-gray-800 transition-all duration-500 first:rounded-t-2xl last:rounded-b-2xl font-semibold ",
        sidebarMenuButton:
          " w-10 h-10 p-2 bg-transparent hover:bg-pink-700 text-white flex justify-center items-center rounded-full transition-all duration-500",
        sidebarMenu:
          "flex flex-col gap-4 absolute w-[300px] top-[66px] bg-white/90 backdrop-blur h shadow p-4 h-screen transition-all duration-500",
        sidebarLinks:
          " p-3 font-semibold bg-gradient-to-br from-pink-600 to-purple-600 hover:from-pink-800 hover:shadow-md rounded-3xl text-white transition-all duration-500 flex gap-4 items-center ",
        logo: " text-xl font-bold text-white",
        main: "py-20 bg-purple-100",
        title:
          "text-3xl lg:text-4xl font-bold bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent mb-4",
        paraText: "text-gray-700 font-medium leading-relaxed mb-6 ",
        primaryButton:
          " px-6 py-3 bg-gradient-to-r from-pink-500 to-purple-600 text-white rounded-full shadow-lg hover:from-pink-400 hover:shadow-xl transition-all duration-500 cursor-pointer font-bold text-lg  ",
        content1: "px-4 md:px-6 lg:px-8 bg-purple-100 py-8 lg:py-10 shadow-sm",
        content2:
          "px-4 md:px-6 lg:px-8 bg-gradient-to-r from-pink-200 to-purple-300 py-8 lg:py-10 shadow-sm",
        sectionTitle:
          "text-3xl lg:text-4xl font-bold text-purple-950 mb-4 text-center",
        list: " space-y-4",
        listItem:
          " flex items-center gap-4 p-4 bg-white/80 backdrop-blur rounded-2xl shadow-md hover:shadow-lg transition-all duration-500 font-semibold",
        grid: " grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 p-4",
        card: " bg-white/80 backdrop-blur rounded-3xl p-8 shadow-lg hover:shadow-xl p-8 border border-blue-500 transform hover:scale-105 transition-all duration-500",
        cardTitle: " text-xl lg:text-2xl font-bold text-gray-900 mb-4",
        productCard:
          "bg-white/90 backdrop-blur rounded-3xl overflow-hidden shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-500",
        productImage: " w-full h-48 object-cover",
        productCardTitle: " font-semibold text-gray-800 mb-2 text-lg",
      };
  }
};
