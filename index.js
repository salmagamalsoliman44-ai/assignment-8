
// window.addEventListener('DOMContentLoaded', function () {
//   var navLinks = document.querySelectorAll('.nav-links a');
//   var sections = document.querySelectorAll('section[id]');
//   var defaultFontKey = 'tajawal';
//   var defaultThemeColor = '#3d3386';
//   var activeFontKey = defaultFontKey;
//   var activeThemeColor = defaultThemeColor;
//   var isManualScrollLock = false;
//   var manualScrollTimer = null;

//   var rootElement = document.documentElement;
//   var bodyElement = document.body;

//   function clearAllNavStyles() {
//     var x = 0;
//     for (x = 0; x < navLinks.length; x++) {
//       navLinks[x].classList.remove('active');
//       navLinks[x].style.removeProperty('color');
//     }
//   }

//   function setActiveNav(activeId) {
//     clearAllNavStyles();
//     var i = 0;
//     for (i = 0; i < navLinks.length; i++) {
//       var hrefVal = navLinks[i].getAttribute('href');
//       if (hrefVal === '#' + activeId) {
//         navLinks[i].classList.add('active');
//         navLinks[i].style.setProperty('color', activeThemeColor, 'important');
//       }
//     }
//   }

//   var j = 0;
//   for (j = 0; j < navLinks.length; j++) {
//     navLinks[j].addEventListener('click', function () {
//       var clickedHref = this.getAttribute('href');
//       if (clickedHref && clickedHref.charAt(0) === '#') {
//         var targetId = clickedHref.slice(1);
//         isManualScrollLock = true;
//         setActiveNav(targetId);

//         if (manualScrollTimer) {
//           clearTimeout(manualScrollTimer);
//         }
//         manualScrollTimer = setTimeout(function () {
//           isManualScrollLock = false;
//         }, 700);
//       }
//     });
//   }

//   function handleScrollActive() {
//     if (isManualScrollLock || sections.length === 0) {
//       return;
//     }

//     var scrollPosition = window.scrollY + 140;
//     var currentId = sections[0].getAttribute('id');
//     var k = 0;

//     for (k = 0; k < sections.length; k++) {
//       var topPos = sections[k].offsetTop;
//       if (scrollPosition >= topPos) {
//         currentId = sections[k].getAttribute('id');
//       }
//     }

//     if (window.innerHeight + window.scrollY >= document.body.scrollHeight - 40) {
//       currentId = sections[sections.length - 1].getAttribute('id');
//     }

//     setActiveNav(currentId);
//   }

//   window.addEventListener('scroll', handleScrollActive);
//   handleScrollActive();

//   var themeToggleBtn = document.getElementById('theme-toggle-button');

//   function applyThemeMode(isDark) {
//     if (isDark) {
//       rootElement.classList.add('dark');
//       if (bodyElement) {
//         bodyElement.classList.add('dark');
//       }
//       if (themeToggleBtn) {
//         themeToggleBtn.setAttribute('aria-pressed', 'true');
//       }
//       try {
//         localStorage.setItem('themeMode', 'dark');
//       } catch (e) {}
//     } else {
//       rootElement.classList.remove('dark');
//       if (bodyElement) {
//         bodyElement.classList.remove('dark');
//       }
//       if (themeToggleBtn) {
//         themeToggleBtn.setAttribute('aria-pressed', 'false');
//       }
//       try {
//         localStorage.setItem('themeMode', 'light');
//       } catch (e) {}
//     }
//   }

//   var savedMode = null;
//   try {
//     savedMode = localStorage.getItem('themeMode');
//   } catch (e) {}

//   if (savedMode === 'light') {
//     applyThemeMode(false);
//   } else if (savedMode === 'dark') {
//     applyThemeMode(true);
//   } else {
//     var startsDark = rootElement.classList.contains('dark') || (bodyElement && bodyElement.classList.contains('dark'));
//     applyThemeMode(startsDark);
//   }

//   if (themeToggleBtn) {
//     themeToggleBtn.addEventListener('click', function () {
//       var currentlyDark = rootElement.classList.contains('dark');
//       applyThemeMode(!currentlyDark);
//     });
//   }

//   var fontMap = {
//     alexandria: { label: 'Alexandria', sub: 'Alexandria', stack: "'Alexandria', sans-serif" },
//     tajawal: { label: 'Tajawal', sub: 'الخط الافتراضي', stack: "'Tajawal', sans-serif" },
//     cairo: { label: 'Cairo', sub: 'Cairo', stack: "'Cairo', sans-serif" }
//   };

//   var themePalette = ['#2dd4bf', '#10b981', '#3d3386', '#f472b6', '#fb7185', '#38bdf8', '#fb923c'];

//   var customizerFab = document.getElementById('customizer-fab');
//   var customizerPanel = document.getElementById('customizer-panel');

//   if (!customizerFab) {
//     customizerFab = document.createElement('button');
//     customizerFab.id = 'customizer-fab';
//     customizerFab.type = 'button';
//     customizerFab.setAttribute('aria-label', 'تخصيص المظهر');
//     customizerFab.innerHTML = '<i class="fa-solid fa-gear fa-spin" style="--fa-animation-duration: 9s;"></i>';
//     if (bodyElement) {
//       bodyElement.appendChild(customizerFab);
//     }
//   } else {
//     customizerFab.innerHTML = '<i class="fa-solid fa-gear fa-spin" style="--fa-animation-duration: 9s;"></i>';
//   }

//   if (!customizerPanel) {
//     customizerPanel = document.createElement('aside');
//     customizerPanel.id = 'customizer-panel';
//     customizerPanel.setAttribute('aria-label', 'تخصيص المظهر');
//     customizerPanel.innerHTML =
//       '<div class="customizer-header">' +
//         '<span class="customizer-header-title">' +
//           '<span id="customizer-header-icon" class="customizer-header-icon"><i class="fa-solid fa-sliders"></i></span>' +
//           '<span>تخصيص المظهر</span>' +
//         '</span>' +
//         '<button id="close-customizer-btn" class="customizer-close" type="button" aria-label="إغلاق">&times;</button>' +
//       '</div>' +
//       '<div class="customizer-section-title">نوع الخط</div>' +
//       '<div id="font-options-container" class="font-cards-list"></div>' +
//       '<div class="customizer-section-title">لون الثيم</div>' +
//       '<div id="theme-swatches-container" class="theme-colors-grid"></div>' +
//       '<button id="reset-customizer-btn" class="customizer-reset-btn" type="button">إعادة الضبط</button>';
//     if (bodyElement) {
//       bodyElement.appendChild(customizerPanel);
//     }
//   }

//   var customizerHeaderIcon = document.getElementById('customizer-header-icon');
//   var closeCustomizerBtn = document.getElementById('close-customizer-btn');
//   var fontCardsContainer = document.getElementById('font-options-container');
//   var colorSwatchesContainer = document.getElementById('theme-swatches-container');
//   var resetCustomizerBtn = document.getElementById('reset-customizer-btn');

//   var dynamicThemeStyleEl = document.getElementById('dynamic-theme-style');
//   if (!dynamicThemeStyleEl) {
//     dynamicThemeStyleEl = document.createElement('style');
//     dynamicThemeStyleEl.id = 'dynamic-theme-style';
//     document.head.appendChild(dynamicThemeStyleEl);
//   }

//   var backToTopBtn = document.getElementById('back-to-top-btn');
//   if (!backToTopBtn) {
//     backToTopBtn = document.createElement('button');
//     backToTopBtn.id = 'back-to-top-btn';
//     backToTopBtn.type = 'button';
//     backToTopBtn.setAttribute('aria-label', 'العودة إلى الرئيسية');
//     backToTopBtn.innerHTML = backToTopBtn.innerHTML =
//   '<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" style="transform: rotate(0deg); display: block;">' +
//     '<path d="M12 2.2c2.8 2.6 4.5 6.3 4.5 10.6 0 1.4-.2 2.7-.6 3.9l2 1.8c.4.3.5.9.2 1.3-.3.4-.8.5-1.2.3l-2.4-1.2c-.8.7-1.6 1.2-2.3 1.5l-.6 2.1c-.1.5-.6.8-1.2.8s-1.1-.3-1.2-.8l-.6-2.1c-.7-.3-1.5-.8-2.3-1.5l-2.4 1.2c-.4.2-1 .1-1.2-.3-.3-.4-.2-1 .2-1.3l2-1.8c-.4-1.2-.6-2.5-.6-3.9 0-4.3 1.7-8 4.5-10.6zm0 5.6a1.9 1.9 0 1 0 0 3.8 1.9 1.9 0 0 0 0-3.8z"/>' +
//   '</svg>';
//     if (bodyElement) {
//       bodyElement.appendChild(backToTopBtn);
//     }
//   }

//   var backToTopStyleEl = document.getElementById('back-to-top-style');
//   if (!backToTopStyleEl) {
//     backToTopStyleEl = document.createElement('style');
//     backToTopStyleEl.id = 'back-to-top-style';
//     document.head.appendChild(backToTopStyleEl);
//   }

//   function syncBackToTopColor() {
//     var currentAccent = activeThemeColor || defaultThemeColor;
//     backToTopStyleEl.textContent =
//       '#back-to-top-btn {' +
//         'position: fixed;' +
//         'left: 24px;' +
//         'bottom: 92px;' +
//         'width: 48px;' +
//         'height: 48px;' +
//         'border-radius: 999px;' +
//         'border: none;' +
//         'background-color: ' + currentAccent + ' !important;' +
//         'color: #ffffff !important;' +
//         'display: flex;' +
//         'align-items: center;' +
//         'justify-content: center;' +
//         'font-size: 18px;' +
//         'cursor: pointer;' +
//         'z-index: 9990;' +
//         'opacity: 0;' +
//         'visibility: hidden;' +
//         'transform: translateY(14px) scale(0.92);' +
//         'transition: opacity 0.25s ease, transform 0.25s ease, visibility 0.25s ease, box-shadow 0.25s ease;' +
//         'box-shadow: 0 10px 24px rgba(0, 0, 0, 0.22);' +
//       '}' +
//       '#back-to-top-btn.is-visible {' +
//         'opacity: 1;' +
//         'visibility: visible;' +
//         'transform: translateY(0) scale(1);' +
//       '}' +
//       '#back-to-top-btn.is-visible:hover {' +
//         'transform: translateY(-4px) scale(1.12);' +
//       '}' +
//       '#back-to-top-btn:active {' +
//         'transform: translateY(-6px) scale(1.18);' +
//       '}';
//   }

//   function hexToRgb(hexColor) {
//     var clean = (hexColor || defaultThemeColor).replace('#', '');
//     if (clean.length !== 6) {
//       return { r: 61, g: 51, b: 134 };
//     }
//     return {
//       r: parseInt(clean.substring(0, 2), 16),
//       g: parseInt(clean.substring(2, 4), 16),
//       b: parseInt(clean.substring(4, 6), 16)
//     };
//   }

//   function makeSoftColor(hexColor, alpha) {
//     var rgb = hexToRgb(hexColor);
//     var a = typeof alpha === 'number' ? alpha : 0.18;
//     return 'rgba(' + rgb.r + ', ' + rgb.g + ', ' + rgb.b + ', ' + a + ')';
//   }

//   function shadeHexColor(hexColor, percent) {
//     var rgb = hexToRgb(hexColor);
//     var r = Math.min(255, Math.max(0, Math.round(rgb.r + (rgb.r * percent) / 100)));
//     var g = Math.min(255, Math.max(0, Math.round(rgb.g + (rgb.g * percent) / 100)));
//     var b = Math.min(255, Math.max(0, Math.round(rgb.b + (rgb.b * percent) / 100)));
//     var toHex = function (num) {
//       var h = num.toString(16);
//       return h.length === 1 ? '0' + h : h;
//     };
//     return '#' + toHex(r) + toHex(g) + toHex(b);
//   }

//   function isPurpleSignature(val) {
//     if (!val) {
//       return false;
//     }
//     var s = String(val).toLowerCase().replace(/\s+/g, '');
//     if (s.indexOf('#3d3386') !== -1 || s.indexOf('61,51,134') !== -1) {
//       return true;
//     }
//     var matches = s.match(/rgba?\((\d+),(\d+),(\d+)/g);
//     if (!matches) {
//       return false;
//     }
//     var m = 0;
//     for (m = 0; m < matches.length; m++) {
//       var nums = matches[m].match(/\d+/g);
//       if (nums && nums.length >= 3) {
//         var r = parseInt(nums[0], 10);
//         var g = parseInt(nums[1], 10);
//         var b = parseInt(nums[2], 10);
//         if (b - g >= 35 && r >= 35 && b >= 110 && (b - r) >= 15) {
//           return true;
//         }
//       }
//     }
//     return false;
//   }

//   function markSwappedProp(el, propName) {
//     var prev = el.getAttribute('data-theme-swapped') || '';
//     var list = prev ? prev.split(',') : [];
//     if (list.indexOf(propName) === -1) {
//       list.push(propName);
//       el.setAttribute('data-theme-swapped', list.join(','));
//     }
//   }

//   function clearPreviousSwaps() {
//     var swapped = document.querySelectorAll('[data-theme-swapped]');
//     var i = 0;
//     for (i = 0; i < swapped.length; i++) {
//       var el = swapped[i];
//       var props = (el.getAttribute('data-theme-swapped') || '').split(',');
//       var p = 0;
//       for (p = 0; p < props.length; p++) {
//         if (props[p]) {
//           el.style.removeProperty(props[p]);
//         }
//       }
//       el.removeAttribute('data-theme-swapped');
//     }
//   }

//   function applyPurpleSwapToElement(el, mainColor, lightShade, glow) {
//     if (!el || (el.closest && el.closest('#customizer-panel'))) {
//       return;
//     }
//     if (el.id === 'customizer-fab' || el.id === 'back-to-top-btn' || el.id === 'dynamic-theme-style') {
//       return;
//     }

//     var cls = typeof el.className === 'string' ? el.className : '';
//     var computed = window.getComputedStyle(el);
//     var hasPurpleClass = cls.indexOf('3d3386') !== -1;

//     if (hasPurpleClass || isPurpleSignature(computed.color)) {
//       el.style.setProperty('color', mainColor, 'important');
//       markSwappedProp(el, 'color');
//     }

//     if (hasPurpleClass || isPurpleSignature(computed.backgroundColor)) {
//       el.style.setProperty('background-color', mainColor, 'important');
//       markSwappedProp(el, 'background-color');
//     }

//     if (computed.backgroundImage && computed.backgroundImage !== 'none' && isPurpleSignature(computed.backgroundImage)) {
//       el.style.setProperty('background-image', 'linear-gradient(135deg, ' + mainColor + ', ' + lightShade + ')', 'important');
//       markSwappedProp(el, 'background-image');
//     }

//     if (hasPurpleClass || isPurpleSignature(computed.borderColor)) {
//       el.style.setProperty('border-color', mainColor, 'important');
//       markSwappedProp(el, 'border-color');
//     }

//     if (computed.boxShadow && computed.boxShadow !== 'none' && isPurpleSignature(computed.boxShadow)) {
//       el.style.setProperty('box-shadow', '0 0 28px ' + glow, 'important');
//       markSwappedProp(el, 'box-shadow');
//     }

//     if (el.tagName && el.tagName.toLowerCase() === 'svg') {
//       if (isPurpleSignature(computed.fill)) {
//         el.style.setProperty('fill', mainColor, 'important');
//         markSwappedProp(el, 'fill');
//       }
//       if (isPurpleSignature(computed.stroke)) {
//         el.style.setProperty('stroke', mainColor, 'important');
//         markSwappedProp(el, 'stroke');
//       }
//     }
//   }

//   function applyPurpleSwapToPage(mainColor) {
//     clearPreviousSwaps();

//     var lightShade = shadeHexColor(mainColor, 24);
//     var softBg = makeSoftColor(mainColor, 0.18);
//     var softGlow = makeSoftColor(mainColor, 0.25);
//     var glow = makeSoftColor(mainColor, 0.35);

//     dynamicThemeStyleEl.textContent =
//       '.nav-links a.active, header nav a[aria-current="page"], nav a.active { color: ' + mainColor + ' !important; }' +
//       '.nav-links a.active::after, header nav a[aria-current="page"]::after, nav a.active::after { ' +
//         'background-color: ' + mainColor + ' !important; background: ' + mainColor + ' !important; width: 100% !important; height: 3.5px !important; ' +
//       '}' +
//       '#customizer-fab { background-color: ' + mainColor + ' !important; color: #ffffff !important; }' +
//       '#customizer-header-icon { color: ' + mainColor + ' !important; }' +
//       '.font-option-card.is-selected { border-color: ' + mainColor + ' !important; background-color: ' + softBg + ' !important; }' +
//       '.font-option-card.is-selected .font-card-name { color: ' + mainColor + ' !important; }' +
//       '.font-option-card.is-selected .font-check-circle { border-color: ' + mainColor + ' !important; background-color: ' + mainColor + ' !important; color: #ffffff !important; }' +
//       '.theme-swatch-btn.is-active { box-shadow: 0 0 0 2px ' + mainColor + ' !important; }' +
//       '[data-theme-swapped*="background-image"]::before, [data-theme-swapped*="background-image"]::after { background: ' + mainColor + ' !important; }' +
//       '#about [class*="rounded"]:not(#customizer-panel *):hover, ' +
//       '#skills [class*="rounded"]:not(#customizer-panel *):hover, ' +
//       '#portfolio [class*="rounded"]:not(#customizer-panel *):hover, ' +
//       '#experience [class*="rounded"]:not(#customizer-panel *):hover, ' +
//       '#testimonials [class*="rounded"]:not(#customizer-panel *):hover, ' +
//       '#contact [class*="rounded"]:not(#customizer-panel *):hover, ' +
//       'footer [class*="rounded"]:not(#customizer-panel *):hover { ' +
//         'border-color: ' + mainColor + ' !important; box-shadow: 0 0 18px ' + softGlow + ' !important; ' +
//       '}' +
//       '#contact a:hover, #contact span:hover, #contact p:hover, #contact h3:hover, #contact h4:hover, #contact label:hover, ' +
//       'footer a:hover, footer span:hover, footer p:hover, footer li:hover, footer h3:hover, footer h4:hover { ' +
//         'color: ' + mainColor + ' !important; ' +
//       '}';

//     var allNodes = document.querySelectorAll('*');
//     var idx = 0;

//     for (idx = 0; idx < allNodes.length; idx++) {
//       var el = allNodes[idx];
//       applyPurpleSwapToElement(el, mainColor, lightShade, glow);

//       if (!el.getAttribute('data-theme-hover-bound')) {
//         el.setAttribute('data-theme-hover-bound', 'true');
//         el.addEventListener('mouseenter', function () {
//           var currentMain = activeThemeColor;
//           var currentLight = shadeHexColor(currentMain, 24);
//           var currentGlow = makeSoftColor(currentMain, 0.35);
//           applyPurpleSwapToElement(this, currentMain, currentLight, currentGlow);
//         });
//         el.addEventListener('focusin', function () {
//           var currentMain = activeThemeColor;
//           var currentLight = shadeHexColor(currentMain, 24);
//           var currentGlow = makeSoftColor(currentMain, 0.35);
//           applyPurpleSwapToElement(this, currentMain, currentLight, currentGlow);
//         });
//       }
//     }
//   }

//   function paintFontCardsState() {
//     if (!fontCardsContainer) {
//       return;
//     }
//     var softBg = makeSoftColor(activeThemeColor, 0.18);
//     var allCards = fontCardsContainer.querySelectorAll('.font-option-card');
//     var c = 0;

//     for (c = 0; c < allCards.length; c++) {
//       var cardEl = allCards[c];
//       var cardKey = cardEl.getAttribute('data-font');
//       var titleEl = cardEl.querySelector('.font-card-name');
//       var checkEl = cardEl.querySelector('.font-check-circle');
//       var isSelected = cardKey === activeFontKey;

//       if (isSelected) {
//         cardEl.classList.add('is-selected');
//         cardEl.style.borderColor = activeThemeColor;
//         cardEl.style.backgroundColor = softBg;
//         if (titleEl) {
//           titleEl.style.color = activeThemeColor;
//         }
//         if (checkEl) {
//           checkEl.style.borderColor = activeThemeColor;
//           checkEl.style.backgroundColor = activeThemeColor;
//           checkEl.style.color = '#ffffff';
//         }
//       } else {
//         cardEl.classList.remove('is-selected');
//         cardEl.style.borderColor = '';
//         cardEl.style.backgroundColor = '';
//         if (titleEl) {
//           titleEl.style.color = '';
//         }
//         if (checkEl) {
//           checkEl.style.borderColor = '';
//           checkEl.style.backgroundColor = 'transparent';
//           checkEl.style.color = 'transparent';
//         }
//       }
//     }
//   }

//   var fontKeysList = ['alexandria', 'tajawal', 'cairo'];

//   function renderFontCards() {
//     if (!fontCardsContainer) {
//       return;
//     }
//     fontCardsContainer.innerHTML = '';
//     var idx = 0;

//     for (idx = 0; idx < fontKeysList.length; idx++) {
//       var key = fontKeysList[idx];
//       var info = fontMap[key];
//       var card = document.createElement('div');
//       card.className = 'font-option-card';
//       card.setAttribute('data-font', key);
//       card.style.fontFamily = info.stack;

//       card.innerHTML =
//         '<div>' +
//           '<span class="font-card-name">' + info.label + '</span>' +
//           '<span class="font-card-sub">' + info.sub + '</span>' +
//         '</div>' +
//         '<span class="font-check-circle">&#10003;</span>';

//       card.addEventListener('click', function () {
//         applyFontChoice(this.getAttribute('data-font'));
//       });

//       fontCardsContainer.appendChild(card);
//     }
//   }

//   function applyFontChoice(fontKey) {
//     activeFontKey = fontMap[fontKey] ? fontKey : defaultFontKey;
//     var fontStack = fontMap[activeFontKey].stack;

//     rootElement.style.setProperty('font-family', fontStack, 'important');
//     if (bodyElement) {
//       bodyElement.style.setProperty('font-family', fontStack, 'important');
//     }

//     paintFontCardsState();

//     try {
//       localStorage.setItem('selectedFont', activeFontKey);
//     } catch (e) {}
//   }

//   function renderColorSwatches() {
//     if (!colorSwatchesContainer) {
//       return;
//     }
//     colorSwatchesContainer.innerHTML = '';
//     var s = 0;

//     for (s = 0; s < themePalette.length; s++) {
//       var swatchColor = themePalette[s];
//       var btn = document.createElement('button');
//       btn.type = 'button';
//       btn.className = 'theme-swatch-btn';
//       btn.setAttribute('data-color', swatchColor);
//       btn.setAttribute('aria-label', swatchColor);
//       btn.style.backgroundColor = swatchColor;

//       btn.addEventListener('click', function () {
//         applyThemeAccentColor(this.getAttribute('data-color'));
//       });

//       colorSwatchesContainer.appendChild(btn);
//     }
//   }

//   function applyThemeAccentColor(hexColor) {
//     activeThemeColor = hexColor || defaultThemeColor;

//     if (customizerFab) {
//       customizerFab.style.setProperty('background-color', activeThemeColor, 'important');
//       customizerFab.style.setProperty('color', '#ffffff', 'important');
//     }
//     if (customizerHeaderIcon) {
//       customizerHeaderIcon.style.setProperty('color', activeThemeColor, 'important');
//     }

//     syncBackToTopColor();
//     handleScrollActive();
//     paintFontCardsState();
//     applyPurpleSwapToPage(activeThemeColor);

//     setTimeout(function () {
//       applyPurpleSwapToPage(activeThemeColor);
//     }, 150);

//     if (colorSwatchesContainer) {
//       var allSwatches = colorSwatchesContainer.querySelectorAll('.theme-swatch-btn');
//       var m = 0;
//       for (m = 0; m < allSwatches.length; m++) {
//         var swEl = allSwatches[m];
//         var swColor = swEl.getAttribute('data-color');
//         if (swColor && swColor.toLowerCase() === activeThemeColor.toLowerCase()) {
//           swEl.classList.add('is-active');
//           swEl.style.boxShadow = '0 0 0 2px ' + activeThemeColor;
//         } else {
//           swEl.classList.remove('is-active');
//           swEl.style.boxShadow = '';
//         }
//       }
//     }

//     try {
//       localStorage.setItem('selectedThemeColor', activeThemeColor);
//     } catch (e) {}
//   }

//   function applyResetThemeKeepColor() {
//     var savedColor = null;
//     try {
//       savedColor = localStorage.getItem('selectedThemeColor');
//     } catch (e) {}

//     var colorToKeep = activeThemeColor || savedColor || defaultThemeColor;
//     applyFontChoice(defaultFontKey);
//     applyThemeAccentColor(colorToKeep);

//     if (customizerPanel) {
//       customizerPanel.classList.remove('is-open');
//     }
//   }

//   renderFontCards();
//   renderColorSwatches();

//   var savedFont = null;
//   var savedColor = null;
//   try {
//     savedFont = localStorage.getItem('selectedFont');
//     savedColor = localStorage.getItem('selectedThemeColor');
//   } catch (e) {}

//   applyFontChoice(savedFont || defaultFontKey);
//   applyThemeAccentColor(savedColor || defaultThemeColor);

//   if (customizerFab && customizerPanel) {
//     customizerFab.addEventListener('click', function () {
//       customizerPanel.classList.toggle('is-open');
//     });
//   }

//   if (closeCustomizerBtn && customizerPanel) {
//     closeCustomizerBtn.addEventListener('click', function () {
//       customizerPanel.classList.remove('is-open');
//     });
//   }

//   if (resetCustomizerBtn) {
//     resetCustomizerBtn.addEventListener('click', function (e) {
//       if (e && e.preventDefault) {
//         e.preventDefault();
//       }
//       applyResetThemeKeepColor();
//     });
//   }

//   var aboutSection = document.getElementById('about');
//   var heroSection = document.getElementById('hero-section') || sections[0];

//   function toggleBackToTopVisibility() {
//     if (!backToTopBtn) {
//       return;
//     }
//     var showBtn = false;

//     if (aboutSection) {
//       var aboutTop = aboutSection.offsetTop - 160;
//       showBtn = window.scrollY >= aboutTop;
//     } else {
//       showBtn = window.scrollY > 350;
//     }

//     if (showBtn) {
//       backToTopBtn.classList.add('is-visible');
//     } else {
//       backToTopBtn.classList.remove('is-visible');
//     }
//   }

//   window.addEventListener('scroll', toggleBackToTopVisibility);
//   toggleBackToTopVisibility();

//   backToTopBtn.addEventListener('click', function () {
//     if (heroSection && heroSection.scrollIntoView) {
//       heroSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
//     } else {
//       window.scrollTo({ top: 0, behavior: 'smooth' });
//     }
//   });
// });
window.addEventListener('DOMContentLoaded', function () {
  var navLinks = document.querySelectorAll('.nav-links a');
  var sections = document.querySelectorAll('section[id]');
  var defaultFontKey = 'tajawal';
  var defaultThemeColor = '#3d3386';
  var activeFontKey = defaultFontKey;
  var activeThemeColor = defaultThemeColor;
  var isManualScrollLock = false;
  var manualScrollTimer = null;

  var rootElement = document.documentElement;
  var bodyElement = document.body;

  function clearAllNavStyles() {
    var x = 0;
    for (x = 0; x < navLinks.length; x++) {
      navLinks[x].classList.remove('active');
      navLinks[x].style.removeProperty('color');
    }
  }

  function setActiveNav(activeId) {
    clearAllNavStyles();
    var i = 0;
    for (i = 0; i < navLinks.length; i++) {
      var hrefVal = navLinks[i].getAttribute('href');
      if (hrefVal === '#' + activeId) {
        navLinks[i].classList.add('active');
        navLinks[i].style.setProperty('color', activeThemeColor, 'important');
      }
    }
  }

  var j = 0;
  for (j = 0; j < navLinks.length; j++) {
    navLinks[j].addEventListener('click', function () {
      var clickedHref = this.getAttribute('href');
      if (clickedHref && clickedHref.charAt(0) === '#') {
        var targetId = clickedHref.slice(1);
        isManualScrollLock = true;
        setActiveNav(targetId);

        if (manualScrollTimer) {
          clearTimeout(manualScrollTimer);
        }
        manualScrollTimer = setTimeout(function () {
          isManualScrollLock = false;
        }, 700);
      }
    });
  }

  function handleScrollActive() {
    if (isManualScrollLock || sections.length === 0) {
      return;
    }

    var scrollPosition = window.scrollY + 140;
    var currentId = sections[0].getAttribute('id');
    var k = 0;

    for (k = 0; k < sections.length; k++) {
      var topPos = sections[k].offsetTop;
      if (scrollPosition >= topPos) {
        currentId = sections[k].getAttribute('id');
      }
    }

    if (window.innerHeight + window.scrollY >= document.body.scrollHeight - 40) {
      currentId = sections[sections.length - 1].getAttribute('id');
    }

    setActiveNav(currentId);
  }

  window.addEventListener('scroll', handleScrollActive);
  handleScrollActive();

  var themeToggleBtn = document.getElementById('theme-toggle-button');

  function applyThemeMode(isDark) {
    if (isDark) {
      rootElement.classList.add('dark');
      if (bodyElement) {
        bodyElement.classList.add('dark');
      }
      if (themeToggleBtn) {
        themeToggleBtn.setAttribute('aria-pressed', 'true');
      }
      try {
        localStorage.setItem('themeMode', 'dark');
      } catch (e) {}
    } else {
      rootElement.classList.remove('dark');
      if (bodyElement) {
        bodyElement.classList.remove('dark');
      }
      if (themeToggleBtn) {
        themeToggleBtn.setAttribute('aria-pressed', 'false');
      }
      try {
        localStorage.setItem('themeMode', 'light');
      } catch (e) {}
    }
  }

  var savedMode = null;
  try {
    savedMode = localStorage.getItem('themeMode');
  } catch (e) {}

  if (savedMode === 'light') {
    applyThemeMode(false);
  } else if (savedMode === 'dark') {
    applyThemeMode(true);
  } else {
    var startsDark = rootElement.classList.contains('dark') || (bodyElement && bodyElement.classList.contains('dark'));
    applyThemeMode(startsDark);
  }

  if (themeToggleBtn) {
    themeToggleBtn.addEventListener('click', function () {
      var currentlyDark = rootElement.classList.contains('dark');
      applyThemeMode(!currentlyDark);
    });
  }

  var fontMap = {
    alexandria: { label: 'Alexandria', sub: 'Alexandria', stack: "'Alexandria', sans-serif" },
    tajawal: { label: 'Tajawal', sub: 'الخط الافتراضي', stack: "'Tajawal', sans-serif" },
    cairo: { label: 'Cairo', sub: 'Cairo', stack: "'Cairo', sans-serif" }
  };

  var themePalette = ['#2dd4bf', '#10b981', '#3d3386', '#f472b6', '#fb7185', '#38bdf8', '#fb923c'];

  var customizerFab = document.getElementById('customizer-fab');
  var customizerPanel = document.getElementById('customizer-panel');

  if (!customizerFab) {
    customizerFab = document.createElement('button');
    customizerFab.id = 'customizer-fab';
    customizerFab.type = 'button';
    customizerFab.setAttribute('aria-label', 'تخصيص المظهر');
    customizerFab.innerHTML = '<i class="fa-solid fa-gear fa-spin" style="--fa-animation-duration: 9s;"></i>';
    if (bodyElement) {
      bodyElement.appendChild(customizerFab);
    }
  } else {
    customizerFab.innerHTML = '<i class="fa-solid fa-gear fa-spin" style="--fa-animation-duration: 9s;"></i>';
  }

  if (!customizerPanel) {
    customizerPanel = document.createElement('aside');
    customizerPanel.id = 'customizer-panel';
    customizerPanel.setAttribute('aria-label', 'تخصيص المظهر');
    customizerPanel.innerHTML =
      '<div class="customizer-header">' +
        '<span class="customizer-header-title">' +
          '<span id="customizer-header-icon" class="customizer-header-icon"><i class="fa-solid fa-sliders"></i></span>' +
          '<span>تخصيص المظهر</span>' +
        '</span>' +
        '<button id="close-customizer-btn" class="customizer-close" type="button" aria-label="إغلاق">&times;</button>' +
      '</div>' +
      '<div class="customizer-section-title">نوع الخط</div>' +
      '<div id="font-options-container" class="font-cards-list"></div>' +
      '<div class="customizer-section-title">لون الثيم</div>' +
      '<div id="theme-swatches-container" class="theme-colors-grid"></div>' +
      '<button id="reset-customizer-btn" class="customizer-reset-btn" type="button">إعادة الضبط</button>';
    if (bodyElement) {
      bodyElement.appendChild(customizerPanel);
    }
  }

  var customizerHeaderIcon = document.getElementById('customizer-header-icon');
  var closeCustomizerBtn = document.getElementById('close-customizer-btn');
  var fontCardsContainer = document.getElementById('font-options-container');
  var colorSwatchesContainer = document.getElementById('theme-swatches-container');
  var resetCustomizerBtn = document.getElementById('reset-customizer-btn');

  var dynamicThemeStyleEl = document.getElementById('dynamic-theme-style');
  if (!dynamicThemeStyleEl) {
    dynamicThemeStyleEl = document.createElement('style');
    dynamicThemeStyleEl.id = 'dynamic-theme-style';
    document.head.appendChild(dynamicThemeStyleEl);
  }

  var backToTopBtn = document.getElementById('back-to-top-btn');
  if (!backToTopBtn) {
    backToTopBtn = document.createElement('button');
    backToTopBtn.id = 'back-to-top-btn';
    backToTopBtn.type = 'button';
    backToTopBtn.setAttribute('aria-label', 'العودة إلى الرئيسية');
    backToTopBtn.innerHTML =
      '<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" style="transform: rotate(0deg); display: block;">' +
        '<path d="M12 2.2c2.8 2.6 4.5 6.3 4.5 10.6 0 1.4-.2 2.7-.6 3.9l2 1.8c.4.3.5.9.2 1.3-.3.4-.8.5-1.2.3l-2.4-1.2c-.8.7-1.6 1.2-2.3 1.5l-.6 2.1c-.1.5-.6.8-1.2.8s-1.1-.3-1.2-.8l-.6-2.1c-.7-.3-1.5-.8-2.3-1.5l-2.4 1.2c-.4.2-1 .1-1.2-.3-.3-.4-.2-1 .2-1.3l2-1.8c-.4-1.2-.6-2.5-.6-3.9 0-4.3 1.7-8 4.5-10.6zm0 5.6a1.9 1.9 0 1 0 0 3.8 1.9 1.9 0 0 0 0-3.8z"/>' +
      '</svg>';
    if (bodyElement) {
      bodyElement.appendChild(backToTopBtn);
    }
  }

  var backToTopStyleEl = document.getElementById('back-to-top-style');
  if (!backToTopStyleEl) {
    backToTopStyleEl = document.createElement('style');
    backToTopStyleEl.id = 'back-to-top-style';
    document.head.appendChild(backToTopStyleEl);
  }

  function syncBackToTopColor() {
    var currentAccent = activeThemeColor || defaultThemeColor;
    backToTopStyleEl.textContent =
      '#back-to-top-btn {' +
        'position: fixed;' +
        'left: 24px;' +
        'bottom: 92px;' +
        'width: 48px;' +
        'height: 48px;' +
        'border-radius: 999px;' +
        'border: none;' +
        'background-color: ' + currentAccent + ' !important;' +
        'color: #ffffff !important;' +
        'display: flex;' +
        'align-items: center;' +
        'justify-content: center;' +
        'font-size: 18px;' +
        'cursor: pointer;' +
        'z-index: 9990;' +
        'opacity: 0;' +
        'visibility: hidden;' +
        'transform: translateY(14px) scale(0.92);' +
        'transition: opacity 0.25s ease, transform 0.25s ease, visibility 0.25s ease, box-shadow 0.25s ease;' +
        'box-shadow: 0 10px 24px rgba(0, 0, 0, 0.22);' +
      '}' +
      '#back-to-top-btn.is-visible {' +
        'opacity: 1;' +
        'visibility: visible;' +
        'transform: translateY(0) scale(1);' +
      '}' +
      '#back-to-top-btn.is-visible:hover {' +
        'transform: translateY(-4px) scale(1.12);' +
      '}' +
      '#back-to-top-btn:active {' +
        'transform: translateY(-6px) scale(1.18);' +
      '}';
  }

  function hexToRgb(hexColor) {
    var clean = (hexColor || defaultThemeColor).replace('#', '');
    if (clean.length !== 6) {
      return { r: 61, g: 51, b: 134 };
    }
    return {
      r: parseInt(clean.substring(0, 2), 16),
      g: parseInt(clean.substring(2, 4), 16),
      b: parseInt(clean.substring(4, 6), 16)
    };
  }

  function makeSoftColor(hexColor, alpha) {
    var rgb = hexToRgb(hexColor);
    var a = typeof alpha === 'number' ? alpha : 0.18;
    return 'rgba(' + rgb.r + ', ' + rgb.g + ', ' + rgb.b + ', ' + a + ')';
  }

  function shadeHexColor(hexColor, percent) {
    var rgb = hexToRgb(hexColor);
    var r = Math.min(255, Math.max(0, Math.round(rgb.r + (rgb.r * percent) / 100)));
    var g = Math.min(255, Math.max(0, Math.round(rgb.g + (rgb.g * percent) / 100)));
    var b = Math.min(255, Math.max(0, Math.round(rgb.b + (rgb.b * percent) / 100)));
    var toHex = function (num) {
      var h = num.toString(16);
      return h.length === 1 ? '0' + h : h;
    };
    return '#' + toHex(r) + toHex(g) + toHex(b);
  }

  function isPurpleSignature(val) {
    if (!val) {
      return false;
    }
    var s = String(val).toLowerCase().replace(/\s+/g, '');
    if (s.indexOf('#3d3386') !== -1 || s.indexOf('61,51,134') !== -1) {
      return true;
    }
    var matches = s.match(/rgba?\((\d+),(\d+),(\d+)/g);
    if (!matches) {
      return false;
    }
    var m = 0;
    for (m = 0; m < matches.length; m++) {
      var nums = matches[m].match(/\d+/g);
      if (nums && nums.length >= 3) {
        var r = parseInt(nums[0], 10);
        var g = parseInt(nums[1], 10);
        var b = parseInt(nums[2], 10);
        if (b - g >= 35 && r >= 35 && b >= 110 && (b - r) >= 15) {
          return true;
        }
      }
    }
    return false;
  }

  function markSwappedProp(el, propName) {
    var prev = el.getAttribute('data-theme-swapped') || '';
    var list = prev ? prev.split(',') : [];
    if (list.indexOf(propName) === -1) {
      list.push(propName);
      el.setAttribute('data-theme-swapped', list.join(','));
    }
  }

  function clearPreviousSwaps() {
    var swapped = document.querySelectorAll('[data-theme-swapped]');
    var i = 0;
    for (i = 0; i < swapped.length; i++) {
      var el = swapped[i];
      var props = (el.getAttribute('data-theme-swapped') || '').split(',');
      var p = 0;
      for (p = 0; p < props.length; p++) {
        if (props[p]) {
          el.style.removeProperty(props[p]);
        }
      }
      el.removeAttribute('data-theme-swapped');
    }
  }

  function applyPurpleSwapToElement(el, mainColor, lightShade, glow) {
    if (!el || (el.closest && el.closest('#customizer-panel'))) {
      return;
    }
    if (el.id === 'customizer-fab' || el.id === 'back-to-top-btn' || el.id === 'dynamic-theme-style') {
      return;
    }

    var cls = typeof el.className === 'string' ? el.className : '';
    var computed = window.getComputedStyle(el);
    var hasPurpleClass = cls.indexOf('3d3386') !== -1;

    if (hasPurpleClass || isPurpleSignature(computed.color)) {
      el.style.setProperty('color', mainColor, 'important');
      markSwappedProp(el, 'color');
    }

    if (hasPurpleClass || isPurpleSignature(computed.backgroundColor)) {
      el.style.setProperty('background-color', mainColor, 'important');
      markSwappedProp(el, 'background-color');
    }

    if (computed.backgroundImage && computed.backgroundImage !== 'none' && isPurpleSignature(computed.backgroundImage)) {
      el.style.setProperty('background-image', 'linear-gradient(135deg, ' + mainColor + ', ' + lightShade + ')', 'important');
      markSwappedProp(el, 'background-image');
    }

    if (hasPurpleClass || isPurpleSignature(computed.borderColor)) {
      el.style.setProperty('border-color', mainColor, 'important');
      markSwappedProp(el, 'border-color');
    }

    if (computed.boxShadow && computed.boxShadow !== 'none' && isPurpleSignature(computed.boxShadow)) {
      el.style.setProperty('box-shadow', '0 0 28px ' + glow, 'important');
      markSwappedProp(el, 'box-shadow');
    }

    if (el.tagName && el.tagName.toLowerCase() === 'svg') {
      if (isPurpleSignature(computed.fill)) {
        el.style.setProperty('fill', mainColor, 'important');
        markSwappedProp(el, 'fill');
      }
      if (isPurpleSignature(computed.stroke)) {
        el.style.setProperty('stroke', mainColor, 'important');
        markSwappedProp(el, 'stroke');
      }
    }
  }

  var syncTestimonialDotsTheme = null;

  function applyPurpleSwapToPage(mainColor) {
    clearPreviousSwaps();

    var lightShade = shadeHexColor(mainColor, 24);
    var softBg = makeSoftColor(mainColor, 0.18);
    var softGlow = makeSoftColor(mainColor, 0.25);
    var glow = makeSoftColor(mainColor, 0.35);

    dynamicThemeStyleEl.textContent =
      '.nav-links a.active, header nav a[aria-current="page"], nav a.active { color: ' + mainColor + ' !important; }' +
      '.nav-links a.active::after, header nav a[aria-current="page"]::after, nav a.active::after { ' +
        'background-color: ' + mainColor + ' !important; background: ' + mainColor + ' !important; width: 100% !important; height: 3.5px !important; ' +
      '}' +
      '#customizer-fab { background-color: ' + mainColor + ' !important; color: #ffffff !important; }' +
      '#customizer-header-icon { color: ' + mainColor + ' !important; }' +
      '.font-option-card.is-selected { border-color: ' + mainColor + ' !important; background-color: ' + softBg + ' !important; }' +
      '.font-option-card.is-selected .font-card-name { color: ' + mainColor + ' !important; }' +
      '.font-option-card.is-selected .font-check-circle { border-color: ' + mainColor + ' !important; background-color: ' + mainColor + ' !important; color: #ffffff !important; }' +
      '.theme-swatch-btn.is-active { box-shadow: 0 0 0 2px ' + mainColor + ' !important; }' +
      '[data-theme-swapped*="background-image"]::before, [data-theme-swapped*="background-image"]::after { background: ' + mainColor + ' !important; }' +
      '#about [class*="rounded"]:not(#customizer-panel *):hover, ' +
      '#skills [class*="rounded"]:not(#customizer-panel *):hover, ' +
      '#portfolio [class*="rounded"]:not(#customizer-panel *):hover, ' +
      '#experience [class*="rounded"]:not(#customizer-panel *):hover, ' +
      '#testimonials [class*="rounded"]:not(#customizer-panel *):hover, ' +
      '#contact [class*="rounded"]:not(#customizer-panel *):hover, ' +
      'footer [class*="rounded"]:not(#customizer-panel *):hover { ' +
        'border-color: ' + mainColor + ' !important; box-shadow: 0 0 18px ' + softGlow + ' !important; ' +
      '}' +
      '#contact a:hover, #contact span:hover, #contact p:hover, #contact h3:hover, #contact h4:hover, #contact label:hover, ' +
      'footer a:hover, footer span:hover, footer p:hover, footer li:hover, footer h3:hover, footer h4:hover { ' +
        'color: ' + mainColor + ' !important; ' +
      '}';

    var allNodes = document.querySelectorAll('*');
    var idx = 0;

    for (idx = 0; idx < allNodes.length; idx++) {
      var el = allNodes[idx];
      applyPurpleSwapToElement(el, mainColor, lightShade, glow);

      if (!el.getAttribute('data-theme-hover-bound')) {
        el.setAttribute('data-theme-hover-bound', 'true');
        el.addEventListener('mouseenter', function () {
          var currentMain = activeThemeColor;
          var currentLight = shadeHexColor(currentMain, 24);
          var currentGlow = makeSoftColor(currentMain, 0.35);
          applyPurpleSwapToElement(this, currentMain, currentLight, currentGlow);
        });
        el.addEventListener('focusin', function () {
          var currentMain = activeThemeColor;
          var currentLight = shadeHexColor(currentMain, 24);
          var currentGlow = makeSoftColor(currentMain, 0.35);
          applyPurpleSwapToElement(this, currentMain, currentLight, currentGlow);
        });
      }
    }

    if (typeof syncTestimonialDotsTheme === 'function') {
      syncTestimonialDotsTheme(mainColor);
    }
  }

  function paintFontCardsState() {
    if (!fontCardsContainer) {
      return;
    }
    var softBg = makeSoftColor(activeThemeColor, 0.18);
    var allCards = fontCardsContainer.querySelectorAll('.font-option-card');
    var c = 0;

    for (c = 0; c < allCards.length; c++) {
      var cardEl = allCards[c];
      var cardKey = cardEl.getAttribute('data-font');
      var titleEl = cardEl.querySelector('.font-card-name');
      var checkEl = cardEl.querySelector('.font-check-circle');
      var isSelected = cardKey === activeFontKey;

      if (isSelected) {
        cardEl.classList.add('is-selected');
        cardEl.style.borderColor = activeThemeColor;
        cardEl.style.backgroundColor = softBg;
        if (titleEl) {
          titleEl.style.color = activeThemeColor;
        }
        if (checkEl) {
          checkEl.style.borderColor = activeThemeColor;
          checkEl.style.backgroundColor = activeThemeColor;
          checkEl.style.color = '#ffffff';
        }
      } else {
        cardEl.classList.remove('is-selected');
        cardEl.style.borderColor = '';
        cardEl.style.backgroundColor = '';
        if (titleEl) {
          titleEl.style.color = '';
        }
        if (checkEl) {
          checkEl.style.borderColor = '';
          checkEl.style.backgroundColor = 'transparent';
          checkEl.style.color = 'transparent';
        }
      }
    }
  }

  var fontKeysList = ['alexandria', 'tajawal', 'cairo'];

  function renderFontCards() {
    if (!fontCardsContainer) {
      return;
    }
    fontCardsContainer.innerHTML = '';
    var idx = 0;

    for (idx = 0; idx < fontKeysList.length; idx++) {
      var key = fontKeysList[idx];
      var info = fontMap[key];
      var card = document.createElement('div');
      card.className = 'font-option-card';
      card.setAttribute('data-font', key);
      card.style.fontFamily = info.stack;

      card.innerHTML =
        '<div>' +
          '<span class="font-card-name">' + info.label + '</span>' +
          '<span class="font-card-sub">' + info.sub + '</span>' +
        '</div>' +
        '<span class="font-check-circle">&#10003;</span>';

      card.addEventListener('click', function () {
        applyFontChoice(this.getAttribute('data-font'));
      });

      fontCardsContainer.appendChild(card);
    }
  }

  function applyFontChoice(fontKey) {
    activeFontKey = fontMap[fontKey] ? fontKey : defaultFontKey;
    var fontStack = fontMap[activeFontKey].stack;

    rootElement.style.setProperty('font-family', fontStack, 'important');
    if (bodyElement) {
      bodyElement.style.setProperty('font-family', fontStack, 'important');
    }

    paintFontCardsState();

    try {
      localStorage.setItem('selectedFont', activeFontKey);
    } catch (e) {}
  }

  function renderColorSwatches() {
    if (!colorSwatchesContainer) {
      return;
    }
    colorSwatchesContainer.innerHTML = '';
    var s = 0;

    for (s = 0; s < themePalette.length; s++) {
      var swatchColor = themePalette[s];
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'theme-swatch-btn';
      btn.setAttribute('data-color', swatchColor);
      btn.setAttribute('aria-label', swatchColor);
      btn.style.backgroundColor = swatchColor;

      btn.addEventListener('click', function () {
        applyThemeAccentColor(this.getAttribute('data-color'));
      });

      colorSwatchesContainer.appendChild(btn);
    }
  }

  function applyThemeAccentColor(hexColor) {
    activeThemeColor = hexColor || defaultThemeColor;

    if (customizerFab) {
      customizerFab.style.setProperty('background-color', activeThemeColor, 'important');
      customizerFab.style.setProperty('color', '#ffffff', 'important');
    }
    if (customizerHeaderIcon) {
      customizerHeaderIcon.style.setProperty('color', activeThemeColor, 'important');
    }

    syncBackToTopColor();
    handleScrollActive();
    paintFontCardsState();
    applyPurpleSwapToPage(activeThemeColor);

    setTimeout(function () {
      applyPurpleSwapToPage(activeThemeColor);
    }, 150);

    if (colorSwatchesContainer) {
      var allSwatches = colorSwatchesContainer.querySelectorAll('.theme-swatch-btn');
      var m = 0;
      for (m = 0; m < allSwatches.length; m++) {
        var swEl = allSwatches[m];
        var swColor = swEl.getAttribute('data-color');
        if (swColor && swColor.toLowerCase() === activeThemeColor.toLowerCase()) {
          swEl.classList.add('is-active');
          swEl.style.boxShadow = '0 0 0 2px ' + activeThemeColor;
        } else {
          swEl.classList.remove('is-active');
          swEl.style.boxShadow = '';
        }
      }
    }

    try {
      localStorage.setItem('selectedThemeColor', activeThemeColor);
    } catch (e) {}
  }

  function applyResetThemeKeepColor() {
    var savedColor = null;
    try {
      savedColor = localStorage.getItem('selectedThemeColor');
    } catch (e) {}

    var colorToKeep = activeThemeColor || savedColor || defaultThemeColor;
    applyFontChoice(defaultFontKey);
    applyThemeAccentColor(colorToKeep);

    if (customizerPanel) {
      customizerPanel.classList.remove('is-open');
    }
  }

  renderFontCards();
  renderColorSwatches();

  var savedFont = null;
  var savedColor = null;
  try {
    savedFont = localStorage.getItem('selectedFont');
    savedColor = localStorage.getItem('selectedThemeColor');
  } catch (e) {}

  applyFontChoice(savedFont || defaultFontKey);
  applyThemeAccentColor(savedColor || defaultThemeColor);

  if (customizerFab && customizerPanel) {
    customizerFab.addEventListener('click', function () {
      customizerPanel.classList.toggle('is-open');
    });
  }

  if (closeCustomizerBtn && customizerPanel) {
    closeCustomizerBtn.addEventListener('click', function () {
      customizerPanel.classList.remove('is-open');
    });
  }

  if (resetCustomizerBtn) {
    resetCustomizerBtn.addEventListener('click', function (e) {
      if (e && e.preventDefault) {
        e.preventDefault();
      }
      applyResetThemeKeepColor();
    });
  }

  var aboutSection = document.getElementById('about');
  var heroSection = document.getElementById('hero-section') || sections[0];

  function toggleBackToTopVisibility() {
    if (!backToTopBtn) {
      return;
    }
    var showBtn = false;

    if (aboutSection) {
      var aboutTop = aboutSection.offsetTop - 160;
      showBtn = window.scrollY >= aboutTop;
    } else {
      showBtn = window.scrollY > 350;
    }

    if (showBtn) {
      backToTopBtn.classList.add('is-visible');
    } else {
      backToTopBtn.classList.remove('is-visible');
    }
  }

  window.addEventListener('scroll', toggleBackToTopVisibility);
  toggleBackToTopVisibility();

  backToTopBtn.addEventListener('click', function () {
    if (heroSection && heroSection.scrollIntoView) {
      heroSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  });

  /* Testimonials Smooth Slide in Place (زقة ناعمة جداً بدون قفل/فتح) */
  var tSection = document.getElementById('testimonials');
  if (tSection) {
    var tAllButtons = Array.prototype.slice.call(tSection.querySelectorAll('button'));
    var tNavButtons = [];
    var tDotsList = [];
    var b = 0;

    for (b = 0; b < tAllButtons.length; b++) {
      var rectBtn = tAllButtons[b].getBoundingClientRect();
      var isTinyDot = rectBtn.width > 0 && rectBtn.width <= 24 && rectBtn.height <= 24 && (tAllButtons[b].textContent || '').trim() === '';
      if (isTinyDot) {
        tDotsList.push(tAllButtons[b]);
      } else if (rectBtn.width > 0 && rectBtn.height > 0) {
        tNavButtons.push(tAllButtons[b]);
      }
    }

    var tPrev = tNavButtons.length >= 2 ? tNavButtons[0] : null;
    var tNext = tNavButtons.length >= 2 ? tNavButtons[tNavButtons.length - 1] : null;

    var tGridOrTrack = null;
    var tItems = [];
    var candidates = Array.prototype.slice.call(tSection.querySelectorAll('div'));
    var cIdx = 0;

    for (cIdx = 0; cIdx < candidates.length; cIdx++) {
      var kids = candidates[cIdx].children;
      if (kids && kids.length >= 3) {
        var matched = 0;
        var kIdx = 0;
        for (kIdx = 0; kIdx < kids.length; kIdx++) {
          var txt = (kids[kIdx].textContent || '').trim();
          if (txt.indexOf('★') !== -1 || kids[kIdx].querySelector('img')) {
            matched++;
          }
        }
        if (matched >= 3) {
          tGridOrTrack = candidates[cIdx];
          tItems = Array.prototype.slice.call(kids);
          break;
        }
      }
    }

    var tStart = 0;
    var tStepSize = 1;
    var isSliding = false;

    function modIndex(num, total) {
      return ((num % total) + total) % total;
    }

    function paintTestimonialDots(themeColor) {
      var accent = themeColor || activeThemeColor || defaultThemeColor;
      var softAccent = makeSoftColor(accent, 0.35);
      var activeDot = tDotsList.length > 0 ? (tStart % tDotsList.length) : 0;
      var d = 0;

      for (d = 0; d < tDotsList.length; d++) {
        var isAct = d === activeDot;
        tDotsList[d].classList.toggle('active', isAct);
        tDotsList[d].style.setProperty('background-color', isAct ? accent : softAccent, 'important');
        tDotsList[d].style.setProperty('border-color', accent, 'important');
        tDotsList[d].style.opacity = isAct ? '1' : '0.75';
        tDotsList[d].style.transform = isAct ? 'scale(1.25)' : 'scale(1)';
      }
    }

    syncTestimonialDotsTheme = paintTestimonialDots;

    function applyDomWindow(startIdx) {
      var total = tItems.length;
      if (total === 0 || !tGridOrTrack) {
        return;
      }
      var perView = window.innerWidth >= 1024 ? 3 : (window.innerWidth >= 640 ? 2 : 1);
      if (perView > total) {
        perView = total;
      }

      var order = [];
      var i = 0;
      for (i = 0; i < total; i++) {
        order.push(tItems[modIndex(startIdx + i, total)]);
      }

      var r = 0;
      for (r = 0; r < order.length; r++) {
        tGridOrTrack.appendChild(order[r]);
        order[r].style.display = r < perView ? '' : 'none';
        order[r].classList.toggle('active', r < perView);
      }
    }

    function renderWindow(nextStart, pushDirection) {
      var total = tItems.length;
      tStart = modIndex(nextStart, total || 1);
      paintTestimonialDots(activeThemeColor);

      if (total === 0 || !tGridOrTrack) {
        return;
      }

      if (isSliding) {
        applyDomWindow(tStart);
        return;
      }

      var dir = pushDirection || 1;
      var slideDist = Math.min(72, Math.max(36, Math.round(tGridOrTrack.clientWidth * 0.065)));
      var outOffset = dir > 0 ? (-slideDist + 'px') : (slideDist + 'px');
      var inOffset = dir > 0 ? (slideDist + 'px') : (-slideDist + 'px');

      isSliding = true;
      tGridOrTrack.style.willChange = 'transform';
      tGridOrTrack.style.transition = 'transform 0.32s cubic-bezier(0.25, 0.8, 0.25, 1)';
      tGridOrTrack.style.transform = 'translate3d(' + outOffset + ', 0, 0)';

      setTimeout(function () {
        applyDomWindow(tStart);
        tGridOrTrack.style.transition = 'none';
        tGridOrTrack.style.transform = 'translate3d(' + inOffset + ', 0, 0)';

        requestAnimationFrame(function () {
          requestAnimationFrame(function () {
            tGridOrTrack.style.transition = 'transform 0.46s cubic-bezier(0.16, 1, 0.3, 1)';
            tGridOrTrack.style.transform = 'translate3d(0, 0, 0)';

            setTimeout(function () {
              tGridOrTrack.style.willChange = '';
              isSliding = false;
            }, 470);
          });
        });
      }, 310);
    }

    var isRtlSection = document.documentElement.dir === 'rtl' || window.getComputedStyle(tSection).direction === 'rtl';

    if (tPrev) {
      tPrev.addEventListener('click', function (e) {
        e.preventDefault();
        var delta = isRtlSection ? tStepSize : -tStepSize;
        renderWindow(tStart + delta, delta);
      });
    }

    if (tNext) {
      tNext.addEventListener('click', function (e) {
        e.preventDefault();
        var delta = isRtlSection ? -tStepSize : tStepSize;
        renderWindow(tStart + delta, delta);
      });
    }

    var p = 0;
    for (p = 0; p < tDotsList.length; p++) {
      (function (dotIdx) {
        tDotsList[dotIdx].addEventListener('click', function (e) {
          e.preventDefault();
          var dir = dotIdx >= tStart ? 1 : -1;
          renderWindow(dotIdx, dir);
        });
      })(p);
    }

    window.addEventListener('resize', function () {
      applyDomWindow(tStart);
    });

    applyDomWindow(0);
    paintTestimonialDots(activeThemeColor);
  }
});