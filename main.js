/*
 * ATTENTION: The "eval" devtool has been used (maybe by default in mode: "development").
 * This devtool is neither made for production nor for readable output files.
 * It uses "eval()" calls to create a separate source file in the browser devtools.
 * If you are trying to read the output file, select a different devtool (https://webpack.js.org/configuration/devtool/)
 * or disable the default devtool with "devtool: false".
 * If you are looking for production-ready output files, see mode: "production" (https://webpack.js.org/configuration/mode/).
 */
/******/ (() => { // webpackBootstrap
/******/ 	"use strict";
/******/ 	var __webpack_modules__ = ({

/***/ "./src/contect.js"
/*!************************!*\
  !*** ./src/contect.js ***!
  \************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   loadContact: () => (/* binding */ loadContact)\n/* harmony export */ });\nfunction loadContact() {\r\n  const content = document.getElementById(\"content\");\r\n\r\n  const contactSection = document.createElement(\"div\");\r\n  contactSection.classList.add(\"contact-container\");\r\n\r\n  const heading = document.createElement(\"h2\");\r\n  heading.textContent = \"Contact Us\";\r\n\r\n  const phone = document.createElement(\"p\");\r\n  phone.textContent = \"Phone / WhatsApp: +91 98765 43210\";\r\n\r\n  const email = document.createElement(\"p\");\r\n  email.textContent = \"Email: orders@gharjesaswad.example\";\r\n\r\n  const address = document.createElement(\"p\");\r\n  address.textContent = \"Address: 12 Main Market Lane, Sector 62, Noida\";\r\n\r\n  const note = document.createElement(\"p\");\r\n  note.textContent = \"Tiffin and bulk family meal orders accepted 24 hours in advance.\";\r\n\r\n  contactSection.append(heading, phone, email, address, note);\r\n  content.appendChild(contactSection);\r\n}\n\n//# sourceURL=webpack://gharjesaswad/./src/contect.js?\n}");

/***/ },

/***/ "./src/home.js"
/*!*********************!*\
  !*** ./src/home.js ***!
  \*********************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   loadHome: () => (/* binding */ loadHome)\n/* harmony export */ });\nfunction loadHome() {\r\n  const content = document.getElementById(\"content\");\r\n\r\n  const homeSection = document.createElement(\"div\");\r\n  homeSection.classList.add(\"home-container\");\r\n\r\n  const heading = document.createElement(\"h2\");\r\n  heading.textContent = \"Welcome to Ghar Jesa Swad\";\r\n\r\n  const tagline = document.createElement(\"p\");\r\n  tagline.textContent =\r\n    \"Fresh, comforting, everyday Indian home-cooked food—made with love, simple spices, and zero shortcuts.\";\r\n\r\n  const hoursTitle = document.createElement(\"h3\");\r\n  hoursTitle.textContent = \"Kitchen Hours\";\r\n\r\n  const hours = document.createElement(\"p\");\r\n  hours.textContent = \"Monday - Sunday: 8:00 AM - 10:00 PM\";\r\n\r\n  homeSection.append(heading, tagline, hoursTitle, hours);\r\n  content.appendChild(homeSection);\r\n}\n\n//# sourceURL=webpack://gharjesaswad/./src/home.js?\n}");

/***/ },

/***/ "./src/index.js"
/*!**********************!*\
  !*** ./src/index.js ***!
  \**********************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony import */ var _home_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./home.js */ \"./src/home.js\");\n/* harmony import */ var _menu_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./menu.js */ \"./src/menu.js\");\n/* harmony import */ var _contect_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./contect.js */ \"./src/contect.js\");\n\r\n\r\n\r\n\r\nconst content = document.getElementById(\"content\");\r\nconst homeBtn = document.getElementById(\"home-btn\");\r\nconst menuBtn = document.getElementById(\"menu-btn\");\r\nconst contactBtn = document.getElementById(\"contact-btn\");\r\n\r\nfunction clearContent() {\r\n  content.innerHTML = \"\";\r\n}\r\n\r\nhomeBtn.addEventListener(\"click\", () => {\r\n  clearContent();\r\n  (0,_home_js__WEBPACK_IMPORTED_MODULE_0__.loadHome)();\r\n});\r\n\r\nmenuBtn.addEventListener(\"click\", () => {\r\n  clearContent();\r\n  (0,_menu_js__WEBPACK_IMPORTED_MODULE_1__.loadMenu)();\r\n});\r\n\r\ncontactBtn.addEventListener(\"click\", () => {\r\n  clearContent();\r\n  (0,_contect_js__WEBPACK_IMPORTED_MODULE_2__.loadContact)();\r\n});\r\n\r\n// Initial page load\r\n(0,_home_js__WEBPACK_IMPORTED_MODULE_0__.loadHome)();\n\n//# sourceURL=webpack://gharjesaswad/./src/index.js?\n}");

/***/ },

/***/ "./src/menu.js"
/*!*********************!*\
  !*** ./src/menu.js ***!
  \*********************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   loadMenu: () => (/* binding */ loadMenu)\n/* harmony export */ });\nfunction loadMenu() {\r\n  const content = document.getElementById(\"content\");\r\n\r\n  const menuSection = document.createElement(\"div\");\r\n  menuSection.classList.add(\"menu-container\");\r\n\r\n  const heading = document.createElement(\"h2\");\r\n  heading.textContent = \"Our Home-Style Menu\";\r\n  menuSection.appendChild(heading);\r\n\r\n  const dishes = [\r\n    {\r\n      name: \"Dal Tadka & Jeera Rice\",\r\n      price: \"₹140\",\r\n      description: \"Yellow lentils tempered with ghee, cumin, garlic, and red chillies served with fragrant basmati rice.\"\r\n    },\r\n    {\r\n      name: \"Rajma Chawal\",\r\n      price: \"₹150\",\r\n      description: \"Slow-cooked red kidney beans in a rich tomato-onion gravy with steamed rice.\"\r\n    },\r\n    {\r\n      name: \"Aloo Paratha with Curd & Pickle\",\r\n      price: \"₹110\",\r\n      description: \"Whole wheat flatbread stuffed with spiced mashed potatoes, served with fresh dahi and mango achar.\"\r\n    },\r\n    {\r\n      name: \"Kadhi Chawal\",\r\n      price: \"₹130\",\r\n      description: \"Tangy gram-flour and yogurt curry with soft pakoras, paired with steamed rice.\"\r\n    },\r\n    {\r\n      name: \"Roti & Sabzi Thali\",\r\n      price: \"₹180\",\r\n      description: \"4 soft tawa rotis, seasonal dry sabzi (Aloo Gobhi / Bhindi), dal, rice, and fresh salad.\"\r\n    },\r\n    {\r\n      name: \"Khichdi with Ghee\",\r\n      price: \"₹120\",\r\n      description: \"Comforting moong dal and rice khichdi topped with a spoonful of desi ghee and roasted papad.\"\r\n    }\r\n  ];\r\n\r\n  dishes.forEach((dish) => {\r\n    const card = document.createElement(\"div\");\r\n    card.classList.add(\"dish-card\");\r\n\r\n    const title = document.createElement(\"h3\");\r\n    title.textContent = `${dish.name} — ${dish.price}`;\r\n\r\n    const desc = document.createElement(\"p\");\r\n    desc.textContent = dish.description;\r\n\r\n    card.append(title, desc);\r\n    menuSection.appendChild(card);\r\n  });\r\n\r\n  content.appendChild(menuSection);\r\n}\n\n//# sourceURL=webpack://gharjesaswad/./src/menu.js?\n}");

/***/ }

/******/ 	});
/************************************************************************/
/******/ 	// The module cache
/******/ 	const __webpack_module_cache__ = {};
/******/ 	
/******/ 	// The require function
/******/ 	function __webpack_require__(moduleId) {
/******/ 		// Check if module is in cache
/******/ 		const cachedModule = __webpack_module_cache__[moduleId];
/******/ 		if (cachedModule !== undefined) {
/******/ 			return cachedModule.exports;
/******/ 		}
/******/ 		// Create a new module (and put it into the cache)
/******/ 		const module = __webpack_module_cache__[moduleId] = {
/******/ 			// no module.id needed
/******/ 			// no module.loaded needed
/******/ 			exports: {}
/******/ 		};
/******/ 	
/******/ 		// Execute the module function
/******/ 		if (!(moduleId in __webpack_modules__)) {
/******/ 			delete __webpack_module_cache__[moduleId];
/******/ 			const e = new Error("Cannot find module '" + moduleId + "'");
/******/ 			e.code = 'MODULE_NOT_FOUND';
/******/ 			throw e;
/******/ 		}
/******/ 		__webpack_modules__[moduleId](module, module.exports, __webpack_require__);
/******/ 	
/******/ 		// Return the exports of the module
/******/ 		return module.exports;
/******/ 	}
/******/ 	
/************************************************************************/
/******/ 	/* webpack/runtime/define property getters */
/******/ 	// define getter/value functions for harmony exports
/******/ 	__webpack_require__.d = (exports, definition) => {
/******/ 		for(var key in definition) {
/******/ 			if(__webpack_require__.o(definition, key) && !__webpack_require__.o(exports, key)) {
/******/ 				Object.defineProperty(exports, key, { enumerable: true, get: definition[key] });
/******/ 			}
/******/ 		}
/******/ 	};
/******/ 	
/******/ 	/* webpack/runtime/hasOwnProperty shorthand */
/******/ 	__webpack_require__.o = (obj, prop) => (Object.prototype.hasOwnProperty.call(obj, prop));
/******/ 	
/******/ 	/* webpack/runtime/make namespace object */
/******/ 	// define __esModule on exports
/******/ 	__webpack_require__.r = (exports) => {
/******/ 		Object.defineProperties(exports, { [Symbol.toStringTag]: { value: 'Module' }, __esModule: { value: true } });
/******/ 	};
/******/ 	
/************************************************************************/
/******/ 	
/******/ 	// startup
/******/ 	// Load entry module and return exports
/******/ 	// This entry module can't be inlined because the eval devtool is used.
/******/ 	let __webpack_exports__ = __webpack_require__("./src/index.js");
/******/ 	
/******/ })()
;