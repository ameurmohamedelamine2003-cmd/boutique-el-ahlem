"use client";
import { useEffect, useMemo, useState } from "react";
import { createClient } from "@/lib/supabase/client";

type Product = { id:string; name:string; description:string|null; price:number|null; image_url:string|null; category:string|null; sizes:string[]|null; colors:string[]|null; is_available:boolean };
const wa = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "213557790288";
const copy = {
 fr:{home:"Accueil",shop:"Boutique",story:"Notre univers",contact:"Contact",eyebrow:"L’ÉLÉGANCE AU FÉMININ",headline:"L’élégance qui raconte votre histoire",intro:"Des pièces choisies avec soin, entre charme traditionnel et style contemporain.",discover:"DÉCOUVRIR LA COLLECTION",collection:"La collection",sub:"Découvrez les pièces disponibles en boutique.",empty:"La collection arrive bientôt. Revenez nous rendre visite.",size:"Taille",color:"Couleur",choose:"Choisir",order:"Commander sur WhatsApp",unavailable:"Indisponible",about:"L’élégance, dans chaque détail",aboutText:"Bienvenue chez Boutique el AHLEM. Explorez notre sélection et contactez-nous directement pour toute question ou commande.",contactText:"Une question ? Nous sommes à votre écoute.",footer:"Tous droits réservés."},
 en:{home:"Home",shop:"Shop",story:"Our story",contact:"Contact",eyebrow:"ELEGANCE, REDEFINED",headline:"Elegance that tells your story",intro:"Carefully selected pieces blending timeless tradition with contemporary style.",discover:"DISCOVER THE COLLECTION",collection:"The collection",sub:"Explore the pieces available in store.",empty:"Our collection is coming soon. Please visit us again.",size:"Size",color:"Color",choose:"Choose",order:"Order on WhatsApp",unavailable:"Unavailable",about:"Elegance in every detail",aboutText:"Welcome to Boutique el AHLEM. Explore our selection and contact us directly with any question or order.",contactText:"Have a question? We are here to help.",footer:"All rights reserved."},
 ar:{home:"الرئيسية",shop:"المتجر",story:"قصتنا",contact:"اتصل بنا",eyebrow:"الأناقة تبدأ من هنا",headline:"أناقة تروي حكايتكِ",intro:"قطع مختارة بعناية تجمع بين سحر الأصالة وروح الأناقة العصرية.",discover:"اكتشفي التشكيلة",collection:"تشكيلتنا",sub:"اكتشفي القطع المتوفرة في البوتيك.",empty:"ستُضاف التشكيلة قريباً. عودي لزيارتنا.",size:"المقاس",color:"اللون",choose:"اختاري",order:"اطلبي عبر واتساب",unavailable:"غير متوفر",about:"الأناقة في كل التفاصيل",aboutText:"مرحباً بكِ في بوتيك الأحلام. اكتشفي تشكيلتنا وتواصلي معنا مباشرة لأي استفسار أو طلب.",contactText:"لديكِ سؤال؟ نحن هنا لمساعدتكِ.",footer:"جميع الحقوق محفوظة."}
};
export default function Home(){
 const supabase=useMemo(()=>createClient(),[]);
 const [items,setItems]=useState<Product[]>([]);
 const [lang,setLang]=useState<"fr"|"en"|"ar">("fr");
 const [sizes,setSizes]=useState<Record<string,string>>({});
 const [colors,setColors]=useState<Record<string,string>>({});
 const t=copy[lang];
 useEffect(()=>{document.documentElement.lang=lang;document.documentElement.dir=lang==="ar"?"rtl":"ltr";},[lang]);
 useEffect(()=>{supabase.from("products").select("*").eq("is_available",true).order("created_at",{ascending:false}).then(({data})=>setItems((data||[]) as Product[]));},[supabase]);
 function order(p:Product){
  const msg=[`Bonjour Boutique el AHLEM, je souhaite commander : ${p.name}`,p.price!=null?`Prix affiché : ${p.price} DZD`:"",sizes[p.id]?`Taille : ${sizes[p.id]}`:"",colors[p.id]?`Couleur : ${colors[p.id]}`:"","Merci de confirmer la disponibilité."].filter(Boolean).join("\n");
  window.open(`https://wa.me/${wa}?text=${encodeURIComponent(msg)}`,"_blank","noopener,noreferrer");
 }
 return <main>
  <header className="top"><a className="brand" href="#">EL AHLEM<span>.</span></a><nav><a href="#home">{t.home}</a><a href="#products">{t.shop}</a><a href="#story">{t.story}</a><a href="#contact">{t.contact}</a></nav><select aria-label="Language" value={lang} onChange={e=>setLang(e.target.value as "fr"|"en"|"ar")}><option value="fr">FR</option><option value="en">EN</option><option value="ar">AR</option></select></header>
  <section className="hero" id="home"><div className="heroShade"/><div className="heroText"><small>{t.eyebrow}</small><h1>{lang==="ar"?"بوتيك الأحلام":"Boutique el AHLEM"}</h1><p>{t.headline}</p><a className="goldButton" href="#products">{t.discover}</a></div><div className="heroBottom">ELEGANCE · STYLE · YOU</div></section>
  <section className="intro"><small>EL AHLEM COLLECTION</small><h2>{t.collection}</h2><p>{t.intro}</p></section>
  <section className="products" id="products"><div className="sectionHead"><h2>{t.collection}</h2><p>{t.sub}</p></div>
   {items.length===0?<div className="empty">{t.empty}</div>:<div className="grid">{items.map(p=><article className="product" key={p.id}>{p.image_url?<img src={p.image_url} alt={p.name}/>:<div className="placeholder">EL AHLEM</div>}<div className="productInfo"><h3>{p.name}</h3>{p.description&&<p>{p.description}</p>}<strong>{p.price!=null?`${p.price.toLocaleString()} DZD`:""}</strong>
   {!!p.sizes?.length&&<label>{t.size}<select value={sizes[p.id]||""} onChange={e=>setSizes(v=>({...v,[p.id]:e.target.value}))}><option value="">{t.choose}</option>{p.sizes.map(s=><option key={s}>{s}</option>)}</select></label>}
   {!!p.colors?.length&&<label>{t.color}<select value={colors[p.id]||""} onChange={e=>setColors(v=>({...v,[p.id]:e.target.value}))}><option value="">{t.choose}</option>{p.colors.map(c=><option key={c}>{c}</option>)}</select></label>}
   <button onClick={()=>order(p)}>{t.order}</button></div></article>)}</div>}
  </section>
  <section className="story" id="story"><div><small>OUR PHILOSOPHY</small><h2>{t.about}</h2><p>{t.aboutText}</p></div><div className="storyMark">AHLEM</div></section>
  <section className="contact" id="contact"><h2>{t.contact}</h2><p>{t.contactText}</p><a className="goldButton" href={`https://wa.me/${wa}`} target="_blank" rel="noreferrer">WhatsApp · 0557 79 02 88</a></section>
  <footer>© {new Date().getFullYear()} Boutique el AHLEM · {t.footer}</footer>
 </main>
}
