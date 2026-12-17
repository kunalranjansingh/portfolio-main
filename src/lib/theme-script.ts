/** Inline script that applies the saved theme before first paint (no flash). */
export const themeInitScript = `try{if(localStorage.getItem('theme')==='dark'){document.documentElement.dataset.theme='dark';var f=function(){var m=document.querySelector('meta[name="theme-color"]');if(m)m.setAttribute('content','#161414')};f();document.addEventListener('DOMContentLoaded',f)}}catch(e){}`;
