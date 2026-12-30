/* Perps sections: the 'now' line on the 24-hour band (UTC). No tracking. */
/* "Now" marker on the 24-hour band (UTC). */
(function(){var m=document.querySelector('[data-now]'),l=document.querySelector('[data-now-label]');if(!m)return;
function t(){var d=new Date(),h=d.getUTCHours()+d.getUTCMinutes()/60;m.style.setProperty('--now',h.toFixed(3));m.hidden=false;
l.textContent='Now '+String(d.getUTCHours()).padStart(2,'0')+':'+String(d.getUTCMinutes()).padStart(2,'0')+' UTC · Perps open';}
t();setInterval(t,60000);})();
