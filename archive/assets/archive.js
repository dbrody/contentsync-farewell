// Menu and picture toggles from the original pages, without jQuery.
document.querySelectorAll('.navitems-expander .navitem').forEach(e=>e.addEventListener('click',()=>document.querySelector('.nav-expandable').classList.add('active')));
document.querySelectorAll('.nav-expandable-close').forEach(e=>e.addEventListener('click',()=>document.querySelector('.nav-expandable').classList.remove('active')));
for(const group of [['sketch','adobexd'],['google','microsoft']]){
  const names=group.filter(n=>document.getElementById('toggle-'+n+'-gif'));
  const show=name=>names.forEach(n=>{
    document.getElementById('toggle-'+n+'-gif').classList.toggle('active',n===name);
    const gif=document.getElementById(n+'-gif');if(gif)gif.style.display=n===name?'':'none';
  });
  names.forEach(n=>document.getElementById('toggle-'+n+'-gif').addEventListener('click',()=>show(n)));
  if(names.length)show(names[0]);
}
