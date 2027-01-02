const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];

// Shop WhatsApp number in international format, digits only (no +, no spaces, no dashes).
// This is the single place to change it: it feeds every wa.me link and the number shown in the UI.
const SHOP_WHATSAPP_NUMBER = '201090782822';
const SHOP_WHATSAPP_DISPLAY = '+20 109 078 2822';
const products = [
  {id:'MH01',name:'The Form Hoodie',price:1450,details:'Men · Hoodie',type:'hoodie',gender:'men',image:'/assets/assets/men-hoodies/WhatsApp Image 2026-12-31 at 11.28.04 PM (1).jpeg',target:'menHoodiesGrid'},
  {id:'MH02',name:'The Afterhours Hoodie',price:1450,details:'Men · Hoodie',type:'hoodie',gender:'men',image:'/assets/assets/men-hoodies/WhatsApp Image 2026-12-31 at 11.28.04 PM (2).jpeg',target:'menHoodiesGrid'},
  {id:'MH03',name:'The Vateversa Hoodie',price:1450,details:'Men · Hoodie',type:'hoodie',gender:'men',image:'/assets/assets/men-hoodies/WhatsApp Image 2026-12-31 at 11.28.04 PM (3).jpeg',target:'menHoodiesGrid'},
  {id:'MH04',name:'The CRTH Hoodie',price:1450,details:'Men · Hoodie',type:'hoodie',gender:'men',image:'/assets/assets/men-hoodies/WhatsApp Image 2026-12-31 at 11.28.04 PM (4).jpeg',target:'menHoodiesGrid'},
  {id:'MH05',name:'The California Hoodie',price:1450,details:'Men · Hoodie',type:'hoodie',gender:'men',image:'/assets/assets/men-hoodies/WhatsApp Image 2026-12-31 at 11.28.04 PM (5).jpeg',target:'menHoodiesGrid'},
  {id:'MH06',name:'The Sketch Hoodie',price:1450,details:'Men · Hoodie',type:'hoodie',gender:'men',image:'/assets/assets/men-hoodies/sketch-hoodie.jpg',target:'menHoodiesGrid'},
  // MH07-MH10 removed: their photos are byte-identical to the MT01-MT04 t-shirt photos,
  // so the men's hoodie grid was showing t-shirts that already exist under T-shirts.
  {id:'MT01',name:'The Outline Tee',price:720,details:'Men · T-shirt',type:'tshirt',gender:'men',image:'/assets/men-tshirts/WhatsApp Image 2026-12-31 at 11.28.04 PM (7).jpeg',target:'menTshirtsGrid'},
  {id:'MT02',name:'The Courageous Tee',price:720,details:'Men · T-shirt',type:'tshirt',gender:'men',image:'/assets/men-tshirts/WhatsApp Image 2026-12-31 at 11.28.04 PM (8).jpeg',target:'menTshirtsGrid'},
  {id:'MT03',name:'The Enthusiasm Tee',price:720,details:'Men · T-shirt',type:'tshirt',gender:'men',image:'/assets/men-tshirts/WhatsApp Image 2026-12-31 at 11.28.04 PM (9).jpeg',target:'menTshirtsGrid'},
  // MT04 goes back here once it has a clean photo: the current photo shows another retailer's
  // branding (KINGOOS hanger, SHEIN neck label), so it cannot sit on the shop page.
  {id:'WT01',name:'The Essential Tee',price:720,details:'Women · T-shirt',type:'tshirt',gender:'women',image:'/assets/assets/women-tshirts/WhatsApp Image 2026-12-31 at 11.28.04 PM (11).jpeg',target:'womenTshirtsGrid'},
  {id:'WT02',name:'The Muse Tee',price:720,details:'Women · T-shirt',type:'tshirt',gender:'women',image:'/assets/assets/women-tshirts/WhatsApp Image 2026-12-31 at 11.28.04 PM (12).jpeg',target:'womenTshirtsGrid'},
  {id:'WT03',name:'The Blessed Tee',price:720,details:'Women · T-shirt',type:'tshirt',gender:'women',image:'/assets/assets/women-tshirts/WhatsApp Image 2026-12-31 at 11.28.04 PM (13).jpeg',target:'womenTshirtsGrid'},
  {id:'WT04',name:'The Wing Tee',price:720,details:'Women · T-shirt',type:'tshirt',gender:'women',image:'/assets/assets/women-tshirts/WhatsApp Image 2026-12-31 at 11.28.04 PM (14).jpeg',target:'womenTshirtsGrid'},
  {id:'WT05',name:'The Happiness Tee',price:720,details:'Women · T-shirt',type:'tshirt',gender:'women',image:'/assets/assets/women-tshirts/WhatsApp Image 2026-12-31 at 11.28.04 PM (15).jpeg',target:'womenTshirtsGrid'},
  {id:'WT06',name:'The Bloom Tee',price:720,details:'Women · T-shirt',type:'tshirt',gender:'women',image:'/assets/assets/women-tshirts/WhatsApp Image 2026-12-31 at 11.28.04 PM (16).jpeg',target:'womenTshirtsGrid'}
];
// Product detail copy. Grounded in each product's name/print, category and the site's fabric & care block.
const productDescriptions={
  MH01:"A men's hoodie with The Form print on the front, in the 100% cotton, pre-shrunk fabric described in our fabric & care notes.",
  MH02:"A men's hoodie with The Afterhours print on the front, in our 100% cotton, pre-shrunk fabric.",
  MH03:"A men's hoodie with The Vateversa print on the front, in our 100% cotton, pre-shrunk fabric.",
  MH04:"A men's hoodie with The CRTH print on the front, in our 100% cotton, pre-shrunk fabric.",
  MH05:"A men's hoodie with The California print on the front, in our 100% cotton, pre-shrunk fabric.",
  MH06:"A men's hoodie with The Sketch print on the front, in our 100% cotton, pre-shrunk fabric.",
  MT01:"A men's T-shirt with The Outline print on the front, in the 100% cotton, pre-shrunk fabric described in our fabric & care notes.",
  MT02:"A men's T-shirt with The Courageous print on the front, in our 100% cotton, pre-shrunk fabric.",
  MT03:"A men's T-shirt with The Enthusiasm print on the front, in our 100% cotton, pre-shrunk fabric.",
  WT01:"A women's T-shirt with The Essential print on the front, in the 100% cotton, pre-shrunk fabric described in our fabric & care notes.",
  WT02:"A women's T-shirt with The Muse print on the front, in our 100% cotton, pre-shrunk fabric.",
  WT03:"A women's T-shirt with The Blessed print on the front, in our 100% cotton, pre-shrunk fabric.",
  WT04:"A women's T-shirt with The Wing print on the front, in our 100% cotton, pre-shrunk fabric.",
  WT05:"A women's T-shirt with The Happiness print on the front, in our 100% cotton, pre-shrunk fabric.",
  WT06:"A women's T-shirt with The Bloom print on the front, in our 100% cotton, pre-shrunk fabric."
};
const MODAL_COLOURS=[
  {name:'Black',hex:'#242321'},
  {name:'Off-white',hex:'#e9e4da'},
  {name:'Stone',hex:'#b9ad9d'},
  {name:'Grey',hex:'#85898a'},
  {name:'Navy',hex:'#263447'}
];
const MODAL_SIZES=['S','M','L','XL','XXL'];
let activeGalleryIndex=0;
function detailPrice(amount){
  return amount.toLocaleString('en-US',{minimumFractionDigits:2,maximumFractionDigits:2})+' EGP';
}
products.forEach(product=>{
  const card=document.createElement('article');
  card.className='product-card';
  card.dataset.gender=product.gender;
  card.dataset.type=product.type;
  card.dataset.id=product.id;
  card.innerHTML=`
    <div class="product-image"><img src="${product.image}" alt="${product.name}" loading="lazy"><span class="product-tag">KINFORD ORIGINALS</span><button class="quick-add" data-add="${product.id}">Add to bag <b>+</b></button></div>
    <div class="product-meta"><div><h3>${product.name}</h3><p>${product.details}</p></div><strong>${money(product.price)}</strong></div>
    <div class="product-style"><span>${product.gender==='men'?'MEN':'WOMEN'} · ${product.type==='hoodie'?'HOODIE':'T-SHIRT'}</span><button type="button" class="size-guide-link" data-size-guide>Size guide</button></div>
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
      <div class="pdp-media">
        <button class="pdp-main" id="modalMainButton" type="button" aria-label="Open photo viewer"><img id="modalProductImage" alt=""></button>
        <div class="pdp-thumbs" id="modalProductThumbs" aria-label="Product photos"></div>
      </div>
      <div class="pdp-info">
        <h2 class="pdp-name" id="modalProductName"></h2>
        <strong class="pdp-price" id="modalProductPrice"></strong>
        <div class="pdp-row-label pdp-row-colour"><span>COLOUR:</span><span class="pdp-color-name" id="modalProductColorName">BLACK</span></div>
        <div class="pdp-colours" id="modalProductColours" role="group" aria-label="Choose colour"></div>
        <input type="hidden" id="modalProductColor" value="Black">
        <div class="pdp-row-label"><span>SIZE</span><button type="button" class="size-guide-link" data-size-guide>Size guide</button></div>
        <div class="pdp-sizes" id="modalProductSizes" role="group" aria-label="Choose size"></div>
        <input type="hidden" id="modalProductSize" value="M">
        <p class="pdp-accent" id="modalProductAccent"></p>
        <button class="button button-dark pdp-add" id="modalAddToBag">Add to bag <span>+</span></button>
        <div class="pdp-links"><a href="#shipping-returns" id="modalShippingLink">Shipping &amp; returns</a></div>
        <div class="pdp-desc" id="modalDescriptionBlock">
          <div class="pdp-desc-head"><span class="pdp-desc-title">DESCRIPTION</span><button type="button" class="pdp-desc-toggle" id="modalDescToggle" aria-expanded="true" aria-controls="modalDescription">−</button></div>
          <p class="pdp-desc-body" id="modalDescription"></p>
        </div>
      </div>
    </section>
  </div>
  <div class="orvo-lightbox" id="productLightbox" aria-hidden="true" role="dialog" aria-modal="true" aria-label="Product photo viewer">
    <button id="lightboxClose" aria-label="Close image">×</button>
    <div class="viewer-stage" id="viewerStage"><img id="lightboxImage" alt="Product enlarged" draggable="false"></div>
    <button class="viewer-nav viewer-prev" id="viewerPrev" aria-label="Previous photo">‹</button>
    <button class="viewer-nav viewer-next" id="viewerNext" aria-label="Next photo">›</button>
    <div class="viewer-controls" id="viewerControls">
      <button type="button" id="viewerZoomOut" aria-label="Zoom out">−</button>
      <button type="button" id="viewerReset" aria-label="Reset zoom">Reset</button>
      <button type="button" id="viewerZoomIn" aria-label="Zoom in">+</button>
      <span class="viewer-count" id="viewerCount"></span>
    </div>
  </div>`;
document.body.appendChild(productUI);
let activeProduct=null;
function renderModalSizes(){
  $('#modalProductSizes').innerHTML=MODAL_SIZES.map(size=>'<button type="button" class="pdp-size" data-size="'+size+'" aria-pressed="'+(size==='M')+'">'+size+'</button>').join('');
  $$('#modalProductSizes .pdp-size').forEach(button=>button.addEventListener('click',()=>{
    $('#modalProductSize').value=button.dataset.size;
    $$('#modalProductSizes .pdp-size').forEach(item=>{
      const selected=item===button;
      item.classList.toggle('active',selected);
      item.setAttribute('aria-pressed',String(selected));
    });
  }));
  $('#modalProductSizes [data-size="M"]').classList.add('active');
  $('#modalProductSize').value='M';
}
function selectModalColour(name){
  $('#modalProductColor').value=name;
  $('#modalProductColorName').textContent=name.toUpperCase();
  $$('#modalProductColours .pdp-colour').forEach(button=>{
    const selected=button.dataset.colour===name;
    button.classList.toggle('active',selected);
    button.setAttribute('aria-pressed',String(selected));
  });
}
function renderModalColours(defaultColor){
  $('#modalProductColours').innerHTML=MODAL_COLOURS.map(colour=>'<button type="button" class="pdp-colour" data-colour="'+colour.name+'" aria-label="'+colour.name+'" aria-pressed="false"><span class="pdp-colour-dot" style="--swatch:'+colour.hex+'"></span><small>'+colour.name+'</small></button>').join('');
  $$('#modalProductColours .pdp-colour').forEach(button=>button.addEventListener('click',()=>selectModalColour(button.dataset.colour)));
  selectModalColour(defaultColor);
}
function modalGallery(product){
  return product.images&&product.images.length?product.images:[product.image];
}
function selectGalleryImage(index){
  if(!activeProduct)return;
  const images=modalGallery(activeProduct);
  activeGalleryIndex=(index+images.length)%images.length;
  $('#modalProductImage').src=images[activeGalleryIndex];
  $('#modalProductImage').alt=activeProduct.name+' photo '+(activeGalleryIndex+1);
  $$('#modalProductThumbs .pdp-thumb').forEach((thumb,i)=>{
    const selected=i===activeGalleryIndex;
    thumb.classList.toggle('active',selected);
    thumb.setAttribute('aria-current',selected?'true':'false');
  });
}
function renderModalGallery(product){
  const images=modalGallery(product);
  $('#modalProductThumbs').innerHTML=images.map((src,i)=>'<button type="button" class="pdp-thumb" data-gallery-index="'+i+'" aria-label="View photo '+(i+1)+'"><img src="'+src+'" alt="" loading="lazy"></button>').join('');
  $$('#modalProductThumbs .pdp-thumb').forEach(button=>button.addEventListener('click',()=>selectGalleryImage(Number(button.dataset.galleryIndex))));
  activeGalleryIndex=0;
  selectGalleryImage(0);
}
function setDescriptionOpen(open){
  const block=$('#modalDescriptionBlock');
  const toggle=$('#modalDescToggle');
  block.dataset.open=String(open);
  toggle.textContent=open?'−':'+';
  toggle.setAttribute('aria-expanded',String(open));
}
function openProductDetails(product){
  activeProduct=product;
  $('#modalProductName').textContent=product.name;
  $('#modalProductPrice').textContent=detailPrice(product.price);
  $('#modalProductAccent').textContent=product.details.toUpperCase();
  $('#modalDescription').textContent=productDescriptions[product.id]||'';
  renderModalGallery(product);
  renderModalSizes();
  const defaultColor=product.details.includes('white')?'Off-white':product.details.includes('Cream')?'Off-white':product.details.includes('Stone')?'Stone':product.details.includes('Midnight')?'Navy':'Black';
  renderModalColours(defaultColor);
  setDescriptionOpen(true);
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
  image.tabIndex=0;image.setAttribute('role','button');image.setAttribute('aria-label','View details for '+product.name);
  image.addEventListener('click',()=>openProductDetails(product));
  image.addEventListener('keydown',event=>{if(event.key==='Enter'||event.key===' '){event.preventDefault();image.click();}});
  const meta=card.querySelector('.product-meta');
  meta.tabIndex=0;meta.setAttribute('role','button');meta.setAttribute('aria-label','View details for '+product.name);
  meta.addEventListener('click',()=>openProductDetails(product));
  meta.addEventListener('keydown',event=>{if(event.key==='Enter'||event.key===' '){event.preventDefault();openProductDetails(product);}});
});
$('#productModalClose').addEventListener('click',closeProductDetails);
$('#productModalBackdrop').addEventListener('click',event=>{if(event.target.id==='productModalBackdrop')closeProductDetails();});
$('#modalAddToBag').addEventListener('click',()=>{if(activeProduct){addProductToBag(activeProduct,$('#modalProductSize').value,$('#modalProductColor').value);closeProductDetails();openBag();}});
$('#modalMainButton').addEventListener('click',()=>{if(activeProduct)openLightbox(activeProduct,activeGalleryIndex);});
$('#modalDescToggle').addEventListener('click',()=>{setDescriptionOpen($('#modalDescriptionBlock').dataset.open!=='true');});

// Full-screen photo viewer: pinch/drag zoom, pan, wheel zoom, prev/next.
let viewerProduct=null,viewerImages=[],viewerIndex=0;
let viewerScale=1,viewerX=0,viewerY=0,pinchStart=null,viewerClosing=false;
const viewerPointers=new Map();
function viewerClampPan(){
  const stage=$('#viewerStage');
  const maxX=stage.clientWidth*(viewerScale-1)/2;
  const maxY=stage.clientHeight*(viewerScale-1)/2;
  viewerX=Math.max(-maxX,Math.min(maxX,viewerX));
  viewerY=Math.max(-maxY,Math.min(maxY,viewerY));
}
function viewerApply(){
  viewerClampPan();
  const img=$('#lightboxImage');
  img.style.transform='translate('+viewerX+'px,'+viewerY+'px) scale('+viewerScale+')';
  img.style.opacity=viewerScale<1?String(Math.max(.2,viewerScale)):'';
  $('#viewerReset').textContent=viewerScale>1?Math.round(viewerScale*100)+'%':'Reset';
}
function viewerReset(){viewerScale=1;viewerX=0;viewerY=0;viewerApply();}
function viewerSetScale(next,cx,cy,allowBelow){
  const stage=$('#viewerStage');
  const rect=stage.getBoundingClientRect();
  const px=cx==null?rect.width/2:cx-rect.left-rect.width/2;
  const py=cy==null?rect.height/2:cy-rect.top-rect.height/2;
  const min=allowBelow?0.45:1;
  const clamped=Math.max(min,Math.min(5,next));
  const ratio=clamped/viewerScale;
  viewerX=px-(px-viewerX)*ratio;
  viewerY=py-(py-viewerY)*ratio;
  viewerScale=clamped;
  if(viewerScale===1){viewerX=0;viewerY=0;}
  viewerApply();
}
function viewerDismiss(){
  if(viewerClosing||!$('#productLightbox').classList.contains('open'))return;
  viewerClosing=true;
  const box=$('#productLightbox'),img=$('#lightboxImage');
  box.classList.add('closing');
  img.style.transform='translate('+viewerX+'px,'+viewerY+'px) scale('+(Math.min(viewerScale,1)*0.82)+')';
  img.style.opacity='0';
  setTimeout(()=>{
    box.classList.remove('closing');
    img.style.opacity='';
    viewerClosing=false;
    closeLightbox();
  },210);
}
function viewerShow(index){
  if(!viewerImages.length)return;
  viewerIndex=(index+viewerImages.length)%viewerImages.length;
  const img=$('#lightboxImage');
  img.src=viewerImages[viewerIndex];
  img.alt=(viewerProduct?viewerProduct.name:'Product')+' photo '+(viewerIndex+1);
  const multi=viewerImages.length>1;
  $('#viewerCount').textContent=multi?(viewerIndex+1)+' / '+viewerImages.length:'';
  $('#viewerPrev').hidden=!multi;
  $('#viewerNext').hidden=!multi;
  viewerReset();
}
function openLightbox(product,startIndex){
  viewerProduct=product;
  viewerImages=(product.images&&product.images.length?product.images:[product.image]);
  $('#productLightbox').classList.add('open');
  $('#productLightbox').setAttribute('aria-hidden','false');
  document.body.classList.add('viewer-open');
  viewerShow(startIndex||0);
}
function closeLightbox(){
  $('#productLightbox').classList.remove('open');
  $('#productLightbox').classList.remove('closing');
  $('#productLightbox').setAttribute('aria-hidden','true');
  document.body.classList.remove('viewer-open');
  viewerPointers.clear();pinchStart=null;viewerClosing=false;
  viewerReset();
}
$('#lightboxClose').addEventListener('click',closeLightbox);
$('#productLightbox').addEventListener('click',event=>{if(event.target.id==='productLightbox')closeLightbox();});
$('#viewerZoomIn').addEventListener('click',()=>viewerSetScale(viewerScale*1.4));
$('#viewerZoomOut').addEventListener('click',()=>{
  if(viewerScale<=1.01){viewerDismiss();return;}
  viewerSetScale(viewerScale/1.4);
});
$('#viewerReset').addEventListener('click',viewerReset);
$('#viewerPrev').addEventListener('click',()=>viewerShow(viewerIndex-1));
$('#viewerNext').addEventListener('click',()=>viewerShow(viewerIndex+1));
const viewerStage=$('#viewerStage');
viewerStage.addEventListener('pointerdown',event=>{
  if(!$('#productLightbox').classList.contains('open'))return;
  viewerStage.setPointerCapture(event.pointerId);
  viewerPointers.set(event.pointerId,{x:event.clientX,y:event.clientY});
  if(viewerPointers.size===2){
    const pts=[...viewerPointers.values()];
    pinchStart={dist:Math.hypot(pts[0].x-pts[1].x,pts[0].y-pts[1].y),scale:viewerScale};
  }
  event.preventDefault();
});
viewerStage.addEventListener('pointermove',event=>{
  if(!viewerPointers.has(event.pointerId))return;
  const prev=viewerPointers.get(event.pointerId);
  viewerPointers.set(event.pointerId,{x:event.clientX,y:event.clientY});
  if(viewerPointers.size===2&&pinchStart){
    const pts=[...viewerPointers.values()];
    const dist=Math.hypot(pts[0].x-pts[1].x,pts[0].y-pts[1].y);
    if(pinchStart.dist>0){
      const mid={x:(pts[0].x+pts[1].x)/2,y:(pts[0].y+pts[1].y)/2};
      viewerSetScale(pinchStart.scale*(dist/pinchStart.dist),mid.x,mid.y,true);
    }
  }else if(viewerPointers.size===1&&viewerScale>1){
    viewerX+=event.clientX-prev.x;
    viewerY+=event.clientY-prev.y;
    viewerApply();
  }
  event.preventDefault();
});
function viewerPointerEnd(event){
  viewerPointers.delete(event.pointerId);
  if(viewerPointers.size<2)pinchStart=null;
  if(viewerPointers.size===0&&!viewerClosing&&$('#productLightbox').classList.contains('open')){
    if(viewerScale<0.85){viewerDismiss();return;}
    if(viewerScale<1){viewerScale=1;viewerX=0;viewerY=0;viewerApply();}
  }
}
viewerStage.addEventListener('pointerup',viewerPointerEnd);
viewerStage.addEventListener('pointercancel',viewerPointerEnd);
viewerStage.addEventListener('wheel',event=>{
  if(!$('#productLightbox').classList.contains('open'))return;
  event.preventDefault();
  if(event.deltaY>0&&viewerScale<=1.01){viewerDismiss();return;}
  viewerSetScale(viewerScale*(event.deltaY<0?1.15:0.87),event.clientX,event.clientY);
},{passive:false});
viewerStage.addEventListener('dblclick',event=>{
  if(viewerScale>1)viewerReset();
  else viewerSetScale(2.5,event.clientX,event.clientY);
});
document.addEventListener('keydown',event=>{
  if(event.key==='Escape'){$('#lightboxClose').click();closeProductDetails();closeSizeGuide();}
  if($('#productLightbox').classList.contains('open')){
    if(event.key==='ArrowLeft')viewerShow(viewerIndex-1);
    if(event.key==='ArrowRight')viewerShow(viewerIndex+1);
  }
});

// Size guide panel, fabric & care and the shipping/returns section.
function openSizeGuide(){
  $('#sizeGuideBackdrop').classList.add('open');
  $('#sizeGuideBackdrop').setAttribute('aria-hidden','false');
  $('#sizeGuideClose').focus();
}
function closeSizeGuide(){
  $('#sizeGuideBackdrop').classList.remove('open');
  $('#sizeGuideBackdrop').setAttribute('aria-hidden','true');
}
document.addEventListener('click',event=>{
  if(event.target.closest('[data-size-guide]')){openSizeGuide();return;}
});
$('#sizeGuideClose').addEventListener('click',closeSizeGuide);
$('#sizeGuideBackdrop').addEventListener('click',event=>{if(event.target.id==='sizeGuideBackdrop')closeSizeGuide();});
$('#modalShippingLink').addEventListener('click',()=>{closeProductDetails();});

// Bag drawer, quantities and the WhatsApp order path.
function openBag(){ $('#bagDrawer').classList.add('open');$('#drawerBackdrop').classList.add('open');$('#bagDrawer').setAttribute('aria-hidden','false'); }
function closeBag(){ $('#bagDrawer').classList.remove('open');$('#drawerBackdrop').classList.remove('open');$('#bagDrawer').setAttribute('aria-hidden','true'); }
$('#bagButton').addEventListener('click',openBag);$('#closeBag').addEventListener('click',closeBag);$('#drawerBackdrop').addEventListener('click',closeBag);

function cartCount(){ return cart.reduce((sum,item)=>sum+item.qty,0); }
function cartSubtotal(){ return cart.reduce((sum,item)=>sum+item.price*item.qty,0); }

// The full order, written out so the shop can read it in the WhatsApp chat.
function buildOrderMessage(){
  const lines=['KINFORD ORDER',''];
  cart.forEach((item,index)=>{
    lines.push((index+1)+'. '+item.name);
    lines.push('   Size '+item.size+' · '+item.color);
    lines.push('   '+item.qty+' × '+money(item.price)+' = '+money(item.price*item.qty));
  });
  lines.push('');
  lines.push('Subtotal shown on the site: '+money(cartSubtotal()));
  lines.push('Items: '+cartCount());
  lines.push('');
  lines.push('Prices are not final. Please confirm the final price, stock, shipping and payment in this chat.');
  return lines.join('\n');
}
// whatsappLink() is shared with the custom studio below; it hoists to this scope.
function orderLink(){ return whatsappLink(buildOrderMessage()); }

function renderCart(){
  const count=cartCount(),subtotal=cartSubtotal();
  $('#bagCount').textContent=count;
  $('#drawerCount').textContent='('+count+')';
  $('#bagSubtotal').textContent=money(subtotal);
  const order=$('#orderButton');
  if(!cart.length){
    $('#bagItems').innerHTML='<div class="empty-bag">Your bag is waiting.<br><a href="#shop" id="continueShopping">Discover the collection ↗</a></div>';
    order.href='https://wa.me/'+SHOP_WHATSAPP_NUMBER;
    order.classList.add('is-disabled');
    order.setAttribute('aria-disabled','true');
    order.setAttribute('tabindex','-1');
    return;
  }
  order.href=orderLink();
  order.classList.remove('is-disabled');
  order.removeAttribute('aria-disabled');
  order.removeAttribute('tabindex');
  $('#bagItems').innerHTML=cart.map(item=>`
    <div class="bag-item">
      <img class="bag-thumb" src="${item.image}" alt="" loading="lazy">
      <div class="bag-line">
        <h4>${item.name}</h4>
        <p class="bag-variant">Size ${item.size} · ${item.color}</p>
        <div class="qty-control" role="group" aria-label="Quantity for ${item.name}">
          <button type="button" class="qty-btn" data-step="-1" data-key="${item.key}" aria-label="Decrease quantity of ${item.name}">−</button>
          <span class="qty-value">${item.qty}</span>
          <button type="button" class="qty-btn" data-step="1" data-key="${item.key}" aria-label="Increase quantity of ${item.name}">+</button>
        </div>
      </div>
      <div class="bag-line-end">
        <strong>${money(item.price*item.qty)}</strong>
        <button type="button" class="remove-item" data-remove="${item.key}" aria-label="Remove ${item.name}">Remove</button>
      </div>
    </div>`).join('');
}

function addProductToBag(product,size='M',color='Black'){
  const key=product.id+'|'+size+'|'+color;
  const existing=cart.find(item=>item.key===key);
  if(existing)existing.qty+=1;
  else cart.push({key,id:product.id,name:product.name,price:product.price,details:product.details,image:product.image,size,color,qty:1});
  renderCart();
  showToast(product.name+' (size '+size+') added to your bag');
}

function changeQty(key,step){
  const item=cart.find(line=>line.key===key);
  if(!item)return;
  item.qty+=step;
  if(item.qty<1)cart=cart.filter(line=>line!==item);
  renderCart();
}

// One delegated handler keeps every card and every bag control live, including rows rendered later.
document.addEventListener('click',event=>{
  const addButton=event.target.closest('[data-add]');
  if(addButton){
    const product=products.find(item=>item.id===addButton.dataset.add);
    if(product)addProductToBag(product,'M','Black');
    return;
  }
  const stepButton=event.target.closest('[data-step]');
  if(stepButton){changeQty(stepButton.dataset.key,Number(stepButton.dataset.step));return;}
  const removeButton=event.target.closest('[data-remove]');
  if(removeButton){cart=cart.filter(line=>line.key!==removeButton.dataset.remove);renderCart();showToast('Removed from your bag');return;}
  if(event.target.closest('#continueShopping'))closeBag();
});

renderCart();

// The newsletter has no mailing list behind it: confirm on the page, then hand the
// address to the shop on WhatsApp so the team can add it by hand.
$('#newsletterForm').addEventListener('submit',event=>{
  event.preventDefault();
  const input=$('#newsletterEmail');
  const result=$('#newsletterResult');
  const email=input.value.trim();
  result.hidden=false;
  if(!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)){
    result.innerHTML='<span class="newsletter-error">That email address does not look complete. Check it and try again.</span>';
    input.focus();
    return;
  }
  const link=whatsappLink('Hello KINFORD, please add '+email+' to the KINFORD letter.');
  result.innerHTML='<strong>Thanks — one last step.</strong> This page cannot store your address on its own. Send '+email+' to the KINFORD team on WhatsApp and we will add you to the list.'+
    '<a class="button button-dark newsletter-send" href="'+link+'" target="_blank" rel="noopener">Send my email on WhatsApp <span>↗</span></a>';
  input.value='';
});

/* ============================================================
   KINFORD CUSTOM STUDIO
   ============================================================ */

const TEE = {
  shape: 'M252 108 L348 108 L450 144 C490 158 524 190 548 236 C544 274 532 302 516 318 C486 300 462 274 450 250 C456 340 460 460 460 556 C410 570 190 570 140 556 C140 460 144 340 150 250 C138 274 114 300 84 318 C68 302 56 274 52 236 C76 190 110 158 150 144 L252 108 Z',
  neckFront: 'M254 108 C282 117 318 117 346 108 C342 164 258 164 254 108 Z',
  neckBack: 'M254 108 C282 117 318 117 346 108 C340 132 260 132 254 108 Z',
  collarFront: 'M254 108 C258 164 342 164 346 108',
  collarBack: 'M254 108 C260 132 340 132 346 108',
  collarTop: 'M254 108 C282 117 318 117 346 108',
  seams: {
    shoulderSeamL: 'M254 110 C224 118 186 130 154 146',
    shoulderSeamR: 'M346 110 C376 118 414 130 446 146',
    sleeveSeamL: 'M150 152 C143 186 145 220 150 250',
    sleeveSeamR: 'M450 152 C457 186 455 220 450 250',
    hemSeam: 'M144 540 C200 554 400 554 456 540',
    sideSeamL: 'M148 300 C142 380 142 460 144 536',
    sideSeamR: 'M452 300 C458 380 458 460 456 536'
  }
};

const HOODIE = {
  shape: 'M252 108 L348 108 C380 108 424 122 452 146 C494 160 528 176 544 202 C552 226 554 258 552 300 C548 326 534 340 518 340 C498 340 480 332 470 320 C456 296 448 274 444 254 C448 350 452 470 454 584 C404 598 196 598 146 584 C148 470 152 350 156 254 C152 274 144 296 130 320 C120 332 102 340 82 340 C66 340 52 326 48 300 C46 258 48 226 56 202 C72 176 106 160 148 146 C176 122 220 108 252 108 Z',
  neckFront: '',
  neckBack: '',
  collarFront: '',
  collarBack: '',
  collarTop: '',
  seams: {
    shoulderSeamL: '',
    shoulderSeamR: '',
    sleeveSeamL: 'M156 168 C150 200 152 230 156 254',
    sleeveSeamR: 'M444 168 C450 200 448 230 444 254',
    hemSeam: 'M150 566 C210 580 390 580 450 566',
    sideSeamL: 'M154 310 C148 390 148 480 150 562',
    sideSeamR: 'M446 310 C452 390 452 480 450 562'
  },
  pocket: 'M182 424 L418 424 L418 520 C418 532 410 538 398 538 L202 538 C190 538 182 532 182 520 Z',
  pocketTop: 'M182 424 L418 424',
  cuffL: 'M50 296 C52 318 60 332 74 338 C90 342 106 340 114 336',
  cuffR: 'M550 296 C548 318 540 332 526 338 C510 342 494 340 486 336',
  hoodFront: 'M228 136 C216 72 256 46 300 46 C344 46 384 72 372 136 C356 160 244 160 228 136 Z',
  hoodOpening: 'M256 128 C256 92 344 92 344 128 C334 158 266 158 256 128 Z',
  hoodEdge: 'M230 138 C220 78 258 52 300 52 C342 52 380 78 370 138',
  hoodBack: 'M198 214 C188 132 240 74 300 74 C360 74 412 132 402 214 C396 240 204 240 198 214 Z',
  drawstringL: 'M274 142 C268 180 270 214 266 250',
  drawstringR: 'M326 142 C332 180 330 214 334 250'
};

// Print boxes in garment coordinates. rot is in degrees, sleeve prints follow the sleeve.
const PRINT_BOXES = {
  tshirt: {
    'Front centre': {cx:300, cy:296, w:180, h:146, rot:0},
    'Left chest':   {cx:392, cy:232, w:92,  h:64,  rot:0},
    'Back centre':  {cx:300, cy:246, w:186, h:152, rot:0},
    'Sleeve':       {cx:502, cy:236, w:50,  h:64,  rot:40}
  },
  hoodie: {
    'Front centre': {cx:300, cy:300, w:180, h:130, rot:0},
    'Left chest':   {cx:394, cy:232, w:90,  h:62,  rot:0},
    'Back centre':  {cx:300, cy:268, w:186, h:150, rot:0},
    'Sleeve':       {cx:512, cy:258, w:52,  h:66,  rot:40}
  }
};

const GARMENT_COLOURS = {
  'Black':     {base:'#242321', rib:'#3a362f', ink:'#f2ebde', foldDark:'#000000', foldLight:'#ffffff', edge:'rgba(255,255,255,.14)', blend:'normal',   dark:true},
  'Off-white': {base:'#e9e4da', rib:'#f6f2e9', ink:'#23211d', foldDark:'#4a443a', foldLight:'#ffffff', edge:'rgba(60,52,40,.20)',   blend:'multiply', dark:false},
  'Stone':     {base:'#b9ad9d', rib:'#c9beae', ink:'#241f19', foldDark:'#4c4234', foldLight:'#fffaf0', edge:'rgba(60,50,36,.22)',   blend:'multiply', dark:false},
  'Grey':      {base:'#85898a', rib:'#979b9c', ink:'#1d1e1d', foldDark:'#25282a', foldLight:'#ffffff', edge:'rgba(30,32,34,.24)',   blend:'multiply', dark:false},
  'Navy':      {base:'#263447', rib:'#36475f', ink:'#f0e9dc', foldDark:'#000000', foldLight:'#c8d6ea', edge:'rgba(255,255,255,.13)', blend:'normal',   dark:true}
};

const FIT_TRANSFORMS = {
  Regular: 'translate(0 0) scale(1 1)',
  Relaxed: 'translate(300 130) scale(1.035 1.005) translate(-300 -130)',
  Oversized: 'translate(300 130) scale(1.085 1.02) translate(-300 -130)'
};

const previewStage = $('#previewStage');
const svgEl = (id) => document.getElementById(id);
let uploadedDesign = {image:null, underbase:null, name:'', isImage:false};

function currentColour(){ return GARMENT_COLOURS[$('#customColor').value] || GARMENT_COLOURS.Black; }

function paintGarment(colour){
  const c = GARMENT_COLOURS[colour] || GARMENT_COLOURS.Black;
  previewStage.style.setProperty('--garment', c.base);
  previewStage.style.setProperty('--garment-ink', c.ink);
  previewStage.style.setProperty('--garment-edge', c.edge);
  previewStage.style.setProperty('--fold-dark', c.foldDark);
  previewStage.style.setProperty('--fold-light', c.foldLight);
  previewStage.style.setProperty('--fold-dark-opacity', c.dark ? '.34' : '.26');
  previewStage.style.setProperty('--fold-light-opacity', c.dark ? '.16' : '.24');
  previewStage.style.setProperty('--fold-mid-opacity', c.dark ? '.09' : '.11');
  previewStage.style.setProperty('--wash-light', c.dark ? '.95' : '.55');
  previewStage.style.setProperty('--wash-side', c.dark ? '.9' : '1.35');
  previewStage.style.setProperty('--garment-rib', c.rib);
  previewStage.style.setProperty('--print-blend', c.blend);
}

function shapeGarment(){
  const type = $('#customProduct').value === 'Hoodie' ? 'hoodie' : 'tshirt';
  const isHoodie = type === 'hoodie';
  const placement = $('#placement').value;
  const view = placement === 'Back centre' ? 'back' : 'front';
  const g = isHoodie ? HOODIE : TEE;

  svgEl('garmentShape').setAttribute('d', g.shape);
  svgEl('garmentClipPath').setAttribute('d', g.shape);
  svgEl('garmentOutline').setAttribute('d', g.shape);
  svgEl('garmentFit').setAttribute('transform', FIT_TRANSFORMS[$('#customFit').value] || FIT_TRANSFORMS.Regular);

  // Neckline: the opening is cut out of the front, the back sits higher.
  const showNeck = !isHoodie;
  svgEl('neckParts').style.display = showNeck ? '' : 'none';
  if (showNeck) {
    svgEl('neckOpening').setAttribute('d', view === 'back' ? g.neckBack : g.neckFront);
    svgEl('collarBand').setAttribute('d', view === 'back' ? g.collarBack : g.collarFront);
    svgEl('collarTopLine').setAttribute('d', g.collarTop);
  }

  // Hoodie parts.
  svgEl('hoodieClipped').style.display = isHoodie ? '' : 'none';
  svgEl('hoodieFront').style.display = isHoodie ? '' : 'none';
  if (isHoodie) {
    svgEl('pocketShape').setAttribute('d', view === 'back' ? '' : g.pocket);
    svgEl('pocketTop').setAttribute('d', view === 'back' ? '' : g.pocketTop);
    svgEl('cuffL').setAttribute('d', g.cuffL);
    svgEl('cuffR').setAttribute('d', g.cuffR);
    svgEl('hoodShape').setAttribute('d', view === 'back' ? '' : g.hoodFront);
    svgEl('hoodOpening').setAttribute('d', view === 'back' ? '' : g.hoodOpening);
    svgEl('hoodEdge').setAttribute('d', view === 'back' ? '' : g.hoodEdge);
    svgEl('hoodBack').setAttribute('d', view === 'back' ? g.hoodBack : '');
    const strings = view === 'front';
    svgEl('drawstringL').setAttribute('d', strings ? g.drawstringL : '');
    svgEl('drawstringR').setAttribute('d', strings ? g.drawstringR : '');
  } else {
    svgEl('hoodBack').setAttribute('d', '');
  }

  Object.keys(g.seams).forEach(id => svgEl(id).setAttribute('d', g.seams[id]));
  return {type, view, isHoodie, placement};
}

function placePrint(ctx){
  const boxes = PRINT_BOXES[ctx.type];
  const box = boxes[ctx.placement] || boxes['Front centre'];
  svgEl('printLayer').setAttribute('transform', `translate(${box.cx} ${box.cy}) rotate(${box.rot})`);
  svgEl('printLayer').setAttribute('clip-path', 'url(#printClip)');
  const clip = svgEl('printClipRect');
  clip.setAttribute('x', -(box.w / 2 + 6));
  clip.setAttribute('y', -(box.h / 2 + 6));
  clip.setAttribute('width', box.w + 12);
  clip.setAttribute('height', box.h + 12);
  const overPrint = document.querySelectorAll('.fold-over-print, .fold-over-print-light');
  overPrint.forEach(el => el.setAttribute('clip-path', 'url(#printClip)'));
  return box;
}

function drawText(box){
  const text = svgEl('printText');
  const value = ($('#designText').value || '').trim();
  text.textContent = value || 'YOUR DESIGN';
  text.setAttribute('opacity', value ? '.97' : '.42');
  const base = 46;
  text.setAttribute('font-size', base);
  text.style.letterSpacing = (base * 0.11) + 'px';
  let size = base;
  const length = text.getComputedTextLength ? text.getComputedTextLength() : 0;
  if (length > box.w) size = Math.max(9, base * (box.w / length));
  const heightCap = box.h * (value ? 0.62 : 0.5);
  if (size > heightCap) size = heightCap;
  text.setAttribute('font-size', size.toFixed(1));
  text.style.letterSpacing = (size * 0.11).toFixed(2) + 'px';
  text.setAttribute('visibility', 'visible');
  svgEl('printImage').setAttribute('visibility', 'hidden');
  svgEl('printUnderbase').setAttribute('visibility', 'hidden');
}

function drawImage(box, colour){
  const image = svgEl('printImage');
  const underbase = svgEl('printUnderbase');
  if (!uploadedDesign.image) {
    image.setAttribute('visibility', 'hidden');
    underbase.setAttribute('visibility', 'hidden');
    return false;
  }
  const x = -box.w / 2, y = -box.h / 2;
  image.setAttribute('href', uploadedDesign.image);
  image.setAttribute('x', x); image.setAttribute('y', y);
  image.setAttribute('width', box.w); image.setAttribute('height', box.h);
  image.setAttribute('visibility', 'visible');
  if (uploadedDesign.underbase && colour.dark) {
    underbase.setAttribute('href', uploadedDesign.underbase);
    underbase.setAttribute('x', x); underbase.setAttribute('y', y);
    underbase.setAttribute('width', box.w); underbase.setAttribute('height', box.h);
    underbase.setAttribute('visibility', 'visible');
    underbase.setAttribute('opacity', '0.92');
  } else {
    underbase.setAttribute('visibility', 'hidden');
  }
  svgEl('printText').setAttribute('visibility', 'hidden');
  return true;
}

function updatePreview(){
  const colourName = $('#customColor').value;
  const colour = currentColour();
  paintGarment(colourName);
  const ctx = shapeGarment();
  const box = placePrint(ctx);
  const hasImage = drawImage(box, colour);
  if (!hasImage) drawText(box);
  if (typeof renderReferenceColour === 'function') renderReferenceColour(colourName);
  previewStage.classList.toggle('back-view', ctx.view === 'back');
  svgEl('previewBadge').textContent = ctx.view === 'back' ? 'BACK VIEW' : 'FRONT VIEW';
  const caption = $('#previewCaption');
  if (caption) {
    caption.innerHTML = [
      `<b>${$('#customProduct').value}</b>`,
      `<span>/</span><b>${colourName}</b>`,
      `<span>/</span><b>${$('#customFit').value}</b>`,
      `<span>/</span><b>${ctx.placement}</b>`
    ].join('');
  }
  previewStage.setAttribute('aria-label', `${ctx.view === 'back' ? 'Back' : 'Front'} view of a ${colourName.toLowerCase()} ${ctx.isHoodie ? 'hoodie' : 't-shirt'}, ${ctx.placement.toLowerCase()} placement`);
}

/* Turn an uploaded reference into print-ready layers: the artwork with a white
   background knocked out, plus a white underbase so dark artwork stays visible
   on dark garments, the way a real screen print is built. */
function prepareDesign(file){
  return new Promise(resolve => {
    if (!file || !file.type.startsWith('image/')) { resolve(null); return; }
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      const max = 1200;
      const scale = Math.min(1, max / Math.max(img.naturalWidth, img.naturalHeight));
      const w = Math.max(1, Math.round(img.naturalWidth * scale));
      const h = Math.max(1, Math.round(img.naturalHeight * scale));
      const canvas = document.createElement('canvas');
      canvas.width = w; canvas.height = h;
      const ctx = canvas.getContext('2d');
      ctx.drawImage(img, 0, 0, w, h);
      const frame = ctx.getImageData(0, 0, w, h);
      const px = frame.data;
      // Only knock out a background when the corners are white, so photos stay intact.
      const corner = (x, y) => { const i = (y * w + x) * 4; return Math.min(px[i], px[i + 1], px[i + 2]); };
      const corners = [corner(1,1), corner(w-2,1), corner(1,h-2), corner(w-2,h-2)];
      const whiteBackground = corners.every(v => v > 238);
      if (whiteBackground) {
        for (let i = 0; i < px.length; i += 4) {
          const min = Math.min(px[i], px[i + 1], px[i + 2]);
          const keep = Math.max(0, Math.min(1, (246 - min) / 26));
          if (keep < 1) px[i + 3] = Math.round(px[i + 3] * keep);
        }
        ctx.putImageData(frame, 0, 0);
      }
      const main = canvas.toDataURL('image/png');
      // White underbase silhouette, slightly softened.
      const base = document.createElement('canvas');
      base.width = w; base.height = h;
      const bctx = base.getContext('2d');
      bctx.drawImage(canvas, 0, 0);
      bctx.globalCompositeOperation = 'source-in';
      bctx.fillStyle = '#ffffff';
      bctx.fillRect(0, 0, w, h);
      const underbase = base.toDataURL('image/png');
      URL.revokeObjectURL(url);
      resolve({image: main, underbase, isImage: true});
    };
    img.onerror = () => { URL.revokeObjectURL(url); resolve(null); };
    img.src = url;
  });
}

/* ---------- Upload and the two ways to start ---------- */
$$('input[name="startMode"]').forEach(radio=>radio.addEventListener('change',()=>{
  $$('.choice-card').forEach(card=>card.classList.toggle('selected',$('input',card).checked));
  $('#uploadRow').style.display=radio.value.startsWith('Upload')?'block':'none';
  updateAttachHint();
}));

$('#designFile').addEventListener('change',async event=>{
  const file=event.target.files[0];
  if(!file){
    uploadedDesign={image:null,underbase:null,name:'',isImage:false};
    $('#fileName').textContent='No file selected';
    updateAttachHint();
    updatePreview();
    return;
  }
  if(file.size>8*1024*1024){
    event.target.value='';
    $('#fileName').textContent='File is over 8 MB, choose a smaller file';
    uploadedDesign={image:null,underbase:null,name:'',isImage:false};
    updateAttachHint();
    updatePreview();
    showToast('Please choose a file under 8 MB');
    return;
  }
  $('#fileName').textContent=file.name;
  if(file.type.startsWith('image/')){
    const prepared=await prepareDesign(file);
    uploadedDesign=prepared
      ? {...prepared,name:file.name}
      : {image:null,underbase:null,name:file.name,isImage:false};
  }else{
    uploadedDesign={image:null,underbase:null,name:file.name,isImage:false};
    showToast('PDF attached to the request; the preview is available for PNG and JPG only');
  }
  updateAttachHint();
  updatePreview();
});

function updateAttachHint(){
  const hint=$('#attachHint');
  if(!hint)return;
  const file=$('#designFile').files[0];
  const mode=$('input[name="startMode"]:checked').value;
  const show=!!file&&mode.startsWith('Upload');
  hint.hidden=!show;
  if(show){
    hint.textContent='WhatsApp links cannot carry files, so attach “'+file.name+'” in the chat after you send.';
  }
}

/* ---------- Step indicator ---------- */
const stepButtons=$$('.custom-steps .step');
let reachedStep=1;
let currentStep=1;

function renderSteps(allDone=false){
  stepButtons.forEach((btn,index)=>{
    const n=index+1;
    const done=allDone||n<currentStep;
    btn.classList.toggle('active',n===currentStep&&!allDone);
    btn.classList.toggle('done',done);
    btn.classList.toggle('reached',n>currentStep&&n<=reachedStep);
    btn.disabled=n>reachedStep;
    if(n===currentStep&&!allDone){btn.setAttribute('aria-current','step');}else{btn.removeAttribute('aria-current');}
  });
}

function goToStep(n,focus=true){
  const panel=$('#stepPanel'+n);
  if(!panel)return;
  currentStep=n;
  reachedStep=Math.max(reachedStep,n);
  renderSteps();
  panel.scrollIntoView({behavior:'smooth',block:'center'});
  if(focus){
    const field=panel.querySelector('input:not([type=file]):not([type=radio]):not([type=hidden]),select,textarea,.color-swatch');
    if(field)window.setTimeout(()=>field.focus({preventScroll:true}),260);
  }
}

stepButtons.forEach((btn,index)=>{
  btn.addEventListener('click',()=>{
    const n=index+1;
    if(n>reachedStep)return;
    goToStep(n);
  });
});

$('#customForm').addEventListener('focusin',event=>{
  const panel=event.target.closest('.step-panel');
  if(!panel)return;
  const n=Number(panel.dataset.step);
  if(n===currentStep&&n<=reachedStep)return;
  currentStep=n;
  reachedStep=Math.max(reachedStep,n);
  renderSteps();
});

/* ---------- Validation and the WhatsApp hand-off ---------- */
function setFieldError(id,message){
  const field=$('#'+id);
  if(!field)return;
  const row=field.closest('.form-row')||field.closest('label');
  if(!row)return;
  let error=row.querySelector('.field-error');
  if(!error){error=document.createElement('span');error.className='field-error';row.appendChild(error);}
  error.textContent=message;
  row.classList.add('has-error');
  field.setAttribute('aria-invalid','true');
}

function clearFieldError(id){
  const field=$('#'+id);
  if(!field)return;
  const row=field.closest('.form-row')||field.closest('label');
  if(!row)return;
  row.classList.remove('has-error');
  field.removeAttribute('aria-invalid');
}

function validateRequest(){
  ['customerName','customerPhone','designFile'].forEach(clearFieldError);
  const mode=$('input[name="startMode"]:checked').value;
  const file=$('#designFile').files[0];
  const name=$('#customerName').value.trim();
  const phone=$('#customerPhone').value.trim();
  const digits=phone.replace(/[^0-9]/g,'');
  let firstInvalid=null;

  if(name.length<2){
    setFieldError('customerName','Please add your name so we know who the request is for.');
    firstInvalid=firstInvalid||$('#customerName');
  }
  if(digits.length<8||digits.length>15){
    setFieldError('customerPhone','Add a phone or WhatsApp number we can reply to.');
    firstInvalid=firstInvalid||$('#customerPhone');
  }
  if(mode.startsWith('Upload')&&!file){
    setFieldError('designFile','Add your reference image, or choose “Build my design”.');
    firstInvalid=firstInvalid||$('#designFile');
  }
  if(firstInvalid){
    const panel=firstInvalid.closest('.step-panel');
    if(panel){currentStep=Number(panel.dataset.step);reachedStep=Math.max(reachedStep,currentStep);renderSteps();}
    firstInvalid.focus({preventScroll:false});
    firstInvalid.scrollIntoView({behavior:'smooth',block:'center'});
    return null;
  }
  return {
    name, phone,
    product:$('#customProduct').value,
    gender:$('#customGender').value,
    size:$('#customSize').value,
    colour:$('#customColor').value,
    fit:$('#customFit').value,
    mode, file,
    text:$('#designText').value.trim(),
    placement:$('#placement').value,
    notes:$('#designNotes').value.trim()
  };
}

function buildRequestMessage(r){
  const fileNote=r.file
    ? 'Reference file: '+r.file.name+'\nPlease attach my reference image ('+r.file.name+') to this chat. A WhatsApp link cannot carry files.'
    : 'Reference file: none';
  return [
    'KINFORD CUSTOM ORDER REQUEST',
    '',
    'Product: '+r.product,
    'For: '+r.gender,
    'Size: '+r.size,
    'Colour: '+r.colour,
    'Fit: '+r.fit,
    'Starting point: '+r.mode,
    'Text / name on the piece: '+(r.text||'Not specified'),
    'Placement: '+r.placement,
    fileNote,
    'Notes: '+(r.notes||'None'),
    '',
    'Name: '+r.name,
    'Phone / WhatsApp: '+r.phone
  ].join('\n');
}

function whatsappLink(message){
  return 'https://wa.me/'+SHOP_WHATSAPP_NUMBER+'?text='+encodeURIComponent(message);
}

// Any new panel link marked data-whatsapp-link uses the shared number constant.
$$('[data-whatsapp-link]').forEach(link=>{
  link.href=whatsappLink(link.dataset.whatsappMessage||'Hello KINFORD, I would like to ask about an order.');
});

async function copyText(text){
  try{
    await navigator.clipboard.writeText(text);
    return true;
  }catch(error){
    const area=document.createElement('textarea');
    area.value=text;
    area.setAttribute('readonly','');
    area.style.position='fixed';
    area.style.top='-1000px';
    document.body.appendChild(area);
    area.select();
    let ok=false;
    try{ok=document.execCommand('copy');}catch(copyError){ok=false;}
    document.body.removeChild(area);
    return ok;
  }
}

$('#customForm').addEventListener('submit',event=>{
  event.preventDefault();
  const request=validateRequest();
  if(!request)return;
  const message=buildRequestMessage(request);
  const link=whatsappLink(message);
  const opened=window.open(link,'_blank','noopener');
  if(!opened)showToast('Allow pop-ups, or open WhatsApp with the button below');

  const fileLine=request.file
    ? 'Attach <b>'+request.file.name.replace(/[<>&]/g,'')+'</b> in the WhatsApp chat. A link cannot carry the file, so nothing is sent until you add it there.'
    : 'Your details are filled in. Nothing has been sent yet, send the message in WhatsApp to reach us.';
  const success=$('#formSuccess');
  success.innerHTML='<strong>Your request is ready in WhatsApp.</strong><br>'+fileLine+
    '<div class="success-actions"><a class="button button-dark" href="'+link+'" target="_blank" rel="noopener">Open WhatsApp <span>↗</span></a>'+
    '<button type="button" class="button ghost-button" id="copyRequest">Copy details <span>↗</span></button></div>'+
    '<div class="success-fallback">WhatsApp did not open? Copy the details and send them to '+SHOP_WHATSAPP_DISPLAY+'.</div>';
  success.classList.add('show');
  $('#copyRequest').addEventListener('click',async()=>{
    const copied=await copyText(message);
    showToast(copied?'Request details copied':'Copy is blocked in this browser, select the text to copy it');
  });
  currentStep=3;
  reachedStep=3;
  renderSteps(true);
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
['customProduct','customColor','customFit','designText','placement','customGender','customSize'].forEach(id=>{
  const field=$('#'+id);
  if(!field)return;
  field.addEventListener('input',updatePreview);
  field.addEventListener('change',updatePreview);
});

const referenceSource=$('#customReferenceSource');
referenceSource.addEventListener('load',()=>renderReferenceColour($('#customColor').value));
if(referenceSource.complete&&referenceSource.naturalWidth)renderReferenceColour($('#customColor').value);

renderSteps();
updateAttachHint();
updatePreview();

