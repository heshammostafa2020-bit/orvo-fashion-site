const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
const products = [
  {id:'01',name:'The Form Hoodie',price:1450,details:'Men · Stone / Heavyweight',image:'https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=500&q=80'},
  {id:'02',name:'The Essential Tee',price:690,details:'Women · Soft white / Relaxed',image:'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=500&q=80'},
  {id:'03',name:'The Outline Tee',price:790,details:'Men · Washed black / Boxy',image:'https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&w=500&q=80'},
  {id:'04',name:'The Sunday Hoodie',price:1390,details:'Women · Oat / Relaxed fit',image:'https://images.unsplash.com/photo-1578681994506-b8f463449011?auto=format&fit=crop&w=500&q=80'},
  {id:'05',name:'The Afterhours Hoodie',price:1550,details:'Men · Midnight / Oversized',image:'https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=500&q=80'},
  {id:'06',name:'The Muse Tee',price:720,details:'Women · Cream / Easy fit',image:'https://images.unsplash.com/photo-1562157873-818bc0726f68?auto=format&fit=crop&w=500&q=80'}
];
let cart = [];
let toastTimer;
function money(amount){return 'EGP ' + amount.toLocaleString('en-US');}
function showToast(message){const toast=$('#toast');toast.textContent=message;toast.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>toast.classList.remove('show'),2600);}

// Visual identity switch: the product and content remain the same while the design language changes.
$('#themeSwitch').addEventListener('click',()=>{
  const modern=document.body.classList.toggle('theme-modern');
  document.body.classList.toggle('theme-classic',!modern);
  $('.theme-label').textContent=modern?'Modern':'Classic';
  showToast(modern?'Modern Minimal identity preview':'Classic Luxury identity preview');
});

// Mobile navigation.
$('#menuToggle').addEventListener('click',()=>$('#mainNav').classList.toggle('open'));
$$('#mainNav a').forEach(link=>link.addEventListener('click',()=>$('#mainNav').classList.remove('open')));

// Shop filters.
function filterProducts(filter){
  let shown=0;
  $$('.product-card').forEach(card=>{
    const matches=filter==='all'||card.dataset.gender===filter||card.dataset.type===filter;
    card.hidden=!matches;
    card.style.display=matches?'':'none';
    if(matches)shown++;
  });
  $('#resultCount').textContent=String(shown).padStart(2,'0')+' PIECES';
  $$('.filter-tab').forEach(btn=>btn.classList.toggle('active',btn.dataset.filter===filter));
}
$$('.filter-tab').forEach(btn=>btn.addEventListener('click',()=>filterProducts(btn.dataset.filter)));
$$('#mainNav a[data-gender]').forEach(link=>link.addEventListener('click',()=>filterProducts(link.dataset.gender)));


/* Product image zoom and product details. */
const productUI=document.createElement('div');
productUI.innerHTML=`
  <div class="orvo-modal-backdrop" id="productModalBackdrop" aria-hidden="true">
    <section class="orvo-product-modal" role="dialog" aria-modal="true" aria-label="Product details">
      <button class="orvo-modal-close" id="productModalClose" aria-label="Close">×</button>
      <div class="orvo-modal-photo"><img id="modalProductImage" alt=""></div>
      <div class="orvo-modal-info"><p class="eyebrow">ORVO ORIGINALS</p><h2 id="modalProductName"></h2><strong id="modalProductPrice"></strong><p id="modalProductDetails"></p>
        <label>SIZE<select id="modalProductSize"><option>S</option><option selected>M</option><option>L</option><option>XL</option><option>XXL</option></select></label>
        <label>COLOUR<select id="modalProductColor"><option>Black</option><option>Off-white</option><option>Stone</option><option>Grey</option><option>Navy</option></select></label>
        <button class="button button-dark" id="modalAddToBag">Add to bag <span>+</span></button>
      </div>
    </section>
  </div>
  <div class="orvo-lightbox" id="productLightbox" aria-hidden="true"><button id="lightboxClose" aria-label="Close image">×</button><img id="lightboxImage" alt="Product enlarged"></div>`;
document.body.appendChild(productUI);
let activeProduct=null;
function openProductDetails(product){
  activeProduct=product;
  $('#modalProductImage').src=product.image;
  $('#modalProductImage').alt=product.name;
  $('#modalProductName').textContent=product.name;
  $('#modalProductPrice').textContent=money(product.price);
  $('#modalProductDetails').textContent=product.details;
  const defaultColor=product.details.includes('white')?'Off-white':product.details.includes('Cream')?'Off-white':product.details.includes('Stone')?'Stone':product.details.includes('Midnight')?'Navy':'Black';
  $('#modalProductColor').value=defaultColor;
  $('#productModalBackdrop').classList.add('open');
  $('#productModalBackdrop').setAttribute('aria-hidden','false');
}
function closeProductDetails(){
  $('#productModalBackdrop').classList.remove('open');
  $('#productModalBackdrop').setAttribute('aria-hidden','true');
}
$$('.product-card').forEach(card=>{
  const product=products.find(item=>item.id===card.dataset.id);
  const image=card.querySelector('.product-image img');
  image.tabIndex=0;image.setAttribute('role','button');image.setAttribute('aria-label','Enlarge '+product.name);
  image.addEventListener('click',()=>{
    $('#lightboxImage').src=product.image;$('#productLightbox').classList.add('open');$('#productLightbox').setAttribute('aria-hidden','false');
  });
  image.addEventListener('keydown',event=>{if(event.key==='Enter'||event.key===' '){event.preventDefault();image.click();}});
  const meta=card.querySelector('.product-meta');
  meta.tabIndex=0;meta.setAttribute('role','button');meta.setAttribute('aria-label','View details for '+product.name);
  meta.addEventListener('click',()=>openProductDetails(product));
  meta.addEventListener('keydown',event=>{if(event.key==='Enter'||event.key===' '){event.preventDefault();openProductDetails(product);}});
});
$('#productModalClose').addEventListener('click',closeProductDetails);
$('#productModalBackdrop').addEventListener('click',event=>{if(event.target.id==='productModalBackdrop')closeProductDetails();});
$('#modalAddToBag').addEventListener('click',()=>{if(activeProduct){addProductToBag(activeProduct,$('#modalProductSize').value,$('#modalProductColor').value);closeProductDetails();openBag();}});
$('#lightboxClose').addEventListener('click',()=>{$('#productLightbox').classList.remove('open');$('#productLightbox').setAttribute('aria-hidden','true');});
$('#productLightbox').addEventListener('click',event=>{if(event.target.id==='productLightbox')$('#lightboxClose').click();});
document.addEventListener('keydown',event=>{if(event.key==='Escape'){$('#lightboxClose').click();closeProductDetails();}});

// Bag drawer and demo cart.
function openBag(){ $('#bagDrawer').classList.add('open');$('#drawerBackdrop').classList.add('open');$('#bagDrawer').setAttribute('aria-hidden','false'); }
function closeBag(){ $('#bagDrawer').classList.remove('open');$('#drawerBackdrop').classList.remove('open');$('#bagDrawer').setAttribute('aria-hidden','true'); }
$('#bagButton').addEventListener('click',openBag);$('#closeBag').addEventListener('click',closeBag);$('#drawerBackdrop').addEventListener('click',closeBag);
$('#continueShopping').addEventListener('click',closeBag);
function renderCart(){
  const count=cart.reduce((sum,item)=>sum+item.qty,0);const subtotal=cart.reduce((sum,item)=>sum+item.price*item.qty,0);
  $('#bagCount').textContent=count;$('#drawerCount').textContent='('+count+')';$('#bagSubtotal').textContent=money(subtotal);
  if(!cart.length){$('#bagItems').innerHTML='<div class="empty-bag">Your bag is waiting.<br><a href="#shop" id="continueShopping">Discover the collection ↗</a></div>';$('#continueShopping').addEventListener('click',closeBag);return;}
  $('#bagItems').innerHTML=cart.map(item=>`<div class="bag-item"><img class="bag-thumb" src="${item.image}" alt=""><div><h4>${item.name}</h4><p>${item.details} · Size ${item.size} · ${item.color} · Qty ${item.qty}</p></div><div><strong>${money(item.price*item.qty)}</strong><button class="remove-item" data-remove="${item.key}" aria-label="Remove ${item.name}">×</button></div></div>`).join('');
  $$('[data-remove]').forEach(btn=>btn.addEventListener('click',()=>{cart=cart.filter(item=>item.key!==btn.dataset.remove);renderCart();}));
}
function addProductToBag(product,size='M',color='Black'){
  const key=product.id+'-'+size+'-'+color;
  const existing=cart.find(item=>item.key===key);
  if(existing)existing.qty++;else cart.push({...product,key,size,color,qty:1});
  renderCart();showToast(product.name+' added to your bag');
}
$$('[data-add]').forEach(btn=>btn.addEventListener('click',()=>{const product=products.find(p=>p.id===btn.dataset.add);addProductToBag(product,'M',product.details.includes('white')?'Off-white':product.details.includes('Cream')?'Cream':product.details.includes('Stone')?'Stone':'Black');}));
$('#checkoutButton').addEventListener('click',()=>showToast('Checkout is a demo only — online payments are not connected yet.'));

// Custom order upload and the two ways to start.
$$('input[name="startMode"]').forEach(radio=>radio.addEventListener('change',()=>{
  $$('.choice-card').forEach(card=>card.classList.toggle('selected',$('input',card).checked));
  $('#uploadRow').style.display=radio.value.startsWith('Upload')?'block':'none';
}));
$('#designFile').addEventListener('change',event=>{
  const file=event.target.files[0];
  if(!file){$('#fileName').textContent='No file selected';return;}
  if(file.size>8*1024*1024){event.target.value='';$('#fileName').textContent='File is over 8 MB — choose a smaller file';showToast('Please choose a file under 8 MB');return;}
  $('#fileName').textContent=file.name;
  const image=$('#overlayImage');
  if(file.type.startsWith('image/')){image.src=URL.createObjectURL(file);image.style.display='block';$('#overlayText').style.display='none';}
  else{image.removeAttribute('src');image.style.display='none';$('#overlayText').style.display='block';}
});
$('#customForm').addEventListener('submit',event=>{
  event.preventDefault();
  const file=$('#designFile').files[0];
  const mode=$('input[name="startMode"]:checked').value;
  if(mode.startsWith('Upload')&&!file){showToast('Please upload your image or reference first');$('#designFile').focus();return;}
  const summary=[
    'ORVO CUSTOM ORDER REQUEST',
    'Name: '+$('#customerName').value.trim(),
    'Phone / WhatsApp: '+$('#customerPhone').value.trim(),
    'Product: '+$('#customProduct').value,
    'For: '+$('#customGender').value,
    'Size: '+$('#customSize').value,
    'Colour: '+$('#customColor').value,
    'Fit: '+$('#customFit').value,
    'Starting point: '+mode,
    'Reference file: '+(file?file.name:'None'),
    'Text / name: '+($('#designText').value.trim()||'Not specified'),
    'Placement: '+$('#placement').value,
    'Notes: '+($('#designNotes').value.trim()||'None')
  ].join('\n');
  const success=$('#formSuccess');
  success.innerHTML='<strong>Your request is ready.</strong><br>In the live store, this information and your attachment will be sent to the ORVO team for review. We will confirm the mockup, price and production time with you before any payment. <button type="button" class="copy-request" id="copyRequest">Copy request details ↗</button>';
  success.classList.add('show');
  $('#copyRequest').addEventListener('click',async()=>{try{await navigator.clipboard.writeText(summary);showToast('Request details copied');}catch{const blob=new Blob([summary],{type:'text/plain'});const url=URL.createObjectURL(blob);const a=document.createElement('a');a.href=url;a.download='ORVO-custom-request.txt';a.click();URL.revokeObjectURL(url);showToast('Request details downloaded');}});
  success.scrollIntoView({behavior:'smooth',block:'nearest'});
});


// Small front-of-garment preview for early customisation. This is a concept view, not a print proof.
function updatePreview(){
  const product=$('#customProduct').value;
  const colour=$('#customColor').value;
  const overlay=$('#designOverlay');
  const shape=$('#garmentShape');
  const stage=$('#previewStage');
  const isHoodie=product==='Hoodie';
  $('#hoodShape').style.display=isHoodie?'block':'none';
  $('#pocketShape').style.display=isHoodie?'block':'none';
  shape.setAttribute('d',isHoodie?'M120 75 L150 50 C162 30 177 20 200 20 C223 20 238 30 250 50 L280 75 L330 115 L294 166 L270 151 L270 365 L130 365 L130 151 L106 166 L70 115 Z':'M78 85 L128 48 C144 31 161 25 180 25 L220 25 C239 25 256 31 272 48 L322 85 L286 140 L259 125 L259 360 L141 360 L141 125 L114 140 Z');
  $('#pocketShape').setAttribute('d','M165 285 L235 285 L235 326 Q200 343 165 326 Z');
  $('#necklineShape').setAttribute('cy',isHoodie?'91':'66');
  $('#necklineShape').setAttribute('rx',isHoodie?'23':'31');
  $('#necklineShape').setAttribute('ry',isHoodie?'12':'15');
  const palette={'Black':'#171717','Off-white':'#e9e3d8','Stone':'#b9ad9b','Grey':'#8b8d8d','Navy':'#242e3d'};
  stage.classList.toggle('light-garment',['Off-white','Stone'].includes(colour));
  $('.garment-svg path, .garment-svg ellipse').forEach(shape=>{if(shape.id!=='necklineShape')shape.style.fill=palette[colour]||'#171717';});
  const text=$('#designText').value.trim();
  $('#overlayText').textContent=text||'YOUR DESIGN';
  overlay.classList.remove('left-chest','back-centre','sleeve');
  const placement=$('#placement').value;
  if(placement==='Left chest')overlay.classList.add('left-chest');
  if(placement==='Back centre')overlay.classList.add('back-centre');
  if(placement==='Sleeve')overlay.classList.add('sleeve');
}
['customProduct','customColor','designText','placement'].forEach(id=>$('#'+id).addEventListener('input',updatePreview));
updatePreview();

// Newsletter preview only; no mailing-list service is attached.
$('#newsletterForm').addEventListener('submit',event=>{event.preventDefault();$('#newsletterMessage').textContent='Thanks — newsletter signup will be connected before launch.';$('#newsletterEmail').value='';});


// Product image lightbox + product detail modal
const productLayer=document.createElement('div');
productLayer.innerHTML=`
<div class="orvo-lightbox" id="orvoLightbox" aria-hidden="true"><button type="button" id="orvoLightboxClose" aria-label="Close">×</button><img id="orvoLightboxImg" alt="Enlarged product"></div>
<div class="orvo-detail-backdrop" id="orvoDetailBackdrop" aria-hidden="true"><section class="orvo-detail-modal" role="dialog" aria-modal="true" aria-label="Product details"><button type="button" class="orvo-detail-close" id="orvoDetailClose" aria-label="Close">×</button><img id="orvoDetailImg" alt=""><div class="orvo-detail-info"><p class="eyebrow">ORVO ORIGINALS</p><h2 id="orvoDetailName"></h2><strong id="orvoDetailPrice"></strong><p id="orvoDetailDesc"></p><label>SIZE<select id="orvoDetailSize"><option>S</option><option selected>M</option><option>L</option><option>XL</option><option>XXL</option></select></label><label>COLOUR<select id="orvoDetailColor"><option>Black</option><option>Off-white</option><option>Stone</option><option>Grey</option><option>Navy</option></select></label><button type="button" class="button button-dark" id="orvoDetailAdd">Add to bag <span>+</span></button></div></section></div>`;
document.body.appendChild(productLayer);
let selectedOrvoProduct=null;
function showOrvoDetails(p){
 selectedOrvoProduct=p;
 $('#orvoDetailImg').src=p.image; $('#orvoDetailImg').alt=p.name;
 $('#orvoDetailName').textContent=p.name; $('#orvoDetailPrice').textContent=money(p.price);
 $('#orvoDetailDesc').textContent=p.details;
 $('#orvoDetailColor').value=p.details.includes('Stone')?'Stone':(p.details.includes('white')||p.details.includes('Cream')?'Off-white':p.details.includes('Midnight')?'Navy':'Black');
 $('#orvoDetailBackdrop').classList.add('open');$('#orvoDetailBackdrop').setAttribute('aria-hidden','false');
}
function hideOrvoDetails(){ $('#orvoDetailBackdrop').classList.remove('open');$('#orvoDetailBackdrop').setAttribute('aria-hidden','true');}
$$('.product-card').forEach(card=>{
 const p=products.find(item=>item.id===card.dataset.id);
 const img=card.querySelector('.product-image img');
 img.style.cursor='zoom-in';img.tabIndex=0;img.setAttribute('role','button');img.setAttribute('aria-label','Enlarge '+p.name);
 img.addEventListener('click',()=>{
  $('#orvoLightboxImg').src=p.image;$('#orvoLightboxImg').alt=p.name;
  $('#orvoLightbox').classList.add('open');$('#orvoLightbox').setAttribute('aria-hidden','false');
 });
 img.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();img.click();}});
 const info=card.querySelector('.product-meta');info.style.cursor='pointer';info.tabIndex=0;info.setAttribute('role','button');info.setAttribute('aria-label','View '+p.name+' details');
 info.addEventListener('click',()=>showOrvoDetails(p));
 info.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();showOrvoDetails(p);}});
});
$('#orvoLightboxClose').addEventListener('click',()=>{$('#orvoLightbox').classList.remove('open');$('#orvoLightbox').setAttribute('aria-hidden','true');});
$('#orvoLightbox').addEventListener('click',e=>{if(e.target.id==='orvoLightbox')$('#orvoLightboxClose').click();});
$('#orvoDetailClose').addEventListener('click',hideOrvoDetails);
$('#orvoDetailBackdrop').addEventListener('click',e=>{if(e.target.id==='orvoDetailBackdrop')hideOrvoDetails();});
$('#orvoDetailAdd').addEventListener('click',()=>{
 if(!selectedOrvoProduct)return;
 const size=$('#orvoDetailSize').value,color=$('#orvoDetailColor').value;
 const existing=cart.find(item=>item.id===selectedOrvoProduct.id&&item.size===size&&item.color===color);
 if(existing)existing.qty++;else cart.push({...selectedOrvoProduct,size,color,qty:1});
 renderCart();hideOrvoDetails();openBag();showToast(selectedOrvoProduct.name+' added to your bag');
});
document.addEventListener('keydown',e=>{if(e.key==='Escape'){$('#orvoLightboxClose').click();hideOrvoDetails();}});
