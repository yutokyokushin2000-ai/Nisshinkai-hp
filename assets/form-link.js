function formURL(value){
 try{
  const u=new URL(value);
  if(u.protocol!=="https:"||u.username||u.password||u.port) return "";
  if(u.hostname==="forms.gle" && /^\/[\w-]+\/?$/.test(u.pathname))return u.href;
  if(u.hostname==="docs.google.com"&&/^\/forms\/(?:u\/\d+\/)?d\/(?:e\/)?[\w-]+\/viewform\/?$/.test(u.pathname))return u.href;
 }catch(e){}
 return "";
}
(function(){
 const url=formURL(window.NISSHINKAI_FORM||"");
 const panel=document.getElementById("apply-panel");
 if(!url||!panel)return;
 const link=document.createElement('a');
 link.className='btn btn-primary';link.id="open-form";
 link.href=url;link.target="_blank";link.rel="noopener noreferrer";
 link.textContent="Googleフォームで申し込む";
 const msg=document.createElement('p');msg.style.marginBottom="1.25em";
 msg.textContent="資料請求、無料相談会、無料学習診断から、ご希望の内容をお選びください。";
 const small=document.createElement('p');small.className="form-note";small.style.marginTop="1em";
 small.textContent="別のタブで開きます。ご入力いただいた情報は資料送付とご相談への対応に使用します。";
 panel.replaceChildren(msg,link,small);
 document.getElementById("contact-note").textContent="相談日程は受付後に個別にご案内します。";
})();
