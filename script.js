const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
const products = [
  {id:'MH01',name:'The Form Hoodie',price:1450,details:'Men · Hoodie',type:'hoodie',gender:'men',image:'/assets/assets/men-hoodies/WhatsApp Image 2026-12-31 at 11.28.04 PM (1).jpeg',target:'menHoodiesGrid'},
  {id:'MH02',name:'The Afterhours Hoodie',price:1450,details:'Men · Hoodie',type:'hoodie',gender:'men',image:'/assets/assets/men-hoodies/WhatsApp Image 2026-12-31 at 11.28.04 PM (2).jpeg',target:'menHoodiesGrid'},
  {id:'MH03',name:'Men Hoodie 03',price:1450,details:'Men · Hoodie',type:'hoodie',gender:'men',image:'/assets/assets/men-hoodies/WhatsApp Image 2026-12-31 at 11.28.04 PM (3).jpeg',target:'menHoodiesGrid'},
  {id:'MH04',name:'Men Hoodie 04',price:1450,details:'Men · Hoodie',type:'hoodie',gender:'men',image:'/assets/assets/men-hoodies/WhatsApp Image 2026-12-31 at 11.28.04 PM (4).jpeg',target:'menHoodiesGrid'},
  {id:'MH05',name:'Men Hoodie 05',price:1450,details:'Men · Hoodie',type:'hoodie',gender:'men',image:'/assets/assets/men-hoodies/WhatsApp Image 2026-12-31 at 11.28.04 PM (5).jpeg',target:'menHoodiesGrid'},
  {id:'MH06',name:'Men Hoodie 06',price:1450,details:'Men · Hoodie',type:'hoodie',gender:'men',image:'/assets/assets/men-hoodies/WhatsApp Image 2026-12-31 at 11.28.04 PM (6).jpeg',target:'menHoodiesGrid'},
  {id:'MH07',name:'Men Hoodie 07',price:1450,details:'Men · Hoodie',type:'hoodie',gender:'men',image:'/assets/assets/men-hoodies/WhatsApp Image 2026-12-31 at 11.28.04 PM (7).jpeg',target:'menHoodiesGrid'},
  {id:'MH08',name:'Men Hoodie 08',price:1450,details:'Men · Hoodie',type:'hoodie',gender:'men',image:'/assets/assets/men-hoodies/WhatsApp Image 2026-12-31 at 11.28.04 PM (8).jpeg',target:'menHoodiesGrid'},
  {id:'MH09',name:'Men Hoodie 09',price:1450,details:'Men · Hoodie',type:'hoodie',gender:'men',image:'/assets/assets/men-hoodies/WhatsApp Image 2026-12-31 at 11.28.04 PM (9).jpeg',target:'menHoodiesGrid'},
  {id:'MH10',name:'Men Hoodie 10',price:1450,details:'Men · Hoodie',type:'hoodie',gender:'men',image:'/assets/assets/men-hoodies/WhatsApp Image 2026-12-31 at 11.28.04 PM (10).jpeg',target:'menHoodiesGrid'},
  {id:'MT01',name:'The Outline Tee',price:720,details:'Men · T-shirt',type:'tshirt',gender:'men',image:'/assets/men-tshirts/WhatsApp Image 2026-12-31 at 11.28.04 PM (7).jpeg',target:'menTshirtsGrid'},
  {id:'MT02',name:'Men T-shirt 02',price:720,details:'Men · T-shirt',type:'tshirt',gender:'men',image:'/assets/men-tshirts/WhatsApp Image 2026-12-31 at 11.28.04 PM (8).jpeg',target:'menTshirtsGrid'},
  {id:'MT03',name:'Men T-shirt 03',price:720,details:'Men · T-shirt',type:'tshirt',gender:'men',image:'/assets/men-tshirts/WhatsApp Image 2026-12-31 at 11.28.04 PM (9).jpeg',target:'menTshirtsGrid'},
  {id:'MT04',name:'Men T-shirt 04',price:720,details:'Men · T-shirt',type:'tshirt',gender:'men',image:'/assets/men-tshirts/WhatsApp Image 2026-12-31 at 11.28.04 PM (10).jpeg',target:'menTshirtsGrid'},
  {id:'WT01',name:'The Essential Tee',price:720,details:'Women · T-shirt',type:'tshirt',gender:'women',image:'/assets/assets/women-tshirts/WhatsApp Image 2026-12-31 at 11.28.04 PM (11).jpeg',target:'womenTshirtsGrid'},
  {id:'WT02',name:'The Muse Tee',price:720,details:'Women · T-shirt',type:'tshirt',gender:'women',image:'/assets/assets/women-tshirts/WhatsApp Image 2026-12-31 at 11.28.04 PM (12).jpeg',target:'womenTshirtsGrid'},
  {id:'WT03',name:'Women T-shirt 03',price:720,details:'Women · T-shirt',type:'tshirt',gender:'women',image:'/assets/assets/women-tshirts/WhatsApp Image 2026-12-31 at 11.28.04 PM (13).jpeg',target:'womenTshirtsGrid'},
  {id:'WT04',name:'Women T-shirt 04',price:720,details:'Women · T-shirt',type:'tshirt',gender:'women',image:'/assets/assets/women-tshirts/WhatsApp Image 2026-12-31 at 11.28.04 PM (14).jpeg',target:'womenTshirtsGrid'},
  {id:'WT05',name:'Women T-shirt 05',price:720,details:'Women · T-shirt',type:'tshirt',gender:'women',image:'/assets/assets/women-tshirts/WhatsApp Image 2026-12-31 at 11.28.04 PM (15).jpeg',target:'womenTshirtsGrid'},
  {id:'WT06',name:'Women T-shirt 06',price:720,details:'Women · T-shirt',type:'tshirt',gender:'women',image:'/assets/assets/women-tshirts/WhatsApp Image 2026-12-31 at 11.28.04 PM (16).jpeg',target:'womenTshirtsGrid'}
];
products.forEach(product=>{
  const card=document.createElement('article');
  card.className='product-card';
  card.dataset.gender=product.gender;
  card.dataset.type=product.type;
  card.dataset.id=product.id;
  card.innerHTML=`
    <div class="product-image"><img src="${product.image}" alt="${product.name}" loading="lazy"><span class="product-tag">KINFORD ORIGINALS</span><button class="quick-add" data-add="${product.id}">Add to bag <b>+</b></button></div>
    <div class="product-meta"><div><h3>${product.name}</h3><p>${product.details}</p></div><strong>${money(product.price)}</strong></div>
    <div class="product-style">${product.gender==='men'?'MEN':'WOMEN'} · ${product.type==='hoodie'?'HOODIE':'T-SHIRT'}</div>
  `;
  document.getElementById(product.target).appendChild(card);
});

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
  $$('.kinford-category-section').forEach(section=>{section.hidden=!$$('.product-card',section).some(card=>!card.hidden);});
  $$('.filter-tab').forEach(btn=>btn.classList.toggle('active',btn.dataset.filter===filter));
}
$$('.filter-tab').forEach(btn=>btn.addEventListener('click',()=>{
  filterProducts(btn.dataset.filter);
  $('#shop').scrollIntoView({behavior:'smooth',block:'start'});
}));

// Main navigation: Men and Women always open their own filtered collection.
$$('#mainNav a[data-gender]').forEach(link=>link.addEventListener('click',event=>{
  event.preventDefault();
  const gender=link.dataset.gender;
  filterProducts(gender);
  $('#shop').scrollIntoView({behavior:'smooth',block:'start'});
  if(location.hash!=='#shop') history.replaceState(null,'','#shop');
}));


/* Product image zoom and product details. */
const productUI=document.createElement('div');
productUI.innerHTML=`
  <div class="orvo-modal-backdrop" id="productModalBackdrop" aria-hidden="true">
    <section class="orvo-product-modal" role="dialog" aria-modal="true" aria-label="Product details">
      <button class="orvo-modal-close" id="productModalClose" aria-label="Close">×</button>
      <div class="orvo-modal-photo"><img id="modalProductImage" alt=""></div>
      <div class="orvo-modal-info"><p class="eyebrow">KINFORD ORIGINALS</p><h2 id="modalProductName"></h2><strong id="modalProductPrice"></strong><p id="modalProductDetails"></p>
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
let designObjectUrl=null;
$('#designFile').addEventListener('change',event=>{
  const file=event.target.files[0];
  const image=$('#overlayImage');
  if(designObjectUrl){URL.revokeObjectURL(designObjectUrl);designObjectUrl=null;}
  if(!file){$('#fileName').textContent='No file selected';image.setAttribute('visibility','hidden');return;}
  if(file.size>8*1024*1024){event.target.value='';$('#fileName').textContent='File is over 8 MB — choose a smaller file';image.setAttribute('visibility','hidden');showToast('Please choose a file under 8 MB');return;}
  $('#fileName').textContent=file.name;
  if(file.type.startsWith('image/')){
    designObjectUrl=URL.createObjectURL(file);
    image.setAttribute('href',designObjectUrl);
    image.setAttribute('visibility','visible');
    $('#overlayText').setAttribute('visibility','hidden');
  }else{
    image.removeAttribute('href');
    image.setAttribute('visibility','hidden');
    $('#overlayText').setAttribute('visibility','visible');
    showToast('PDF attached to request; image preview is available for PNG/JPG only');
  }
});
$('#customForm').addEventListener('submit',event=>{
  event.preventDefault();
  const file=$('#designFile').files[0];
  const mode=$('input[name="startMode"]:checked').value;
  if(mode.startsWith('Upload')&&!file){showToast('Please upload your image or reference first');$('#designFile').focus();return;}
  const summary=[
    'KINFORD CUSTOM ORDER REQUEST',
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
  success.innerHTML='<strong>Your request is ready.</strong><br>In the live store, this information and your attachment will be sent to the KINFORD team for review. We will confirm the mockup, price and production time with you before any payment. <button type="button" class="copy-request" id="copyRequest">Copy request details ↗</button>';
  success.classList.add('show');
  $('#copyRequest').addEventListener('click',async()=>{try{await navigator.clipboard.writeText(summary);showToast('Request details copied');}catch{const blob=new Blob([summary],{type:'text/plain'});const url=URL.createObjectURL(blob);const a=document.createElement('a');a.href=url;a.download='KINFORD-custom-request.txt';a.click();URL.revokeObjectURL(url);showToast('Request details downloaded');}});
  success.scrollIntoView({behavior:'smooth',block:'nearest'});
});


// Recolour the actual product photograph while preserving fabric texture and light artwork.
function renderReferenceColour(colour){
  const source=$('#customReferenceSource');
  const canvas=$('#customReferenceCanvas');
  const ctx=canvas.getContext('2d',{willReadFrequently:true});
  if(!source.complete||!source.naturalWidth||!ctx)return;
  const w=source.naturalWidth,h=source.naturalHeight;
  if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h;}
  ctx.clearRect(0,0,w,h);
  ctx.drawImage(source,0,0,w,h);
  const frame=ctx.getImageData(0,0,w,h);
  const pixels=frame.data;
  const maskCanvas=document.createElement('canvas');
  maskCanvas.width=w;maskCanvas.height=h;
  const maskCtx=maskCanvas.getContext('2d');
  const sx=w/1254,sy=h/1254;
  const points=[[70,392],[240,245],[300,205],[390,145],[507,105],[522,144],[560,166],[605,178],[640,181],[675,178],[720,166],[758,144],[731,105],[890,145],[1000,220],[1178,392],[1030,565],[964,532],[990,1135],[257,1135],[270,532],[220,565]];
  maskCtx.beginPath();
  points.forEach(([x,y],i)=>{const px=x*sx,py=y*sy;i?maskCtx.lineTo(px,py):maskCtx.moveTo(px,py);});
  maskCtx.closePath();maskCtx.fillStyle='#fff';maskCtx.fill();
  const mask=maskCtx.getImageData(0,0,w,h).data;
  const palette={'Black':[34,33,31],'Off-white':[232,224,210],'Stone':[185,173,155],'Grey':[126,132,134],'Navy':[38,57,78]};
  const target=palette[colour]||palette.Black;
  for(let i=0;i<pixels.length;i+=4){
    const amount=mask[i+3]/255;
    if(!amount)continue;
    const r=pixels[i],g=pixels[i+1],b=pixels[i+2];
    const luminance=.2126*r+.7152*g+.0722*b;
    if(luminance>155)continue;
    const shade=Math.max(.68,Math.min(1.16,.70+luminance/180));
    for(let channel=0;channel<3;channel++){
      const recoloured=Math.min(255,target[channel]*shade);
      pixels[i+channel]=Math.round(pixels[i+channel]*(1-amount)+recoloured*amount);
    }
  }
  ctx.putImageData(frame,0,0);
  canvas.setAttribute('aria-label','KINFORD T-shirt preview in '+colour);
}

// KINFORD garment mockup: SVG artwork stays anchored to the garment itself.
function updatePreview(){
  const product=$('#customProduct').value;
  const colour=$('#customColor').value;
  const isHoodie=product==='Hoodie';
  const shape=$('#garmentShape');
  const hood=$('#hoodShape');
  const pocket=$('#pocketShape');
  const seam=$('#hoodSeam');
  const overlayText=$('#overlayText');
  const image=$('#overlayImage');
  const palette={'Black':'#242321','Off-white':'#e9e4da','Stone':'#b9ad9d','Grey':'#85898a','Navy':'#263447'};
  const fabric=palette[colour]||palette.Black;
  renderReferenceColour(colour);
  shape.setAttribute('fill',fabric);
  hood.setAttribute('fill',fabric);
  $('#fabricOverlay').setAttribute('fill','url(#fabricShade)');
  hood.style.display=isHoodie?'block':'none';
  pocket.style.display=isHoodie?'block':'none';
  seam.style.display=isHoodie?'block':'none';
  const fit=$('#customFit').value;
  shape.setAttribute('d',fit==='Oversized'
    ? 'M150 108 Q184 82 220 82 L280 82 Q316 82 350 108 L425 153 L472 246 L399 286 L365 254 L365 445 Q250 466 135 445 L135 254 L101 286 L28 246 L75 153 Z'
    : 'M166 112 Q190 91 220 91 Q250 132 280 91 Q310 91 334 112 L414 157 L458 235 L397 273 L352 238 L352 442 Q250 462 148 442 L148 238 L103 273 L42 235 L86 157 Z');
  const detail=$('#garmentDetails');
  detail.setAttribute('stroke',colour==='Black'||colour==='Navy'?'#ffffff':'#4d4942');
  detail.setAttribute('stroke-opacity',colour==='Black'||colour==='Navy'?'.22':'.18');
  const placement=$('#placement').value;
  const positions={
    'Front centre':{x:250,y:255,w:145,h:78,tx:250,ty:255},
    'Left chest':{x:270,y:190,w:74,h:48,tx:307,ty:214},
    'Back centre':{x:250,y:250,w:150,h:90,tx:250,ty:250},
    'Sleeve':{x:375,y:218,w:65,h:42,tx:407,ty:239}
  };
  const p=positions[placement]||positions['Front centre'];
  image.setAttribute('x',p.x-p.w/2);image.setAttribute('y',p.y-p.h/2);
  image.setAttribute('width',p.w);image.setAttribute('height',p.h);
  overlayText.setAttribute('x',p.tx);overlayText.setAttribute('y',p.ty);
  overlayText.textContent=$('#designText').value.trim()||'YOUR DESIGN';
  overlayText.setAttribute('fill',colour==='Off-white'||colour==='Stone'||colour==='Grey'?'#26231f':'#f7f3eb');
  overlayText.setAttribute('font-family','DM Sans, Arial, sans-serif');
  overlayText.setAttribute('font-size',placement==='Sleeve'?'13':'17');
  overlayText.setAttribute('font-weight','700');
  overlayText.setAttribute('letter-spacing','1.2');
  const isBack=placement==='Back centre';
  $('#previewStage').classList.toggle('back-view',isBack);
  $('#previewStage').setAttribute('aria-label',isBack?'Back view concept preview':'Front view concept preview');
  if(image.getAttribute('visibility')==='visible') overlayText.setAttribute('visibility','hidden');
  else overlayText.setAttribute('visibility','visible');
}
$$('#customColorSwatches .color-swatch').forEach(button=>button.addEventListener('click',()=>{
  const value=button.dataset.color;
  $('#customColor').value=value;
  $$('#customColorSwatches .color-swatch').forEach(swatch=>{
    const selected=swatch===button;
    swatch.classList.toggle('active',selected);
    swatch.setAttribute('aria-pressed',String(selected));
  });
  updatePreview();
}));
['customProduct','customColor','customFit','designText','placement'].forEach(id=>{
  const field=$('#'+id);
  field.addEventListener('input',updatePreview);
  field.addEventListener('change',updatePreview);
});
const referenceSource=$('#customReferenceSource');
referenceSource.addEventListener('load',()=>renderReferenceColour($('#customColor').value));
if(referenceSource.complete&&referenceSource.naturalWidth)renderReferenceColour($('#customColor').value);
updatePreview();

// Newsletter preview only; no mailing-list service is attached.
$('#newsletterForm').addEventListener('submit',event=>{event.preventDefault();$('#newsletterMessage').textContent='Thanks — newsletter signup will be connected before launch.';$('#newsletterEmail').value='';});


// Product image lightbox + product detail modal
const productLayer=document.createElement('div');
productLayer.innerHTML=`
<div class="orvo-lightbox" id="orvoLightbox" aria-hidden="true"><button type="button" id="orvoLightboxClose" aria-label="Close">×</button><img id="orvoLightboxImg" alt="Enlarged product"></div>
<div class="orvo-detail-backdrop" id="orvoDetailBackdrop" aria-hidden="true"><section class="orvo-detail-modal" role="dialog" aria-modal="true" aria-label="Product details"><button type="button" class="orvo-detail-close" id="orvoDetailClose" aria-label="Close">×</button><img id="orvoDetailImg" alt=""><div class="orvo-detail-info"><p class="eyebrow">KINFORD ORIGINALS</p><h2 id="orvoDetailName"></h2><strong id="orvoDetailPrice"></strong><p id="orvoDetailDesc"></p><label>SIZE<select id="orvoDetailSize"><option>S</option><option selected>M</option><option>L</option><option>XL</option><option>XXL</option></select></label><label>COLOUR<select id="orvoDetailColor"><option>Black</option><option>Off-white</option><option>Stone</option><option>Grey</option><option>Navy</option></select></label><button type="button" class="button button-dark" id="orvoDetailAdd">Add to bag <span>+</span></button></div></section></div>`;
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
