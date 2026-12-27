/* when the app updates itself overnight, stay dark instead of lighting the room with the opening screen */
try{if(sessionStorage.getItem('our-home-quiet')){sessionStorage.removeItem('our-home-quiet');document.documentElement.classList.add('quiet')}}catch{}
/* after sunset, open on the dark paper */
try{const[r,s]=JSON.parse(localStorage.getItem('our-home-sun')).map(x=>+new Date(x)%864e5),n=Date.now()%864e5;if(r<s?n<r||n>=s:n>=s&&n<r){document.documentElement.classList.add('dusk');document.querySelector('meta[name=theme-color]').content='#28211a'}}catch{}
