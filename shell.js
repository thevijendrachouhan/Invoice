// Floating switcher between the three apps.
(()=>{const app=document.documentElement.dataset.app,root=app=='billing'?'':'../../';
const d=document.createElement('nav');d.id='spcs-dock';d.setAttribute('aria-label','Switch app');
d.innerHTML=[['billing','index.html','🧾 Billing'],['certificate','pages/certificate/index.html','📜 Certificates'],['staff','pages/manager/index.html','👥 Staff']]
.map(([k,h,n])=>`<a href="${root+h}"${k==app?' aria-current="page"':''}>${n}</a>`).join('');
// the staff page styles every <nav> and redraws its first one, so the dock stays last in <body>
addEventListener('DOMContentLoaded',()=>document.body.append(d))})();
