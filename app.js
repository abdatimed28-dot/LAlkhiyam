/* ============================================================
   الخيام — Alkhiyam App
   ملف التطبيق الرئيسي (مستخرج من index.html ومنظّم)
   الأقسام: الأدوات المساعدة ▸ الحالة ▸ الواجهات ▸ التفاعلات ▸
             الطبقات العائمة ▸ القصص ▸ Reels ▸ التهيئة
   ============================================================ */
(function(){
'use strict';

const $=s=>document.querySelector(s);
const esc=t=>String(t).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const safeSrc=value=>{const src=String(value||'').trim();return /^(https?:\/\/|blob:|data:(?:image|video|audio)\/[a-z0-9.+-]+(?:;[a-z0-9=.+-]+)*;base64,)/i.test(src)?src:''};
const safeImageSrc=value=>{const src=String(value||'').trim();return /^(assets\/avatars\/[a-z0-9_-]+\.webp|https?:\/\/|blob:|data:image\/[a-z0-9.+-]+(?:;[a-z0-9=.+-]+)*;base64,)/i.test(src)?src:''};
const safeVideoSrc=value=>{const src=String(value||'').trim();return /^(https?:\/\/|blob:|data:video\/[a-z0-9.+-]+(?:;[a-z0-9=.+-]+)*;base64,)/i.test(src)?src:''};
const storyIsActive=item=>!item||!Number(item.createdAt)||Date.now()-Number(item.createdAt)<86400000;
const postMatchesPreferences=post=>{const body=String(post&&post.t||'').toLocaleLowerCase();return !(S.notInterests||[]).some(term=>String(term||'').trim()&&body.includes(String(term).toLocaleLowerCase()))};
const tag=t=>esc(t).replace(/#([\p{L}\d_]+)/gu,'<b class="ht">#$1</b>');
const P={home:'M3 11l9-8 9 8M5 10v10h14V10',users:'M16 20v-1a4 4 0 00-4-4H8a4 4 0 00-4 4v1M10 11a3.5 3.5 0 100-7 3.5 3.5 0 000 7M20 20v-1a4 4 0 00-3-3.9M16 4.2a3.5 3.5 0 010 6.6',chat:'M21 12a8 8 0 01-11.6 7.1L4 20l1-4.6A8 8 0 1121 12z',bell:'M6 9a6 6 0 1112 0c0 6 2 7 2 7H4s2-1 2-7M10 20a2 2 0 004 0',user:'M20 21v-1a5 5 0 00-5-5H9a5 5 0 00-5 5v1M12 11a4 4 0 100-8 4 4 0 000 8',search:'M11 18a7 7 0 100-14 7 7 0 000 14M21 21l-4.5-4.5',moon:'M20 14.5A8 8 0 019.5 4 8 8 0 1020 14.5z',sun:'M12 16a4 4 0 100-8 4 4 0 000 8M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4',heart:'M12 20s-7-4.4-9-9a5 5 0 019-3 5 5 0 019 3c-2 4.6-9 9-9 9z',share:'M4 12v7h16v-7M12 3v12M7.5 7.5L12 3l4.5 4.5',bm:'M6 3h12v18l-6-4-6 4z',trash:'M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13',image:'M3 5h18v14H3zM3 16l5-5 4 4 3-3 6 6',globe:'M12 21a9 9 0 100-18 9 9 0 000 18M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18',leaf:'M5 19C5 9 11 4 20 4c0 9-5 15-15 15zM5 19c3-5 6-8 10-10',plus:'M12 5v14M5 12h14',video:'M4 5h11a2 2 0 012 2v10a2 2 0 01-2 2H4a2 2 0 01-2-2V7a2 2 0 012-2M17 10l5-3v10l-5-3',bag:'M4 8h16l1 13H3L4 8M9 8V6a3 3 0 016 0v2',menu:'M4 6h16M4 12h16M4 18h16',group:'M16 20v-1a4 4 0 00-4-4H8a4 4 0 00-4 4v1M10 11a3.5 3.5 0 100-7 3.5 3.5 0 000 7M17 8h4M19 6v4',calendar:'M4 5h16v16H4zM8 3v4M16 3v4M4 10h16',star:'M12 3l2.7 5.5 6.1.9-4.4 4.3 1 6.1-5.4-2.9-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z',settings:'M12 8a4 4 0 100 8 4 4 0 000-8M19.4 15a1.7 1.7 0 00.3 1.9l.1.1-1.8 3.1-.2-.1a1.7 1.7 0 00-1.8.2l-.2.1h-3.6l-.1-.2a1.7 1.7 0 00-1.8-.2l-.2.1-1.8-3.1.1-.1a1.7 1.7 0 00.3-1.9l-.1-.2v-3.6l.2-.1a1.7 1.7 0 00.2-1.8l-.1-.2 3.1-1.8.1.1a1.7 1.7 0 001.9.3l.2-.1h3.6l.1.2a1.7 1.7 0 001.8.2l.2-.1 1.8 3.1-.1.1a1.7 1.7 0 00-.3 1.9l.1.2v3.6z',mic:'M12 18a4 4 0 004-4V6a4 4 0 00-8 0v8a4 4 0 004 4zM19 10v4a7 7 0 01-14 0v-4M12 21v-3M8 21h8'};
Object.assign(P,{
 'map-pin':'M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 0116 0zM12 7.5a2.5 2.5 0 100 5 2.5 2.5 0 000-5z',
 'chevron-right':'M9 6l6 6-6 6',
 'chevron-left':'M15 6l-6 6 6 6',
 'message-circle':'M7.9 20A9 9 0 104 16.1L2 22z',
 'bookmark':'M19 21l-7-5-7 5V5a2 2 0 012-2h10a2 2 0 012 2z',
 'send':'M22 2L11 13M22 2l-7 20-4-9-9-4z',
 'volume-2':'M11 5L6 9H2v6h4l5 4zM15.5 8.5a5 5 0 010 7M19 5a9 9 0 010 14',
 'volume-x':'M11 5L6 9H2v6h4l5 4zM22 9l-6 6M16 9l6 6',
 'lock':'M5 11h14v10H5zM8 11V7a4 4 0 018 0v4',
 'list':'M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01',
 'clock':'M12 7v5l3 2M12 3a9 9 0 100 18 9 9 0 000-18z',
 'camera':'M14.5 4h-5L7 7H4a2 2 0 00-2 2v9a2 2 0 002 2h16a2 2 0 002-2V9a2 2 0 00-2-2h-3zM12 11a3.5 3.5 0 100 7 3.5 3.5 0 000-7z',
 'edit':'M12 20h9M16.5 3.5a2.1 2.1 0 013 3L7 19l-4 1 1-4z',
 'eye':'M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12zM12 9a3 3 0 100 6 3 3 0 000-6z',
 'images':'M5 7h12a2 2 0 012 2v10a2 2 0 01-2 2H5a2 2 0 01-2-2V9a2 2 0 012-2zM8 3h13v13M3 17l4-4 4 4 2-2 6 6',
 'award':'M12 14a6 6 0 100-12 6 6 0 000 12zM8.2 13.9L7 22l5-3 5 3-1.2-8.1',
 'flag':'M4 22V4M4 4h12l-2 4 2 4H4',
 'slash':'M12 3a9 9 0 100 18 9 9 0 000-18zM5.6 5.6l12.8 12.8',
 'user-minus':'M16 21v-2a4 4 0 00-4-4H6a4 4 0 00-4 4v2M9 11a4 4 0 100-8 4 4 0 000 8zM17 8h6',
 'user-plus':'M16 21v-2a4 4 0 00-4-4H6a4 4 0 00-4 4v2M9 11a4 4 0 100-8 4 4 0 000 8zM20 8v6M23 11h-6',
 'user-round':'M12 12a4 4 0 100-8 4 4 0 000 8zM4 21a8 8 0 0116 0',
 'play':'M7 4v16l13-8z',
 'info':'M12 3a9 9 0 100 18 9 9 0 000-18zM12 11v5M12 8h.01',
 'rotate-cw':'M21 12a9 9 0 11-3-6.7L21 8M21 3v5h-5',
 'refresh-ccw':'M3 12a9 9 0 019-9 9.8 9.8 0 016.7 2.8L21 8M21 3v5h-5M21 12a9 9 0 01-9 9 9.8 9.8 0 01-6.7-2.8L3 16M3 21v-5h5'
});
const ic=(n,s=20,f)=>`<svg class="ic" width="${s}" height="${s}" viewBox="0 0 24 24" fill="${f?'currentColor':'none'}" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="${P[n]}"/></svg>`;
const KEY='tweymirett_v2';
const FR=[{id:1,n:'محمد الأمين ولد أحمد'},{id:2,n:'مريم بنت سيدي'},{id:3,n:'المختار ولد بونا'},{id:4,n:'خديجة منت محمد'},{id:5,n:'يحيى ولد المختار'},{id:6,n:'آمنة منت محمود'}];
const COL=['#2fb800','#1677ff','#0a8f6a','#e0a020','#0a6b2a','#3aa0ff'];
const AV=[['#dff5dd','#17801c'],['#dcebff','#1561c9'],['#fff1cf','#a86a00'],['#e2f7f1','#0c7a62'],['#ecf8d4','#4d7c0f']];
const REX=['أعجبني','أحببته','أهتم','أضحكني','أدهشني','أحزنني','أغضبني'];
const WILAYAS=['انواكشوط الغربية','انواكشوط الشمالية','انواكشوط الجنوبية','داخلت نواذيبو','الحوض الشرقي','الحوض الغربي','العصابة','كوركول','البراكنة','الترارزة','آدرار','تكانت','كيدي ماغا','تيرس زمور','إينشيري'];
const PROFILE_FIELDS=[{key:'bio',label:'نبذة عنك',type:'textarea',max:140},{key:'work',label:'العمل',max:80},{key:'education',label:'التعليم',max:80},{key:'city',label:'المدينة الحالية',max:70},{key:'hometown',label:'مسقط الرأس',max:70},{key:'tribe',label:'القبيلة',max:60},{key:'wilaya',label:'الولاية',type:'wilaya',max:40},{key:'relationship',label:'الحالة الاجتماعية',type:'relationship',max:40},{key:'website',label:'الموقع أو الرابط',max:120},{key:'birthday',label:'تاريخ الميلاد',type:'date',max:10},{key:'hobbies',label:'الهوايات والاهتمامات',max:120}];
const REACTION_ICONS={'أعجبني':'','أحببته':'❤️','أهتم':'🤗','أضحكني':'😂','أدهشني':'😮','أحزنني':'😢','أغضبني':'😡'};
function reactionIcon(kind,size=18){
 if(kind==='أعجبني'||kind==='all')return `<svg class="reaction-like-svg" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="12" cy="12" r="11" fill="#1877F2"/><path d="M9.2 10.2 13.1 4c.5-.8 1.6-1 2.3-.3.5.5.6 1.2.4 1.8L14.5 10h4.1c1.4 0 2.4 1.3 2 2.6l-1.9 6.2c-.3 1-1.2 1.7-2.2 1.7H9.2V10.2ZM3 10h4.4v10.5H3A1.5 1.5 0 0 1 1.5 19v-7.5A1.5 1.5 0 0 1 3 10Z" fill="#fff"/></svg>`;
 return REACTION_ICONS[kind]||'';
}
function outlineLikeIcon(size=18){
 return '<svg class="post-like-outline-svg" width="'+size+'" height="'+size+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 10v11H4a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2h3Zm0 0 4.5-7a1.6 1.6 0 0 1 2.8.9L13.5 10H19a2 2 0 0 1 1.9 2.5l-1.8 7A2 2 0 0 1 17.2 21H7"/></svg>';
}

const LANGUAGE_OPTIONS=['auto','ar','fr','en'];
let APP_LANG='ar';
const LANGUAGE_TEXT={
 'الخيام':['El KhiyaM','El KhiyaM'],'البحث':['Recherche','Search'],'الإشعارات':['Notifications','Notifications'],'المزيد':['Plus','More'],
 'الرئيسية':['Accueil','Home'],'مقاطع':['Reels','Reels'],'الأصدقاء':['Amis','Friends'],'السوق':['Boutique','Marketplace'],'الرسائل':['Messages','Messages'],'خيمتي':['Ma tente','My tent'],'خيمة':['Tente','Tent'],'صاحب الخيمة':['Hôte de la tente','Tent host'],'تفضل إلى المجلس':['Bienvenue au majlis','Welcome to the majlis'],'مجلس الخيمة':['Le majlis de la tente','Tent majlis'],'أحاديث المجلس':['Conversations du majlis','Majlis conversations'],'عن الخيمة':['À propos de la tente','About the tent'],'حسابي':['Profil','Profile'],
 'الكل':['Tout','All'],'الموجز':['Fil','Feed'],'المجموعات':['Groupes','Groups'],'الصفحات':['Pages','Pages'],'الفعاليات':['Événements','Events'],'البث المباشر':['Direct','Live'],
 'المحفوظات':['Enregistrements','Saved'],'أرشيف القصص':['Archives des stories','Story archive'],'الإعدادات والخصوصية':['Paramètres et confidentialité','Settings & privacy'],
 'تخصيص المحتوى':['Personnaliser le contenu','Customize content'],'تخصيص ما يظهر في آخر الأخبار':['Personnaliser le fil','Customize your feed'],'فتح الإعدادات':['Ouvrir les paramètres','Open settings'],
 'المنشورات':['Publications','Posts'],'الصور':['Photos','Photos'],'الفيديوهات':['Vidéos','Videos'],'التعليقات':['Commentaires','Comments'],'تعليق':['Commenter','Comment'],'مشاركة':['Partager','Share'],
 'أعجبني':['J’aime','Like'],'أحببته':['J’adore','Love'],'أهتم':['Solidaire','Care'],'أضحكني':['Haha','Haha'],'أدهشني':['Wouah','Wow'],'أحزنني':['Triste','Sad'],'أغضبني':['Grr','Angry'],
 'إرسال':['Envoyer','Send'],'حفظ':['Enregistrer','Save'],'حفظ التعديلات':['Enregistrer les modifications','Save changes'],'إلغاء':['Annuler','Cancel'],'تأكيد':['Confirmer','Confirm'],'إغلاق':['Fermer','Close'],'حذف':['Supprimer','Delete'],'تعديل':['Modifier','Edit'],
 'إضافة':['Ajouter','Add'],'إنشاء':['Créer','Create'],'متابعة':['Suivre','Follow'],'تتابع':['Abonné','Following'],'انضمام':['Rejoindre','Join'],'انضممت':['Membre','Joined'],'قبول':['Accepter','Accept'],'رفض':['Refuser','Reject'],'إظهار':['Afficher','Show'],'إخفاء':['Masquer','Hide'],
 'ملفي الشخصي':['Mon profil','My profile'],'فتح ملفي الشخصي':['Ouvrir mon profil','Open my profile'],'تعديل الملف الشخصي':['Modifier le profil','Edit profile'],'تعديل الخيمة':['Modifier la tente','Edit tent'],'إضافة مشهد الخيمة':['Ajouter la scène de la tente','Add tent scene'],'تغيير مشهد الخيمة':['Changer la scène de la tente','Change tent scene'],'أضف صورتي':['Ajouter ma photo','Add my photo'],'أضف صورتك لتكتمل خيمتك':['Ajoutez votre photo pour compléter votre tente','Add your photo to complete your tent'],'لم تضف صورتك بعد':['Vous n’avez pas encore ajouté votre photo','You have not added your photo yet'],'عرض الخيمة كما يراها الزوار':['Voir la tente comme les visiteurs','View tent as visitors see it'],'استكمال الملف الشخصي':['Compléter le profil','Complete profile'],
 'منشور جديد':['Nouvelle publication','New post'],'إنشاء منشور':['Créer une publication','Create post'],'تعديل المنشور':['Modifier la publication','Edit post'],'عرض المزيد':['Voir plus','See more'],'عرض المزيد من المنشورات':['Voir plus de publications','Load more posts'],
 'قصتك':['Votre story','Your story'],'أضف قصة':['Ajouter une story','Add story'],'إضافة قصة':['Ajouter une story','Add story'],'المزيد من القصص':['Plus de stories','More stories'],
 'لا توجد محادثات بعد':['Aucune conversation pour le moment','No conversations yet'],'ابدأ محادثة جديدة':['Démarrer une conversation','Start a conversation'],'الأحدث أولاً':['Les plus récentes d’abord','Newest first'],
 'محادثة محفوظة على هذا الجهاز':['Conversation enregistrée sur cet appareil','Conversation saved on this device'],'قائمة محادثاتك على هذا الجهاز، مرتّبة حسب وقت آخر رسالة.':['Vos conversations sur cet appareil, classées par date du dernier message.','Your conversations on this device, sorted by the latest message.'],
 'أضف أصدقاء لبدء محادثة':['Ajoutez des amis pour commencer une conversation','Add friends to start a conversation'],'اكتب رسالة...':['Écrire un message...','Write a message...'],
 'لغة التطبيق':['Langue de l’application','App language'],'تلقائي حسب لغة الهاتف':['Automatique selon la langue du téléphone','Automatic — use phone language'],
 'العربية':['Arabe','Arabic'],'الفرنسية':['Français','French'],'الإنجليزية':['Anglais','English'],
 'يُستخدم هذا الاختيار للواجهة وشاشة الترحيب. اتركه تلقائياً ليتبع لغة هاتفك.':['Ce choix définit la langue de l’interface et de l’écran d’accueil. Laissez le mode automatique pour suivre votre téléphone.','This controls the interface and welcome screen language. Choose automatic to follow your phone language.'],
 'الجمهور والخصوصية':['Audience et confidentialité','Audience and privacy'],'الجمهور الافتراضي لمنشوراتي':['Audience par défaut de mes publications','Default audience for my posts'],
 'من يستطيع مشاهدة قصصي':['Qui peut voir mes stories','Who can see my stories'],'الرؤية الافتراضية لمعلومات ملفي':['Visibilité par défaut de mon profil','Default profile visibility'],
 'من يستطيع رؤية قائمة أصدقائي':['Qui peut voir ma liste d’amis','Who can see my friends list'],'السماح بالرسائل المحلية في هذا الجهاز':['Autoriser les messages locaux sur cet appareil','Allow local messages on this device'],
 'مراجعة الإشارات إليّ قبل اعتمادها':['Vérifier les identifications avant validation','Review tags before approval'],
 'مراجعة المنشورات المشار إليّ فيها قبل ظهورها في ملفي':['Vérifier les publications où je suis identifié avant leur affichage sur mon profil','Review tagged posts before they appear on my profile'],
 'مراجعة الإشارات والمنشورات':['Vérification des identifications et publications','Review tags and posts'],'تفضيلات الخلاصة':['Préférences du fil','Feed preferences'],
 'الحسابات المحظورة':['Comptes bloqués','Blocked accounts'],'النسخ الاحتياطي المحلي':['Sauvegarde locale','Local backup'],'تنزيل نسخة احتياطية':['Télécharger une sauvegarde','Download backup'],'استعادة نسخة':['Restaurer une sauvegarde','Restore backup'],
 'كل ما حفظته':['Tout ce que vous avez enregistré','Everything you saved'],'أشخاص قد تعرفهم':['Personnes que vous connaissez peut-être','People you may know'],
 'أصدقاؤك':['Vos amis','Your friends'],'ابدأ بإضافة أصدقاء.':['Commencez par ajouter des amis.','Start by adding friends.'],
 'اكتب تعليقاً...':['Écrire un commentaire...','Write a comment...'],'إرسال تعليق':['Envoyer un commentaire','Send comment'],
 'بماذا تفكر؟ اكتب ما تريد مشاركته...':['À quoi pensez-vous ? Écrivez ce que vous souhaitez partager...','What are you thinking? Write what you want to share...'],
 'بماذا تفكر يا':['À quoi pensez-vous,','What are you thinking,'],
 'ماذا تريد أن تبحث عنه؟':['Que souhaitez-vous rechercher ?','What would you like to search for?'],
 'لا توجد نتائج أخرى.':['Aucun autre résultat.','No more results.'],'لا توجد منشورات للعرض حالياً.':['Aucune publication à afficher pour le moment.','No posts to show right now.'],
 'لا توجد بلاغات محفوظة.':['Aucun signalement enregistré.','No saved reports.'],'لا توجد حسابات محظورة.':['Aucun compte bloqué.','No blocked accounts.'],
 'المساعدة والسلامة':['Aide et sécurité','Help and safety'],'مركز المساعدة والسلامة':['Centre d’aide et de sécurité','Help and safety center'],
 'كل الخيام في مكان واحد':['Tout Alkhiyam au même endroit','Everything in Alkhiyam in one place'],
 'الأحدث':['Les plus récents','Latest'],'مقترح لك':['Suggestions pour vous','Suggested for you'],'الأصدقاء فقط':['Amis uniquement','Friends only'],
 'قصتك':['Votre story','Your story'],'أضف قصة':['Ajouter une story','Add story'],'الأحدث أولاً':['Les plus récents d’abord','Newest first'],
 'الأصدقاء وآخر المحادثات':['Amis et conversations récentes','Friends and recent chats'],
 'أضف أصدقاء لبدء محادثة':['Ajoutez des amis pour démarrer une conversation','Add friends to start a conversation'],
 'طلبات الصداقة الواردة':['Demandes d’amitié reçues','Incoming friend requests'],'الطلبات المرسلة':['Demandes envoyées','Sent requests'],
 'لا توجد طلبات جديدة.':['Aucune nouvelle demande.','No new requests.'],'لا توجد طلبات مرسلة.':['Aucune demande envoyée.','No sent requests.'],
 'لا توجد اقتراحات جديدة.':['Aucune nouvelle suggestion.','No new suggestions.'],'أصدقاؤك':['Vos amis','Your friends'],
 'الأشخاص المرتبطون بملفك':['Les personnes liées à votre profil','People connected to your profile'],
 'الأصدقاء الذين يمكن عرضهم':['Amis visibles','Friends who can be viewed'],'قائمة الأصدقاء خاصة':['La liste d’amis est privée','Friends list is private'],
 'هذا الملف غير متاح':['Ce profil n’est pas disponible','This profile is unavailable'],
 'لقد حظرت هذا الحساب على هذا الجهاز.':['Vous avez bloqué ce compte sur cet appareil.','You blocked this account on this device.'],
 'إلغاء الحظر':['Débloquer','Unblock'],'لا توجد صور بعد':['Pas encore de photos','No photos yet'],
 'الصور التي تشاركها في منشوراتك ستظهر هنا.':['Les photos que vous partagez dans vos publications apparaîtront ici.','Photos you share in posts will appear here.'],
 'التفاصيل التي اختار صاحب الملف مشاركتها':['Les informations que le propriétaire du profil a choisi de partager','Details the profile owner chose to share'],
 'المعلومات غير متاحة':['Informations indisponibles','Information unavailable'],
 'لم يضف هذا العضو معلومات عامة إلى ملفه الشخصي.':['Ce membre n’a pas ajouté d’informations publiques à son profil.','This member has not added public information to their profile.'],
 'لا توجد مقاطع منشورة':['Aucune vidéo publiée','No videos posted'],'لا توجد منشورات بعد':['Pas encore de publications','No posts yet'],
 'شارك أول منشور ليبدأ ملفك الشخصي في التكوّن.':['Publiez votre premier message pour commencer à construire votre profil.','Share your first post to start building your profile.'],
 'صديق':['Ami','Friend'],'الملف الشخصي':['Profil','Profile'],'عرض المجموعة':['Voir le groupe','View group'],'عرض الصفحة':['Voir la page','View page'],
 'البحث في الخيام':['Rechercher dans Alkhiyam','Search Alkhiyam'],
 'الأشخاص':['Personnes','People'],'لا توجد أسماء مطابقة.':['Aucun nom correspondant.','No matching names.'],
 'المجموعات والصفحات':['Groupes et pages','Groups and pages'],'الفعاليات والمنتجات':['Événements et produits','Events and products'],
 'لا توجد نتائج أخرى.':['Aucun autre résultat.','No more results.'],'الإشعارات':['Notifications','Notifications'],
 'غير المقروء':['Non lus','Unread'],'قراءة الكل':['Tout marquer comme lu','Mark all as read'],'مسح الكل':['Tout effacer','Clear all'],
 'مقروء':['Lu','Read'],'قراءة':['Marquer comme lu','Mark as read'],'لا توجد إشعارات.':['Aucune notification.','No notifications.'],
 'كل الإعلانات':['Toutes les annonces','All listings'],'هواتف وإلكترونيات':['Téléphones et électronique','Phones & electronics'],
 'سيارات ومركبات':['Voitures et véhicules','Cars & vehicles'],'عقارات':['Immobilier','Real estate'],
 'منزل وأثاث':['Maison et meubles','Home & furniture'],'ملابس وإكسسوارات':['Vêtements et accessoires','Clothing & accessories'],
 'خدمات':['Services','Services'],'أخرى':['Autres','Other'],'لا توجد صورة':['Aucune photo','No photo'],
 'لا توجد صورة مرفقة للسلعة':['Aucune photo ajoutée pour cet article','No photo attached to this item'],
 'إعلان دون عنوان':['Annonce sans titre','Untitled listing'],'السعر عند التواصل':['Prix sur demande','Price on request'],'الموقع غير محدد':['Emplacement non précisé','Location not specified'],
 'مقاطع واكتشاف':['Vidéos et découvertes','Reels & discovery'],
 'مقاطع نموذجية ومقاطعك المحفوظة على الهاتف':['Vidéos de démonstration et vidéos enregistrées sur ce téléphone','Sample reels and videos saved on this phone'],
 'تستطيع إضافة فيديو قصير وحفظه محلياً على هذا الجهاز. لا يظهر للأعضاء الآخرين قبل وجود حسابات وخادم وسائط.':['Vous pouvez ajouter une courte vidéo et l’enregistrer sur cet appareil. Elle ne sera pas visible par les autres avant la mise en place des comptes et du serveur multimédia.','You can add a short video and save it locally on this device. Other members will not see it until accounts and a media server are connected.'],
 'إضافة مقطع من الهاتف':['Ajouter une vidéo du téléphone','Add video from phone'],'مقطعك':['Votre vidéo','Your reel'],'محتوى تجريبي':['Contenu de démonstration','Demo content'],
 'خوارزمية الخيام':['Algorithme Alkhiyam','Alkhiyam algorithm'],
 'أخبر الخيام بما تريد رؤيته أكثر، وما تفضّل أن يقل ظهوره. هذه التفضيلات تحفظ على هذا الجهاز وتؤثر في ترتيب عينة الخلاصة.':['Indiquez à Alkhiyam ce que vous souhaitez voir davantage ou moins souvent. Ces préférences sont enregistrées sur cet appareil et influencent le fil de démonstration.','Tell Alkhiyam what you would like to see more or less of. These preferences are saved on this device and affect the sample feed.'],
 'أهتم به':['Cela m’intéresse','I’m interested'],'لا أريد رؤية الكثير منه':['Je souhaite en voir moins','I want to see less of this'],
 'لم تضف اهتمامات بعد.':['Aucun centre d’intérêt ajouté.','No interests added yet.'],'لم تحدد مواضيع مستبعدة.':['Aucun sujet exclu.','No excluded topics set.'],
 'موضوع تريد تقليل ظهوره':['Un sujet à afficher moins souvent','Topic to show less often'],'تقليل':['Réduire','See less'],'طريقة ترتيب الخلاصة':['Mode de classement du fil','Feed ranking'],
 'الأحدث أولاً':['Les plus récents d’abord','Newest first'],'مقترح لك':['Suggestions pour vous','Suggested for you'],'الأصدقاء فقط':['Amis uniquement','Friends only'],
 'تحكم في من يرى معلوماتك وكيف يتفاعل معك':['Choisissez qui voit vos informations et comment interagir avec vous','Control who sees your information and how they interact with you'],
 'محفوظ على الهاتف':['Enregistré sur le téléphone','Saved on this phone'],'لا توجد إشارات واردة تنتظر المراجعة على هذا الجهاز.':['Aucune identification reçue en attente de vérification sur cet appareil.','No incoming tags are waiting for review on this device.'],
 'لا توجد منشورات تنتظر المراجعة على هذا الجهاز.':['Aucune publication en attente de vérification sur cet appareil.','No posts are waiting for review on this device.'],
 'الإشارات التي تنتظر موافقتك':['Identifications en attente de votre approbation','Tags waiting for your approval'],
 'منشورات تنتظر الظهور على ملفك':['Publications en attente sur votre profil','Posts waiting to appear on your profile'],
 'قبول الإشارة':['Accepter l’identification','Approve tag'],'رفض':['Refuser','Reject'],'إظهار':['Afficher','Show'],'إخفاء':['Masquer','Hide'],
 'النسخ الاحتياطي المحلي':['Sauvegarde locale','Local backup'],'تنزيل نسخة احتياطية':['Télécharger une sauvegarde','Download backup'],
 'استعادة نسخة':['Restaurer une sauvegarde','Restore backup'],'مركز المساعدة والسلامة':['Centre d’aide et de sécurité','Help and safety center'],
 'لا توجد منشورات مطابقة. جرّب كلمة أخرى.':['Aucune publication correspondante. Essayez un autre mot.','No matching posts. Try another word.'],
 'شارك لحظتك مع الآخرين':['Partagez votre instant avec les autres','Share your moment with others'],
 'إضافة صور وفيديو':['Ajouter des photos et vidéos','Add photos and video'],'الشعور':['Humeur','Feeling'],'اختر شعورك':['Choisissez votre humeur','Choose your feeling'],
 'سعيد':['Heureux','Happy'],'ممتن':['Reconnaissant','Grateful'],'متحمس':['Enthousiaste','Excited'],'متعب':['Fatigué','Tired'],
 'يحتفل':['Célèbre','Celebrating'],'يستمع إلى الموسيقى':['Écoute de la musique','Listening to music'],
 'الجمهور':['Audience','Audience'],'من يمكنه رؤية المنشور':['Qui peut voir cette publication','Who can see this post'],
 'عام':['Public','Public'],'أنا فقط':['Moi uniquement','Only me'],'نشر إلى':['Publier dans','Post to'],
 'الصفحات':['Pages','Pages'],'ملفي الشخصي':['Mon profil','My profile'],
 'إنشاء مجموعة':['Créer un groupe','Create group'],'إنشاء صفحة':['Créer une page','Create page'],'إنشاء فعالية':['Créer un événement','Create event'],
 'عرض منشورات المجموعة':['Voir les publications du groupe','View group posts'],'عرض منشورات الصفحة':['Voir les publications de la page','View page posts'],
 'اكتشف ما يحدث حولك':['Découvrez ce qui se passe autour de vous','Discover what is happening around you'],
 'أنشئ فعالية مع تحديد مكانها وموعدها على هذا الجهاز.':['Créez un événement avec un lieu et une date sur cet appareil.','Create an event with a place and date on this device.'],
 'إلغاء الاهتمام':['Ne plus suivre','Remove interest'],'سأهتم':['Cela m’intéresse','I’m interested'],
 'لا توجد محادثات بعد':['Aucune conversation pour le moment','No conversations yet'],'ابدأ محادثة بتحية.':['Commencez la conversation par un message de bienvenue.','Start the conversation with a greeting.'],
 'العودة إلى المحادثات':['Retour aux conversations','Back to conversations'],'محادثة محفوظة على هذا الجهاز':['Conversation enregistrée sur cet appareil','Conversation saved on this device'],
 'المحادثات':['Conversations','Chats'],'الأحدث أولاً':['Les plus récentes d’abord','Newest first'],
 'الرسائل في هذه النسخة تُحفظ على هذا الهاتف فقط، ولا تصل إلى الطرف الآخر قبل ربط الحسابات والخادم.':['Dans cette version, les messages sont enregistrés uniquement sur ce téléphone et ne sont pas transmis à l’autre personne avant la connexion des comptes et du serveur.','In this version, messages are saved only on this phone and are not delivered to the other person until accounts and a server are connected.'],
 'استقبال الرسائل مغلق من إعدادات الخصوصية. فعّله لإرسال رسائل محلية في هذا النموذج.':['La réception des messages est désactivée dans les paramètres de confidentialité. Activez-la pour envoyer des messages locaux dans cette version.','Message receiving is disabled in Privacy settings. Enable it to send local messages in this demo.'],
 'منذ':['Il y a','Ago'],'أمس':['Hier','Yesterday'],'الآن':['À l’instant','Now']
};
function translateLabel(value){
 const original=String(value??'');
 if(APP_LANG==='ar')return original;
 const clean=original.trim();
 const pair=LANGUAGE_TEXT[clean];
 if(pair)return pair[APP_LANG==='fr'?0:1]||clean;
 let match=clean.match(/^الأصدقاء \((\d+)\)$/);
 if(match)return (APP_LANG==='fr'?'Amis ('+match[1]+')':'Friends ('+match[1]+')');
 match=clean.match(/^عرض المزيد من المنشورات \((\d+)\)$/);
 if(match)return (APP_LANG==='fr'?'Voir '+match[1]+' publications supplémentaires':'Load '+match[1]+' more posts');
 match=clean.match(/^عُرض (\d+) من (\d+) منشوراً$/);
 if(match)return (APP_LANG==='fr'?'Affiché : '+match[1]+' sur '+match[2]+' publications':'Showing '+match[1]+' of '+match[2]+' posts');
 match=clean.match(/^المنشورات \((\d+)\)$/);
 if(match)return (APP_LANG==='fr'?'Publications ('+match[1]+')':'Posts ('+match[1]+')');
 match=clean.match(/^طلبات الصداقة الواردة \((\d+)\)$/);
 if(match)return (APP_LANG==='fr'?'Demandes reçues ('+match[1]+')':'Incoming requests ('+match[1]+')');
 match=clean.match(/^الطلبات المرسلة \((\d+)\)$/);
 if(match)return (APP_LANG==='fr'?'Demandes envoyées ('+match[1]+')':'Sent requests ('+match[1]+')');
 match=clean.match(/^أصدقاؤك \((\d+)\)$/);
 if(match)return (APP_LANG==='fr'?'Vos amis ('+match[1]+')':'Your friends ('+match[1]+')');
 match=clean.match(/^بماذا تفكر يا (.+)[؟?]$/);
 if(match)return (APP_LANG==='fr'?'À quoi pensez-vous, '+match[1]+' ?':'What are you thinking, '+match[1]+'?');
 match=clean.match(/^معلومات عن (.+)$/);
 if(match)return (APP_LANG==='fr'?'À propos de '+match[1]:'About '+match[1]);
 match=clean.match(/^مجموعة: (.+)$/);
 if(match)return (APP_LANG==='fr'?'Groupe : '+match[1]:'Group: '+match[1]);
 match=clean.match(/^صفحة: (.+)$/);
 if(match)return (APP_LANG==='fr'?'Page : '+match[1]:'Page: '+match[1]);
 match=clean.match(/^(\d+) عضو$/);
 if(match)return (APP_LANG==='fr'?match[1]+' membres':match[1]+' members');
 match=clean.match(/^(\d+) متابع$/);
 if(match)return (APP_LANG==='fr'?match[1]+' abonnés':match[1]+' followers');
 return clean;
}
function detectPhoneLanguage(){
 const raw=(typeof navigator!=='undefined'&&((navigator.languages&&navigator.languages[0])||navigator.language))||'ar';
 const value=String(raw).toLowerCase();
 return value.startsWith('fr')?'fr':value.startsWith('en')?'en':'ar';
}
function resolveAppLanguage(){
 const choice=S&&LANGUAGE_OPTIONS.includes(S.language)?S.language:'auto';
 return choice==='auto'?detectPhoneLanguage():choice;
}
const translatedTextNodes=new WeakMap(),translatedAttrs=new WeakMap();
function applyTranslations(root=document){
 const blocked='script,style,textarea,input,[contenteditable="true"],.pt,.cm,.chat .m,.story-caption,.story-text,.profile-bio,.chat-thread-preview,[data-user-content]';
 if(typeof document.createTreeWalker==='function'){
  const walker=document.createTreeWalker(root,4);
  let node;
  while((node=walker.nextNode())){
   const parent=node.parentElement;
   if(!parent||parent.closest(blocked))continue;
   const source=translatedTextNodes.has(node)?translatedTextNodes.get(node):node.nodeValue;
   if(!translatedTextNodes.has(node))translatedTextNodes.set(node,source);
   const match=source.match(/^(\s*)([\s\\S]*?)(\s*)$/);
   if(!match)continue;
   const value=APP_LANG==='ar'?match[2]:translateLabel(match[2]);
   if(value!==match[2])node.nodeValue=match[1]+value+match[3];
  }
 }
 const elements=root.querySelectorAll?root.querySelectorAll('[placeholder],[aria-label],[title]'):[];
 elements.forEach(element=>{
  if(element.closest(blocked))return;
  const cache=translatedAttrs.get(element)||{};
  ['placeholder','aria-label','title'].forEach(name=>{
   if(!element.hasAttribute(name))return;
   if(!(name in cache))cache[name]=element.getAttribute(name);
   const value=APP_LANG==='ar'?cache[name]:translateLabel(cache[name]);
   if(value!==element.getAttribute(name))element.setAttribute(name,value);
  });
  translatedAttrs.set(element,cache);
 });
}
function syncAppLanguage(){
 APP_LANG=resolveAppLanguage();
 const root=document.documentElement;
 root.lang=APP_LANG;root.dir=APP_LANG==='ar'?'rtl':'ltr';
 document.title=APP_LANG==='ar'?'الخيام':'El KhiyaM';
 const title=typeof document.getElementById==='function'?document.getElementById('brand-title'):null;
 if(title)title.textContent=APP_LANG==='ar'?'الخيام':'El KhiyaM';
 const splash=document.querySelector('#launch-splash img');
 if(splash){
  const splashAsset=APP_LANG==='fr'?'alkhiyam-welcome-fr.png':APP_LANG==='en'?'alkhiyam-welcome-en.png':'alkhiyam-welcome-ar.png';
  const nextSrc='assets/'+splashAsset;
  if(!splash.getAttribute('src')||!splash.getAttribute('src').endsWith('/'+splashAsset))splash.src=nextSrc;
 }
 const localeLayer=typeof document.getElementById==='function'?document.getElementById('launch-locale'):null;
 const localeTitle=typeof document.getElementById==='function'?document.getElementById('launch-locale-title'):null;
 const localeSubtitle=typeof document.getElementById==='function'?document.getElementById('launch-locale-subtitle'):null;
 const localeTagline=typeof document.getElementById==='function'?document.getElementById('launch-locale-tagline'):null;
 if(localeLayer)localeLayer.hidden=true; // The selected splash artwork already contains its localized greeting.
 if(localeTitle)localeTitle.textContent='El KhiyaM';
 if(localeSubtitle)localeSubtitle.textContent=APP_LANG==='fr'?'Bienvenue sous les Tentes':'Welcome under the Tents';
 if(localeTagline)localeTagline.textContent=APP_LANG==='fr'?'Connecter ... Innover ... Investir':'Connect ... Innovate ... Invest';
}

let S;try{S=JSON.parse(localStorage.getItem(KEY))}catch(e){}
if(!S||typeof S!=='object'||Array.isArray(S))S={me:{n:'أنا',bio:'أحب الطبيعة والتقنية'},tab:'home',dark:null,chat:1,friends:[1,2],reqs:[3,5],saved:[],
 notifs:[{t:'مريم بنت سيدي أعجبتها مشاركتك',r:0},{t:'محمد الأمين ولد أحمد بدأ متابعتك',r:0}],
 posts:[{id:1,u:1,t:'صباح الخير من نواكشوط 🇲🇷 أتاي الصباح وجلسة هادئة قبل بداية اليوم.',i:1,rx:{'أحببته':5,'أعجبني':3},my:null,c:[{u:2,t:'صباح النور، حيّاك الله!'}],sh:2,ts:'منذ ساعتين'},
  {id:2,u:2,t:'من لديه طريقة مميزة لتحضير أتاي موريتاني على أصوله؟ ☕',i:0,rx:{'أضحكني':1,'أعجبني':6},my:null,c:[],sh:0,ts:'منذ 5 ساعات'},
  {id:3,u:4,t:'طبق الثيبودين اليوم 😍 ما سرّ النكهة التي تحبونها؟ #المطبخ_الموريتاني',i:1,rx:{'أحببته':9},my:null,c:[{u:1,t:'صحة وعافية!'}],sh:1,ts:'أمس'}],
 chats:{1:[{f:0,t:'السلام عليكم، شخبارك؟'}],2:[{f:0,t:'مرحباً بك في الخيام، حيّاك الله!'}]},nid:10};
// Recover safely from older or incomplete saved sessions before the first render.
if(!S.me||typeof S.me!=='object'||Array.isArray(S.me))S.me={n:'أنا',bio:'أحب الطبيعة والتقنية'};
if(typeof S.me.n!=='string'||!S.me.n.trim())S.me.n='أنا';else S.me.n=S.me.n.trim().slice(0,60);
for(const key of ['friends','reqs','saved','notifs','posts'])if(!Array.isArray(S[key]))S[key]=[];
S.reqs=[...new Set(S.reqs.map(value=>Number(value)).filter(value=>Number.isSafeInteger(value)&&value>0))].slice(0,200);
if(!S.chats||typeof S.chats!=='object'||Array.isArray(S.chats))S.chats={};
if(!S.tab||typeof S.tab!=='string')S.tab='home';
if(!LANGUAGE_OPTIONS.includes(S.language))S.language='auto';
if(!Number.isFinite(Number(S.nid))||Number(S.nid)<1)S.nid=10;else S.nid=Number(S.nid);
function ensureCommentData(comment,baseId,depth=0,budget=null){
 if(!comment||typeof comment!=='object'||Array.isArray(comment))return;
 if(!budget)budget={left:1000};
 if((typeof comment.id!=='string'&&typeof comment.id!=='number')||String(comment.id).trim()==='')comment.id=baseId;
 else comment.id=String(comment.id).slice(0,100);
 const ownerId=Number(comment.u);
 comment.u=Number.isSafeInteger(ownerId)&&ownerId>=0?ownerId:0;
 comment.t=String(comment.t??'').slice(0,2000);
 if(typeof comment.audio==='string'){
  const audio=safeSrc(comment.audio);
  if(audio&&audio.length<=650000&&/^data:audio\//i.test(audio))comment.audio=audio;
  else delete comment.audio;
 }else delete comment.audio;
 if(typeof comment.audioType!=='string')delete comment.audioType;
 if(!Array.isArray(comment.replies))comment.replies=[];
 const rawReplies=comment.replies.filter(reply=>reply&&typeof reply==='object'&&!Array.isArray(reply));
 if(rawReplies.length>100){
  comment.hiddenReplyCount=Math.max(Number(comment.hiddenReplyCount)||0,rawReplies.length-100);
  comment.repliesTruncated=true;
 }
 comment.replies=rawReplies.slice(0,100);
 if(!Number.isFinite(Number(comment.likes)))comment.likes=0;
 comment.likes=Math.max(0,Math.floor(Number(comment.likes)||0));
 if(budget.left<=0||depth>=6){
  comment.hiddenReplyCount=Math.max(Number(comment.hiddenReplyCount)||0,comment.replies.length);
  comment.repliesTruncated=true;
  return;
 }
 budget.left--;
 comment.replies.forEach((reply,index)=>ensureCommentData(reply,String(comment.id)+'-'+index,depth+1,budget));
}
S.posts=S.posts.filter(p=>p&&typeof p==='object'&&!Array.isArray(p)).slice(0,5000);
const seenPostIds=new Set();
S.posts.forEach((p,index)=>{
 if((typeof p.id!=='string'&&typeof p.id!=='number')||String(p.id).trim()===''||seenPostIds.has(String(p.id)))p.id='legacy-'+Date.now()+'-'+index;
 seenPostIds.add(String(p.id));
 p.u=Number(p.u);if(!Number.isSafeInteger(p.u)||p.u<0)p.u=0;
 p.t=String(p.t??'').slice(0,10000);
 if(!Array.isArray(p.imgs))p.imgs=[];p.imgs=p.imgs.filter(src=>typeof src==='string').slice(0,4);
 if(typeof p.img!=='string')p.img='';
 if(!Array.isArray(p.media))p.media=[];
 p.media=p.media.filter(item=>typeof item==='string'||(item&&typeof item==='object'&&!Array.isArray(item)&&typeof item.src==='string'&&['image','video'].includes(item.type))).slice(0,4);
 if(!Array.isArray(p.taggedUsers))p.taggedUsers=[];
 p.taggedUsers=p.taggedUsers.map(Number).filter(id=>Number.isSafeInteger(id)&&id>=0).slice(0,50);
 if(!p.rx||typeof p.rx!=='object'||Array.isArray(p.rx))p.rx={};
 const safeReactions={};REX.forEach(kind=>{const count=Math.max(0,Math.floor(Number(p.rx[kind])||0));if(count)safeReactions[kind]=count});p.rx=safeReactions;
 if(!p.reactionUsers||typeof p.reactionUsers!=='object'||Array.isArray(p.reactionUsers))p.reactionUsers={};
 if(!Array.isArray(p.c))p.c=[];
 p.c=p.c.filter(comment=>comment&&typeof comment==='object'&&!Array.isArray(comment)).slice(-500);
 if(!('my'in p)||!REX.includes(p.my))p.my=null;
 p.sh=Math.max(0,Math.floor(Number(p.sh)||0));
 const commentBudget={left:1000};
 p.c.forEach((comment,index)=>ensureCommentData(comment,String(p.id)+'-'+index,0,commentBudget));
});
if(!Array.isArray(S.storyArchive))S.storyArchive=[];

if(!S.storyReactions||typeof S.storyReactions!=='object'||Array.isArray(S.storyReactions))S.storyReactions={};
Object.keys(S.storyReactions).forEach(key=>{const value=S.storyReactions[key];if(!value||typeof value!=='object'||Array.isArray(value)){delete S.storyReactions[key];return}if(!value.counts||typeof value.counts!=='object'||Array.isArray(value.counts))value.counts={};Object.keys(value.counts).forEach(kind=>{const count=Math.max(0,Math.floor(Number(value.counts[kind])||0));if(count)value.counts[kind]=count;else delete value.counts[kind]});if(!REX.includes(value.mine))value.mine=null});
if(!S.chatTouched||typeof S.chatTouched!=='object'||Array.isArray(S.chatTouched))S.chatTouched={};
if(!S.friendProfiles||typeof S.friendProfiles!=='object'||Array.isArray(S.friendProfiles))S.friendProfiles={};
Object.keys(S.friendProfiles).forEach(id=>{const profile=S.friendProfiles[id];if(!profile||typeof profile!=='object'||Array.isArray(profile)){delete S.friendProfiles[id];return}if(!Array.isArray(profile.stories))profile.stories=[];if(!Array.isArray(profile.storyHighlights))profile.storyHighlights=[]});
S.notifs=S.notifs.filter(item=>item&&typeof item==='object'&&!Array.isArray(item)&&typeof item.t==='string').slice(0,300).map(item=>({...item,t:item.t.slice(0,500),r:item.r===true||item.r===1||item.r==='1'}));
for(const key of ['friends','reqs','sentReqs','following','blockedUsers'])S[key]=[...new Set((Array.isArray(S[key])?S[key]:[]).map(Number).filter(id=>Number.isSafeInteger(id)&&id>0))];
if(!Array.isArray(S.saved))S.saved=[];
if(!Array.isArray(S.hiddenPosts))S.hiddenPosts=[];
if(!Array.isArray(S.reportedPosts))S.reportedPosts=[];
if(!Array.isArray(S.storyArchive))S.storyArchive=[];
if(!Array.isArray(S.me.storyHighlights))S.me.storyHighlights=[];
if(!S.me.profileVisibility||typeof S.me.profileVisibility!=='object'||Array.isArray(S.me.profileVisibility))S.me.profileVisibility={};
Object.keys(S.chats).forEach(id=>{if(!Array.isArray(S.chats[id])){S.chats[id]=[];return}S.chats[id]=S.chats[id].filter(message=>message&&typeof message==='object'&&!Array.isArray(message)).map(message=>({id:String(message.id||Date.now()),f:!!message.f,t:String(message.t||'').slice(0,4000),ts:message.ts||Date.now(),read:message.read===true}))});
if(!Array.isArray(S.saved))S.saved=[];
if(typeof S.me.avatar!=='string')S.me.avatar='';
if(typeof S.me.cover!=='string')S.me.cover='';
if(typeof S.me.avatarFrame!=='string')S.me.avatarFrame='none';
if(!S.me.tent||typeof S.me.tent!=='object'||Array.isArray(S.me.tent))S.me.tent={color:'white',host:'none',items:{}};
if(!S.friendProfiles||typeof S.friendProfiles!=='object')S.friendProfiles={};
if(typeof S.profileViewId!=='number')S.profileViewId=0;
if(!Array.isArray(S.following))S.following=[];
if(!Array.isArray(S.sentReqs))S.sentReqs=[];
if(!Array.isArray(S.blockedUsers))S.blockedUsers=[];
if(!Array.isArray(S.reportedProfiles))S.reportedProfiles=[];
if(!Array.isArray(S.reportedComments))S.reportedComments=[];
if(!Array.isArray(S.storyArchive))S.storyArchive=[];
if(!Array.isArray(S.me.featuredPhotos))S.me.featuredPhotos=[];
if(!S.me.profileVisibility||typeof S.me.profileVisibility!=='object')S.me.profileVisibility={};
PROFILE_FIELDS.forEach(field=>{if(!S.me.profileVisibility[field.key])S.me.profileVisibility[field.key]='عام';if(typeof S.me[field.key]!=='string')S.me[field.key]=field.key==='bio'?(S.me.bio||''):''});
if(!S.privacy||typeof S.privacy!=='object'||Array.isArray(S.privacy))S.privacy={};
S.privacy=Object.assign({defaultAudience:'عام',storyAudience:'الأصدقاء',profileAudience:'عام',friendsAudience:'الأصدقاء',allowMessages:true,tagReview:true,timelineReview:true},S.privacy);
const validAudiences=['عام','الأصدقاء','المقربون','أنا فقط'];
for(const key of ['defaultAudience','storyAudience','profileAudience','friendsAudience'])if(!validAudiences.includes(S.privacy[key]))S.privacy[key]=key==='storyAudience'?'الأصدقاء':'عام';
for(const key of ['allowMessages','tagReview','timelineReview'])S.privacy[key]=!(S.privacy[key]===false||S.privacy[key]===0||S.privacy[key]==='false'||S.privacy[key]==='0');
if(typeof S.previewProfile!=='boolean')S.previewProfile=false;
if(!Array.isArray(S.closeFriends))S.closeFriends=[];S.closeFriends=S.closeFriends.map(Number).filter(Number.isSafeInteger);

/* Realistic sample content and persistent local feature settings */
const DEMO_PHOTOS={
 market:'assets/demo/market.webp',
 food:'assets/demo/food.webp',
 oasis:'assets/demo/oasis.webp',
 friends:'assets/demo/friends.webp',
 stadium:'assets/demo/stadium.webp',
 cafe:'assets/demo/cafe.webp'
};
const STORY_MEDIA={
 1:[{img:'assets/avatars/avatar-mohamed.webp',text:'صباح الخير من نواكشوط'}],
 2:[{img:'assets/avatars/avatar-mariam.webp',text:'أهلاً بكم من نواكشوط'}],
 3:[{img:'assets/avatars/avatar-el_mokhtar.webp',text:'تحية لأهل الخيام'}],
 4:[{img:'assets/avatars/avatar-khadija.webp',text:'يوم جميل في موريتانيا'}],
 5:[{img:'assets/avatars/avatar-yahia.webp',text:'من آدرار الجميلة'}],
 6:[{img:'assets/avatars/avatar-amina.webp',text:'مساء الخير'}]
};
const GROUPS=[
 {id:1,n:'مجتمع الخيام',desc:'مساحة عامة للتعارف وتبادل الأفكار',members:'12.4 ألف',img:'assets/avatars/avatar-mohamed.webp'},
 {id:2,n:'موريتانيا اليوم',desc:'أخبار ونقاشات من مختلف المدن',members:'8.2 ألف',img:'assets/avatars/avatar-el_mokhtar.webp'},
 {id:3,n:'المطبخ الموريتاني',desc:'وصفات وتجارب ونصائح الطبخ',members:'5.7 ألف',img:'assets/avatars/avatar-mariam.webp'},
 {id:4,n:'رحلات الصحراء',desc:'الطبيعة والسياحة والرحلات',members:'3.1 ألف',img:'assets/avatars/avatar-yahia.webp'}
];
const PAGES=[
 {id:1,n:'دليل نواكشوط',cat:'خدمات محلية',img:'assets/avatars/avatar-amina.webp',followers:'18 ألف'},
 {id:2,n:'مذاقات موريتانية',cat:'طعام وطبخ',img:'assets/avatars/avatar-khadija.webp',followers:'9.6 ألف'},
 {id:3,n:'عدسة الصحراء',cat:'تصوير وسياحة',img:'assets/avatars/avatar-el_mokhtar.webp',followers:'7.2 ألف'}
];
const EVENTS=[
 {id:1,n:'لقاء مجتمع الخيام',where:'نواكشوط',when:'الجمعة القادمة · 17:00',img:'assets/avatars/avatar-mohamed.webp'},
 {id:2,n:'مهرجان المطبخ المحلي',where:'فضاء ثقافي · نواكشوط',when:'السبت · 18:30',img:'assets/avatars/avatar-mariam.webp'},
 {id:3,n:'جولة تصوير في الصحراء',where:'آدرار',when:'22 ديسمبر · 08:00',img:'assets/avatars/avatar-yahia.webp'}
];
const MARKET_ITEMS=[
 {id:1,n:'هاتف ذكي بحالة ممتازة',price:'18,000 أوقية جديدة',where:'تفرغ زينة · نواكشوط',img:'assets/demo/phone.webp',category:'إلكترونيات',seller:2},
 {id:2,n:'طقم قهوة عربي',price:'2,500 أوقية جديدة',where:'عرفات · نواكشوط',img:DEMO_PHOTOS.cafe,category:'منزل',seller:3},
 {id:3,n:'دراجة هوائية',price:'7,000 أوقية جديدة',where:'لكصر · نواكشوط',img:'assets/demo/bicycle.webp',category:'مركبات',seller:4},
 {id:4,n:'أريكة منزلية',price:'25,000 أوقية جديدة',where:'دار النعيم · نواكشوط',img:'assets/demo/sofa.webp',category:'منزل',seller:5}
];
if(!Array.isArray(S.hiddenPosts))S.hiddenPosts=[];
if(!Array.isArray(S.reportedPosts))S.reportedPosts=[];
if(!Array.isArray(S.myStories))S.myStories=[];
S.storyArchive=S.storyArchive||[];
S.myStories.forEach((item,index)=>{if(!item||typeof item!=='object')return;if(!item.id)item.id='old-story-'+index+'-'+String(item.time||'');if(!S.storyArchive.some(id=>String(id)===String(item.id)))S.storyArchive.push(item.id)});
S.me.storyHighlights=S.me.storyHighlights||[];
if(!Array.isArray(S.joinedGroups))S.joinedGroups=[];
if(!Array.isArray(S.followedPages))S.followedPages=[];
if(!Array.isArray(S.rsvps))S.rsvps=[];
if(!Array.isArray(S.savedMarket))S.savedMarket=[];
if(!Array.isArray(S.interests))S.interests=['موريتانيا','الرياضة','التقنية','الطبخ','السفر'];
if(!Array.isArray(S.notInterests))S.notInterests=[];
if(!S.feedMode)S.feedMode='latest';
if(!S.privacy)S.privacy={defaultAudience:'عام',allowMessages:true};
if(!S.demoSeeded){
 S.posts.push(
  {id:101,u:1,t:'صباح الخير من قلب نواكشوط 🇲🇷 السوق اليوم مليء بالحركة والألوان. من مرّ من هنا؟ #نواكشوط',img:DEMO_PHOTOS.market,rx:{'أحببته':24,'أعجبني':13},my:null,c:[{u:2,t:'أجواء جميلة فعلاً'}],sh:4,ts:'منذ 12 دقيقة',demo:true},
  {id:102,u:2,t:'هذا طبق اليوم: ثيبودين موريتاني 😍 ما الأكلة التي لا تملّون منها؟ #المطبخ_الموريتاني',img:DEMO_PHOTOS.food,rx:{'أحببته':41,'أعجبني':18},my:null,c:[{u:5,t:'شهّيتنا!'}],sh:7,ts:'منذ 35 دقيقة',demo:true},
  {id:103,u:4,t:'هدوء الصحراء وجمال النخيل في آدرار. موريتانيا لا تشبه مكاناً آخر 💚 #سياحة',img:DEMO_PHOTOS.oasis,rx:{'أحببته':66,'أعجبني':21},my:null,c:[{u:3,t:'من أجمل المناظر'}],sh:12,ts:'منذ ساعة',demo:true},
  {id:104,u:3,t:'لا شيء أجمل من جلسة صداقة وضحك في الهواء الطلق ☀️',img:DEMO_PHOTOS.friends,rx:{'أحببته':31,'أضحكني':9},my:null,c:[],sh:2,ts:'منذ ساعتين',demo:true},
  {id:105,u:6,t:'من يتابع المباراة الليلة؟ ⚽ توقعاتكم للنتيجة؟',img:DEMO_PHOTOS.stadium,rx:{'أعجبني':28,'أدهشني':4},my:null,c:[{u:1,t:'مباراة قوية إن شاء الله'}],sh:3,ts:'منذ 3 ساعات',demo:true},
  {id:106,u:5,t:'لحظة هدوء وقهوة قبل بداية يوم جديد ☕',img:DEMO_PHOTOS.cafe,rx:{'أحببته':19,'أعجبني':14},my:null,c:[],sh:1,ts:'أمس',demo:true}
 );
 S.demoSeeded=true;
}
/* Versioned demo additions are isolated in mock-data.js and appended once.
   Existing user posts and comments are preserved. */
if(Number(S.demoSeedVersion||0)<2){
 const demoPosts=Array.isArray(window.ALKHIYAM_DEMO_POSTS)?window.ALKHIYAM_DEMO_POSTS:[];
 demoPosts.forEach(sample=>{
  if(!sample||typeof sample!=='object'||S.posts.some(existing=>String(existing.id)===String(sample.id)))return;
  S.posts.push(JSON.parse(JSON.stringify(sample)));
 });
 S.demoSeedVersion=2;
}
/* Demo fixture correction v3: match the reference's Like + Love reaction badges. */
if(Number(S.demoSeedVersion||0)<3){
 const referenceDemoPost=S.posts.find(post=>String(post.id)==='108'&&post.demo);
 if(referenceDemoPost)referenceDemoPost.rx={'أعجبني':4,'أحببته':11};
 S.demoSeedVersion=3;
}
/* Update untouched built-in sample posts for the Mauritanian demo community. */
const MAURITANIAN_DEMO_REFRESH={
 1:{old:'صباح الخير يا أصدقاء! زرعت اليوم أول شجرة في حديقتي #طبيعة',text:'صباح الخير من نواكشوط 🇲🇷 أتاي الصباح وجلسة هادئة قبل بداية اليوم.',image:DEMO_PHOTOS.cafe},
 2:{old:'من جرّب القهوة العربية بالهيل هنا؟',text:'من لديه طريقة مميزة لتحضير أتاي موريتاني على أصوله؟ ☕',image:DEMO_PHOTOS.friends},
 3:{old:'وصفة اليوم: كبسة دجاج بالمنزل #مطبخ',text:'طبق الثيبودين اليوم 😍 ما سرّ النكهة التي تحبونها؟ #المطبخ_الموريتاني',image:DEMO_PHOTOS.food},
 101:{old:'صباح الخير من قلب نواكشوط 🇲🇷 السوق اليوم مليء بالحركة والألوان. من مرّ من هنا؟ #نواكشوط',image:DEMO_PHOTOS.market},
 102:{old:'هذا طبق اليوم: ثيبودين موريتاني 😍 ما الأكلة التي لا تملّون منها؟ #المطبخ_الموريتاني',image:DEMO_PHOTOS.food},
 103:{old:'هدوء الصحراء وجمال النخيل في آدرار. موريتانيا لا تشبه مكاناً آخر 💚 #سياحة',image:DEMO_PHOTOS.oasis},
 104:{old:'لا شيء أجمل من جلسة صداقة وضحك في الهواء الطلق ☀️',image:DEMO_PHOTOS.friends},
 105:{old:'من يتابع المباراة الليلة؟ ⚽ توقعاتكم للنتيجة؟',image:DEMO_PHOTOS.stadium},
 106:{old:'لحظة هدوء وقهوة قبل بداية يوم جديد ☕',image:DEMO_PHOTOS.cafe}
};
S.posts.forEach(post=>{
 const sample=MAURITANIAN_DEMO_REFRESH[Number(post.id)];
 if(sample&&post.t===sample.old){
  if(sample.text)post.t=sample.text;
  if(sample.image)post.img=sample.image;
 }
});
S.notifs.forEach(item=>{
 if(typeof item.t==='string')item.t=item.t.replaceAll('ليلى الصباغ','مريم بنت سيدي').replaceAll('خالد المنصور','محمد الأمين ولد أحمد');
});
if(!S.nid||S.nid<200)S.nid=200;

for(const key of ['myListings','myGroups','myPages','myEvents'])S[key]=Array.isArray(S[key])?S[key].filter(item=>item&&typeof item==='object'&&!Array.isArray(item)):[];
if(!Array.isArray(S.likedReels))S.likedReels=[];
if(!S.reelComments||typeof S.reelComments!=='object'||Array.isArray(S.reelComments))S.reelComments={};
S.myStories=Array.isArray(S.myStories)?S.myStories.filter(item=>item&&typeof item==='object'&&!Array.isArray(item)&&((typeof item.img==='string'&&item.img)||(typeof item.video==='string'&&item.video))):[];
S.supportReports=Array.isArray(S.supportReports)?S.supportReports.filter(item=>item&&typeof item==='object'&&!Array.isArray(item)&&typeof item.text==='string').slice(-100).map(item=>({...item,text:item.text.slice(0,1000),createdAt:Number.isFinite(Number(item.createdAt))?Number(item.createdAt):Date.now()})):[];
S.myReels=Array.isArray(S.myReels)?S.myReels.filter(item=>item&&typeof item==='object'&&!Array.isArray(item)&&typeof item.video==='string'&&item.video):[];
if(!S.reelLikeCounts||typeof S.reelLikeCounts!=='object'||Array.isArray(S.reelLikeCounts))S.reelLikeCounts={};
if(!Array.isArray(S.savedReels))S.savedReels=[];S.savedReels=S.savedReels.map(String).slice(-500);
if(!S.reelSaveCounts||typeof S.reelSaveCounts!=='object'||Array.isArray(S.reelSaveCounts))S.reelSaveCounts={};
if(!S.reelShareCounts||typeof S.reelShareCounts!=='object'||Array.isArray(S.reelShareCounts))S.reelShareCounts={};
Object.keys(S.reelComments).forEach(id=>{if(!Array.isArray(S.reelComments[id])){S.reelComments[id]=[];return}S.reelComments[id]=S.reelComments[id].filter(item=>item&&typeof item==='object'&&!Array.isArray(item)&&typeof item.t==='string').slice(-300).map((item,index)=>{const clean={...item,id:item.id??('reel-'+id+'-'+index),t:item.t.slice(0,500),u:Number.isSafeInteger(Number(item.u))&&Number(item.u)>=0?Number(item.u):0};ensureCommentData(clean,'reel-'+id+'-'+index);return clean})});
if(!S.marketCategory)S.marketCategory='الكل';
S.likedReels=S.likedReels.map(String);
S.myListings.forEach(item=>{if(!item||typeof item!=='object')return;if(!item.category)item.category='أخرى';if(!Number.isFinite(Number(item.seller)))item.seller=0});
S.myStories.forEach(item=>{if(item&&typeof item==='object'&&!Number.isFinite(Number(item.createdAt)))item.createdAt=Date.now()});
const MAX_LOCAL_STATE_CHARS=2200000;
const save=(options={})=>{
 try{
  const serialized=JSON.stringify(S);
  if(serialized.length>MAX_LOCAL_STATE_CHARS){const limitError=new Error('ALKHIYAM_STORAGE_BUDGET');limitError.code='ALKHIYAM_STORAGE_BUDGET';throw limitError}
  localStorage.setItem(KEY,serialized);return true
 }
 catch(e){
  if(options.rollback!==false){
   try{
    const raw=localStorage.getItem(KEY);
    if(raw){
     const previous=JSON.parse(raw);
     if(previous&&typeof previous==='object'&&!Array.isArray(previous)){
      Object.keys(S).forEach(key=>delete S[key]);
      Object.assign(S,previous);
     }
    }
   }catch(restoreError){console.error('Alkhiyam storage rollback failed:',restoreError)}
   try{theme()}catch(themeError){}
  }
  toast(e&&e.code==='ALKHIYAM_STORAGE_BUDGET'?'اقتربت بيانات الخيام من الحد الآمن للحفظ على الهاتف. احذف بعض الوسائط القديمة أو نزّل نسخة احتياطية.':'تعذر حفظ التغييرات؛ لم يتم اعتمادها. تحقق من مساحة التخزين في هاتفك.');
  return false
 }
};
function persistOrRollback(rollback,message='تعذر الحفظ؛ مساحة التخزين قد تكون غير كافية. لم يُعتمد التغيير.'){if(save())return true;try{rollback()}catch(error){console.error('Alkhiyam rollback failed:',error)}toast(message);return false}
function exportLocalBackup(){
 try{const payload={schema:'alkhiyam-local-backup',version:1,exportedAt:new Date().toISOString(),state:S};const blob=new Blob([JSON.stringify(payload,null,2)],{type:'application/json'});const url=URL.createObjectURL(blob);const link=document.createElement('a');link.href=url;link.download='alkhiyam-backup-'+new Date().toISOString().slice(0,10)+'.json';document.body.append(link);link.click();link.remove();setTimeout(()=>URL.revokeObjectURL(url),1500);toast('تم تنزيل النسخة الاحتياطية على هاتفك')}catch(error){toast('تعذر إنشاء النسخة الاحتياطية')}}
function importLocalBackup(file){
 if(!file)return;
 if(Number(file.size)>20*1024*1024){toast('ملف النسخة الاحتياطية أكبر من الحد المسموح (20 ميغابايت)');return}
 const reader=new FileReader();reader.onerror=()=>toast('تعذر قراءة ملف النسخة الاحتياطية');reader.onload=async()=>{
  let payload,state,serialized;
  try{payload=JSON.parse(String(reader.result||''));state=payload&&payload.state?payload.state:payload;serialized=JSON.stringify(state)}catch(error){toast('ملف النسخة الاحتياطية غير صالح أو تالف');return}
  if(payload&&payload.schema&&payload.schema!=='alkhiyam-local-backup'){toast('نوع ملف النسخة الاحتياطية لا يخص تطبيق الخيام');return}
  if(payload&&payload.version&&Number(payload.version)>1){toast('هذه النسخة أحدث من إصدار التطبيق الحالي؛ حدّث الخيام أولاً');return}
  if(!state||typeof state!=='object'||Array.isArray(state)||!state.me||typeof state.me!=='object'||Array.isArray(state.me)||!Array.isArray(state.posts)||state.posts.length>5000||state.posts.some(post=>!post||typeof post!=='object'||Array.isArray(post))){toast('الملف لا يحتوي على بيانات خيام صالحة');return}
  if(state.chats!==undefined&&(!state.chats||typeof state.chats!=='object'||Array.isArray(state.chats))){toast('بيانات المحادثات في النسخة الاحتياطية غير سليمة');return}
  if(!serialized||serialized.length>MAX_LOCAL_STATE_CHARS){toast('حجم البيانات بعد فك النسخة يتجاوز الحد الآمن للحفظ على الهاتف؛ احذف بعض الوسائط أو خفّض حجم النسخة.');return}
  if(!await appConfirm('سيتم استبدال بيانات الخيام الموجودة على هذا الهاتف بالنسخة المختارة. هل تريد المتابعة؟','استعادة النسخة',true))return;
  try{localStorage.setItem(KEY,serialized);toast('تمت استعادة النسخة الاحتياطية');location.reload()}catch(error){toast('تعذرت الاستعادة؛ قد لا توجد مساحة كافية في الهاتف')}
 };
 try{reader.readAsText(file)}catch(error){toast('تعذر فتح ملف النسخة الاحتياطية')}
}
const U=id=>id===0?{n:S.me.n}:(FR.find(f=>f.id===id)||{n:'؟'});
const ini=n=>n.split(' ').slice(0,2).map(w=>w[0]).join('');
const PIC={0:'assets/avatars/avatar-mohamed.webp',1:'assets/avatars/avatar-mohamed.webp',2:'assets/avatars/avatar-mariam.webp',3:'assets/avatars/avatar-el_mokhtar.webp',4:'assets/avatars/avatar-khadija.webp',5:'assets/avatars/avatar-yahia.webp',6:'assets/avatars/avatar-amina.webp'};
const photo=id=>PIC[id]||PIC[0];
const av=(id,x='')=>{const src=id===0&&S.me.avatar?S.me.avatar:photo(id);return `<div class="av ${x}" data-initial="${esc(ini(U(id).n))}"><img src="${esc(src)}" alt="صورة ${esc(U(id).n)}" loading="lazy" decoding="async"></div>`};
const tot=p=>Object.values(p.rx||{}).reduce((sum,value)=>sum+Math.max(0,Number(value)||0),0);
const reactionEntries=p=>REX.map(kind=>[kind,Math.max(0,Math.floor(Number(p.rx&&p.rx[kind])||0))]).filter(([,count])=>count>0);
function toast(m){const d=document.createElement('div');d.className='toast';d.textContent=translateLabel(m);document.body.append(d);setTimeout(()=>d.remove(),2400)}
function appDialog(options={}){
 return new Promise(resolve=>{
  let settled=false;
  const previousClose=window._activeOverlayClose;
  const previousFocus=document.activeElement;
  const mode=options.mode||'text',isConfirm=mode==='confirm',readOnly=mode==='readonly';
  const overlay=document.createElement('div');overlay.className='app-dialog-overlay';
  const field=isConfirm?'':'<textarea class="app-dialog-field" aria-label="'+esc(options.title||options.message||'حقل النص')+'" rows="'+(options.multiline?5:2)+'" maxlength="'+(Number(options.maxLength)||1000)+'" placeholder="'+esc(options.placeholder||'اكتب هنا...')+'" '+(options.multiline?'':'style="min-height:48px"')+' '+(readOnly?'readonly':'')+'>'+esc(options.value||'')+'</textarea>';
  const copyValue=String(options.value||'');
  overlay.innerHTML='<section class="app-dialog-card" role="dialog" aria-modal="true" aria-labelledby="app-dialog-title"><div class="app-dialog-mark" aria-hidden="true">'+(isConfirm?'؟':readOnly?'▤':'✎')+'</div><h3 id="app-dialog-title">'+esc(options.title||'الخيام')+'</h3><p>'+esc(options.message||'')+'</p>'+field+'<div class="app-dialog-actions"><button type="button" class="btn g" data-dialog-cancel>'+esc(options.cancelText||'إلغاء')+'</button><button type="'+(isConfirm?'button':'submit')+'" class="btn app-dialog-primary '+(options.danger?'app-dialog-danger':'')+'" data-dialog-accept>'+esc(options.acceptText||(isConfirm?'تأكيد':readOnly?'نسخ النص':'حفظ'))+'</button></div></section>';
  applyTranslations(overlay);
  const form=overlay.querySelector('.app-dialog-card');
  const input=overlay.querySelector('.app-dialog-field');
  const finish=value=>{
   if(settled)return;settled=true;
   document.removeEventListener('keydown',onKey);
   overlay.remove();
   if(window._activeOverlayClose===close||window._activeOverlayClose===null)window._activeOverlayClose=previousClose||null;
   if(previousFocus&&previousFocus.isConnected&&typeof previousFocus.focus==='function'){try{previousFocus.focus()}catch(error){}}
   resolve(value);
  };
  const close=()=>finish(isConfirm?false:null);
  const onKey=event=>{
   if(event.key==='Escape'){event.preventDefault();close();return}
   if(event.key==='Tab'){
    const focusable=[...overlay.querySelectorAll('button:not([disabled]),textarea:not([disabled]),input:not([disabled]),select:not([disabled]),[tabindex]:not([tabindex="-1"])')].filter(node=>!node.hidden);
    if(!focusable.length)return;
    const first=focusable[0],last=focusable[focusable.length-1];
    if(!overlay.contains(document.activeElement)){event.preventDefault();first.focus()}
    else if(event.shiftKey&&document.activeElement===first){event.preventDefault();last.focus()}
    else if(!event.shiftKey&&document.activeElement===last){event.preventDefault();first.focus()}
   }
  };
  overlay.addEventListener('click',event=>{if(event.target===overlay)close()});
  overlay.querySelector('[data-dialog-cancel]').onclick=close;
  overlay.querySelector('[data-dialog-accept]').onclick=async()=>{
   if(isConfirm){finish(true);return}
   if(readOnly){
    try{if(navigator.clipboard&&navigator.clipboard.writeText){await navigator.clipboard.writeText(copyValue);toast('تم نسخ النص')}else toast('اضغط مطولاً على النص لتحديده ونسخه')}catch(error){toast('اضغط مطولاً على النص لتحديده ونسخه')}
    if(input){input.focus();input.select()}
    return;
   }
   finish(input?input.value:null);
  };
  if(!isConfirm&&!readOnly)form.onsubmit=event=>{event.preventDefault();finish(input?input.value:null)};
  window._activeOverlayClose=close;
  document.addEventListener('keydown',onKey);
  document.body.append(overlay);
  if(input){input.focus();if(input.setSelectionRange){const end=input.value.length;try{input.setSelectionRange(end,end)}catch(error){}}}
  else overlay.querySelector('[data-dialog-accept]').focus();
 });
}
const appPrompt=(message,initial='',options={})=>appDialog({mode:'text',title:options.title||'الخيام',message,value:initial,multiline:!!options.multiline,placeholder:options.placeholder||'اكتب هنا...',maxLength:options.maxLength||1000});
const appConfirm=(message,acceptText='تأكيد',danger=false)=>appDialog({mode:'confirm',title:'تأكيد الإجراء',message,acceptText,danger});
const appShowCopy=(value)=>appDialog({mode:'readonly',title:'نسخ نص المنشور',message:'اضغط زر النسخ، أو اضغط مطولاً على النص لتحديده.',value,multiline:true,acceptText:'نسخ النص'});
function theme(){const d=S.dark===null?matchMedia('(prefers-color-scheme:dark)').matches:S.dark;document.documentElement.dataset.theme=d?'dark':'light';const th=$('#th');if(th)th.innerHTML=ic(d?'sun':'moon',18)}
const ROOT_TABS=new Set(['home','reels','friends','marketplace','chat','profile','notifs']);
window._pageStack=window._pageStack&&window._pageStack.length?window._pageStack:[S.tab||'home'];
function go(t,options={}){
 if(!t)return;
 if(S.tab==='live'&&t!=='live')stopLivePreview();
 const root=!!options.root;
 if(t==='profile')S.profileViewId=options.profileId===undefined?0:(Number(options.profileId)||0);
 if(root)window._pageStack=[t];
 else if(window._pageStack[window._pageStack.length-1]!==t)window._pageStack.push(t);
 if(window._pageStack.length>24)window._pageStack=window._pageStack.slice(-24);
 if(t==='chat'&&!options.openThread)S.chatOpen=false;
 S.tab=t;
 // Navigation is transient UI state. Do not JSON-serialize the complete media-heavy app state on every route change.
 draw();
 const view=$('#v');if(view&&view.animate)view.animate([{opacity:0,transform:'translateY(8px)'},{opacity:1,transform:'none'}],{duration:210,easing:'ease-out'});
 window.scrollTo({top:0,behavior:'auto'});
}
function openUserProfile(id){go('profile',{profileId:Number(id)||0})}

function chatUnreadCount(){return Object.values(S.chats||{}).reduce((total,messages)=>total+(Array.isArray(messages)?messages.filter(message=>message&&message.f&&!message.read).length:0),0)}
function markChatRead(id){const messages=Array.isArray(S.chats&&S.chats[id])?S.chats[id]:[];let changed=false;messages.forEach(message=>{if(message&&message.f&&!message.read){message.read=true;changed=true}});return changed}
function nav(){
 const rq=S.reqs.length,un=S.notifs.filter(n=>!n.r).length,chatUn=chatUnreadCount();
 const bottomNav=$('#nv');
 if(bottomNav){
  bottomNav.innerHTML=[['home','home','الرئيسية',0],['reels','video','المقاطع',0],['friends','users','الأصدقاء',rq],['marketplace','bag','السوق',0],['profile','menu','الملف الشخصي',0]].map(([k,i,l,b])=>{
   const visual=k==='profile'?av(0,'nav-profile-avatar'):ic(i,24);
   return `<button type="button" data-t="${k}" class="${S.tab===k?'on':''}" aria-label="${l}${b?'، '+b+' طلبات صداقة':''}" title="${l}">${visual}${b?`<b class="bd" role="status" aria-label="${b} طلبات صداقة" title="${b} طلبات صداقة">${b}</b>`:''}</button>`;
  }).join('');
  bottomNav.onclick=e=>{const b=e.target.closest('button[data-t]');if(!b||!bottomNav.contains(b))return;e.preventDefault();e.stopPropagation();go(b.dataset.t,{root:true})};
  bottomNav.querySelectorAll('.nav-profile-avatar img').forEach(image=>{image.onerror=()=>{const avatar=image.closest('.nav-profile-avatar');if(!avatar||!image.isConnected)return;image.remove();avatar.textContent=avatar.dataset.initial||''}});
 }
 const badge=$('#top-unread');if(badge){badge.textContent=un>9?'9+':String(un);badge.hidden=!un}
 const messageBadge=$('#top-message-unread');if(messageBadge){messageBadge.textContent=chatUn>9?'9+':String(chatUn);messageBadge.hidden=!chatUn}
}
function postAge(item){
 const stamp=Number(item&&item.createdAt);
 if(!Number.isFinite(stamp)||stamp<=0)return item&&item.ts?String(item.ts):'الآن';
 const seconds=Math.max(0,Math.floor((Date.now()-stamp)/1000));
 if(seconds<60)return 'الآن';
 if(seconds<3600)return 'منذ '+Math.floor(seconds/60)+' دقيقة';
 if(seconds<86400)return 'منذ '+Math.floor(seconds/3600)+' ساعة';
 if(seconds<604800)return 'منذ '+Math.floor(seconds/86400)+' يوم';
 try{return new Date(stamp).toLocaleDateString('ar-MR',{day:'numeric',month:'short'})}catch(e){return 'منذ مدة'}
}
function postAgeCompact(item){
 const stamp=Number(item&&item.createdAt),digits=value=>String(value).replace(/\d/g,d=>'٠١٢٣٤٥٦٧٨٩'[Number(d)]);
 if(!Number.isFinite(stamp)||stamp<=0)return item&&item.ts?String(item.ts):'الآن';
 const seconds=Math.max(0,Math.floor((Date.now()-stamp)/1000));
 if(seconds<60)return 'الآن';
 if(seconds<3600)return digits(Math.floor(seconds/60))+' د';
 if(seconds<86400)return digits(Math.floor(seconds/3600))+' س';
 if(seconds<604800)return digits(Math.floor(seconds/86400))+' ي';
 try{return new Date(stamp).toLocaleDateString('ar-MR',{day:'numeric',month:'short'})}catch(e){return 'منذ مدة'}
}
function toggleReelLike(id,item,index,button){
 id=String(id);const wasLiked=S.likedReels.includes(id),oldLiked=S.likedReels.slice(),hadCount=Object.prototype.hasOwnProperty.call(S.reelLikeCounts,id),oldCount=S.reelLikeCounts[id];
 const base=item&&item.local?0:(Math.max(0,Number(index)||0)+1)*12,current=hadCount?Number(oldCount)||0:base;
 if(wasLiked)S.likedReels=S.likedReels.filter(value=>value!==id);else S.likedReels.push(id);
 S.reelLikeCounts[id]=Math.max(0,current+(wasLiked?-1:1));
 if(!save()){
  S.likedReels=oldLiked;if(hadCount)S.reelLikeCounts[id]=oldCount;else delete S.reelLikeCounts[id];
  toast('تعذر حفظ التفاعل؛ لم يتغير المقطع.');return false;
 }
 if(button){button.classList.toggle('on',!wasLiked);const count=button.querySelector('.reel-action-count');if(count)count.textContent=String(S.reelLikeCounts[id])}
 return true;
}
function findCommentById(items,id){const stack=(Array.isArray(items)?items:[]).slice().reverse(),seen=new Set();let visited=0;while(stack.length&&visited<10000){const comment=stack.pop();if(!comment||typeof comment!=='object'||seen.has(comment))continue;seen.add(comment);visited++;if(String(comment.id)===String(id))return comment;if(Array.isArray(comment.replies)){for(let i=Math.min(comment.replies.length,100)-1;i>=0;i--)stack.push(comment.replies[i])}}return null}
function collectFriendCommentActivity(items,friendIds,parent=null,depth=0,output=[]){
 const list=Array.isArray(items)?items:[];
 list.forEach(comment=>{
  if(!comment||typeof comment!=='object')return;
  if(friendIds.has(Number(comment.u)))output.push({comment,parent,depth});
  if(depth<6&&Array.isArray(comment.replies)&&comment.replies.length){
   collectFriendCommentActivity(comment.replies,friendIds,comment,depth+1,output);
  }
 });
 return output;
}
function shortCommentAge(comment){
 const stamp=Number(comment&&comment.createdAt);
 if(!Number.isFinite(stamp)||stamp<=0)return comment&&comment.ts?String(comment.ts):'الآن';
 const minutes=Math.max(0,Math.floor((Date.now()-stamp)/60000));
 const digits=value=>String(value).replace(/\d/g,d=>'٠١٢٣٤٥٦٧٨٩'[Number(d)]);
 if(minutes<1)return 'الآن';
 if(minutes<60)return digits(minutes)+' د';
 const hours=Math.floor(minutes/60);
 if(hours<24)return digits(hours)+' س';
 const days=Math.floor(hours/24);
 return digits(days)+' ي';
}
let inlineReplyTarget=null;
function commentMarkup(p,comment,depth=0,parentComment=null,compactPreview=false){
 const mine=Number(comment.u)===0,liked=!!comment.likedByMe,likes=Math.max(0,Number(comment.likes)||0),pinned=!!comment.pinned;
 const authorName=String(U(comment.u).n||'مستخدم');
 const replyTarget=parentComment?String(U(parentComment.u).n||'مستخدم'):String(comment.replyToName||'');
 const mention=depth>0&&replyTarget?'<span class="comment-mention">@'+esc(replyTarget)+'</span> ':'';
 const voice=comment.audio?'<div class="voice-comment-bubble"><div class="voice-wave" aria-hidden="true">'+Array.from({length:24},(_,i)=>'<i style="--wave:'+(3+((i*7+Math.floor(i/3)*5)%13))+'px"></i>').join('')+'</div><audio class="comment-audio" controls preload="none" src="'+esc(safeSrc(comment.audio))+'" aria-label="تعليق صوتي">تعذر تشغيل التسجيل في هذا المتصفح.</audio></div>':'';
 const arabicCount=value=>String(value).replace(/\d/g,d=>'٠١٢٣٤٥٦٧٨٩'[Number(d)]);
 const likeEmoji=String(comment.likeEmoji||comment.reactionEmoji||'👍').slice(0,8);
 const primaryActions='<div class="comment-actions comment-meta-row"><time class="comment-time">'+esc(shortCommentAge(comment))+'</time><button type="button" class="comment-inline-like '+(liked?'on':'')+'" data-a="comment-like" data-comment-id="'+esc(comment.id)+'" aria-label="الإعجاب بالتعليق"><span class="comment-inline-like-icon">'+outlineLikeIcon(14)+'</span><span>أعجبني</span></button><button type="button" class="comment-preview-reply" data-a="comment-reply" data-comment-id="'+esc(comment.id)+'">رد</button>'+(likes?'<span class="comment-like-summary"><b>'+arabicCount(likes)+'</b><span aria-hidden="true">'+esc(likeEmoji)+'</span></span>':'')+'</div>';
 const extraActions=compactPreview?'':((mine?'<div class="comment-extra-actions"><button type="button" data-a="comment-edit" data-comment-id="'+esc(comment.id)+'">تعديل</button><button type="button" data-a="comment-delete" data-comment-id="'+esc(comment.id)+'">حذف</button></div>':'<div class="comment-extra-actions"><button type="button" data-a="comment-report" data-comment-id="'+esc(comment.id)+'">إبلاغ</button></div>')+
 (Number(p.u)===0?'<div class="comment-extra-actions"><button type="button" data-a="comment-pin" data-comment-id="'+esc(comment.id)+'">'+(pinned?'إلغاء التثبيت':'تثبيت')+'</button></div>':''));
 const nested=Array.isArray(comment.replies)?comment.replies:[];
 const replies=depth<6&&!comment.repliesTruncated?nested.map(reply=>commentMarkup(p,reply,depth+1,comment,compactPreview)).join(''):'';
 const hiddenReplies=Math.max(0,Number(comment.hiddenReplyCount)||((depth>=6||comment.repliesTruncated)?nested.length:0));
 const hiddenNote=hiddenReplies?'<small class="comment-time comment-hidden-note">يوجد '+hiddenReplies+' رد إضافي لم يُعرض لتخفيف التحميل.</small>':'';
 return '<div class="comment-card '+(pinned?'is-pinned ':'')+(compactPreview?'is-compact-preview':'')+'" style="--comment-depth:'+Math.min(depth,3)+'">'+(pinned?'<span class="comment-pinned-label">تعليق مثبت</span>':'')+
 '<div class="comment-main"><div class="comment-avatar-wrap">'+av(comment.u,'comment-avatar')+'</div><div class="comment-content"><div class="cm comment-bubble"><b class="comment-author">'+esc(authorName)+'</b><p class="comment-text">'+mention+esc(comment.t||'')+'</p></div>'+voice+primaryActions+extraActions+'</div></div>'+
 (replies?'<div class="comment-replies">'+replies+'</div>':'')+hiddenNote+'</div>';
}
function pollMarkup(p){
 if(!p.poll||!Array.isArray(p.poll.options)||p.poll.options.length<2)return '';
 const opts=p.poll.options,total=opts.reduce((n,o)=>n+(Number(o.v)||0),0),my=Number.isInteger(p.poll.my)?p.poll.my:null;
 return '<div class="post-poll" role="group" aria-label="استطلاع رأي">'+opts.map((o,i)=>{
  const v=Number(o.v)||0,pct=total?Math.round(v*100/total):0;
  return '<button type="button" class="post-poll-option'+(my===i?' is-mine':'')+'" data-poll-vote="'+i+'" aria-pressed="'+(my===i)+'">'+(my!==null?'<i style="width:'+pct+'%"></i>':'')+'<span>'+esc(o.t)+(my===i?' ✓':'')+'</span>'+(my!==null?'<b>'+pct+'٪</b>':'')+'</button>';
 }).join('')+'<div class="post-poll-total">'+total+' '+(total===1?'صوت':'أصوات')+(my!==null?' · اضغط على اختيارك لإلغاء التصويت':'')+'</div></div>';
}
function post(p,options={}){
  const mine=Number(p.u)===0,authorId=Number(p.u)||0,u=U(authorId),profile=(S.friendProfiles&&S.friendProfiles[String(authorId)])||{},sv=S.saved.some(id=>String(id)===String(p.id)),t=tot(p),entries=reactionEntries(p),reactionBadges=entries.slice().sort((a,b)=>{const order=kind=>kind==='أعجبني'?0:kind==='أحببته'?1:2;return order(a[0])-order(b[0])||Number(b[1])-Number(a[1])}).slice(0,2);
  const isFollowing=authorId>0&&(Array.isArray(S.following)&&S.following.includes(authorId));
  const verified=!!(p.verified||profile.verified||profile.isVerified||(Array.isArray(S.verifiedUsers)&&S.verifiedUsers.map(Number).includes(authorId)));
  const isLive=!!(p.live||p.isLive||profile.live||profile.isLive);
  const authorName=String(u.n||'مستخدم');
  const followMarkup=!mine&&!isFollowing?'<button type="button" class="post-follow-btn" data-profile-follow="'+authorId+'">متابعة</button>':'';
  const followSeparator=followMarkup?'<span class="post-name-dot">·</span>':'';
  const verifiedMarkup=verified?'<span class="post-verified-badge" title="حساب موثّق" aria-label="حساب موثّق">✓</span>':'';
  const items=(Array.isArray(p.media)&&p.media.length?p.media:(p.imgs&&p.imgs.length?p.imgs:(p.img?[p.img]:[])).map(src=>({type:'image',src}))).slice(0,4);
  const media=items.length?'<div class="post-grid '+(items.length===1?'one':items.length===3?'three':items.length===4?'four':'')+'">'+items.map(item=>{
   const type=typeof item==='string'?'image':(item&&item.type)||'image';
   const raw=typeof item==='string'?item:(item&&item.src)||'';
   const src=type==='video'?safeVideoSrc(raw):safeImageSrc(raw);
   return type==='video'?'<video src="'+esc(src)+'" controls playsinline preload="none" aria-label="فيديو المنشور"></video>':'<img src="'+esc(src)+'" loading="lazy" decoding="async" alt="صورة منشور">';
  }).join('')+'</div>':'';
  const audience=p.audience||'عام';
  const comments=Array.isArray(p.c)?p.c:[];
  const commentBudget={left:1000};
  comments.forEach((comment,index)=>ensureCommentData(comment,String(p.id)+'-'+index,0,commentBudget));
  const orderedComments=comments.slice().sort((a,b)=>Number(!!b.pinned)-Number(!!a.pinned));
  const friendIds=new Set((Array.isArray(S.friends)?S.friends:[]).map(Number));
  const friendActivity=collectFriendCommentActivity(orderedComments,friendIds);
  const hasFriendActivity=friendActivity.length>0;
  const prominentFriendActivity=friendActivity.slice().sort((a,b)=>
   Number(!!b.comment.pinned)-Number(!!a.comment.pinned)||
   (Number(b.comment.createdAt)||0)-(Number(a.comment.createdAt)||0)
  )[0]||null;
  const shownComments=prominentFriendActivity?[prominentFriendActivity]:[];
  const friendQuickComposer=hasFriendActivity?'<button type="button" class="friend-comment-quick" data-a="cm" aria-label="اكتب تعليقاً"><span class="friend-comment-avatar">'+av(0)+'</span><span class="friend-comment-input"><span class="friend-comment-placeholder">اكتب تعليقاً...</span><span class="friend-comment-plus" aria-hidden="true">+</span></span></button>':'';
  const commentListMarkup=shownComments.length?'<div class="comment-list is-friend-preview">'+shownComments.map(activity=>commentMarkup(p,activity.comment,activity.depth,activity.parent,true)).join('')+'</div>':'';
  const commentSection=hasFriendActivity?'<section class="post-comments-block is-friend-preview">'+commentListMarkup+friendQuickComposer+'</section>':'';
  const postText=String(p.t||'');
  const needsExpansion=postText.length>230||(postText.match(/\n/g)||[]).length>4;
  const textMarkup=postText?'<div class="post-text-wrap'+(needsExpansion?' is-collapsed':'')+'"><p class="pt" style="margin:8px 0 3px;white-space:pre-wrap">'+tag(postText)+'</p>'+(needsExpansion?'<button type="button" class="post-text-expand" data-post-expand aria-expanded="false">... المزيد</button>':'')+'</div>':'';
  const poll=pollMarkup(p);
  const fallbackVisual=p.i&&!items.length?(/أتاي|قهوة|صباح/.test(postText)?'<div class="pimg tea-post-visual" role="img" aria-label="جلسة أتاي موريتاني صباحية"><div class="tea-visual-copy"><small>صباح الخير · نواكشوط</small><strong>أتاي الصباح</strong><span>جلسة هادئة قبل بداية اليوم</span></div><span class="tea-visual-cup" aria-hidden="true">🫖</span><span class="tea-visual-flag" aria-hidden="true">🇲🇷</span></div>':'<div class="pimg text-post-visual" role="img" aria-label="بطاقة منشور من الخيام"><strong>حكاية من الخيام</strong><span>تواصل · إبداع · استثمار</span></div>'):'';
  const ownerActions=mine?'<button type="button" data-a="edit">تعديل المنشور</button><button type="button" data-a="del">حذف المنشور</button>':'<button type="button" data-a="hide">إخفاء المنشور</button><button type="button" data-a="notinterested">لست مهتماً</button><button type="button" data-a="report">إبلاغ عن المنشور</button>';
  const reactionPeople=REX.flatMap(kind=>Array.isArray(p.reactionUsers&&p.reactionUsers[kind])?p.reactionUsers[kind]:[]).filter(user=>user&&String(user.name||'').trim()).reduce((list,user)=>{const id=String(user.id??user.name);if(!list.some(item=>item.id===id))list.push({id,name:String(user.name).trim()});return list},[]);
  if(p.my&&!reactionPeople.some(user=>user.id==='0'))reactionPeople.unshift({id:'0',name:String(S.me.n||'أنا')});
  reactionPeople.sort((a,b)=>a.id==='0'?-1:b.id==='0'?1:0);
  const peopleLabel=reactionPeople.length?reactionPeople.slice(0,2).map(user=>user.id==='0'?'أنت':user.name).join(' و ')+(reactionPeople.length>2?' وآخرون':''):'';
  const arabicDigits=value=>String(value).replace(/\d/g,d=>'٠١٢٣٤٥٦٧٨٩'[Number(d)]);
  const formatComments=count=>count===1?'١ تعليق':count===2?'٢ تعليقان':arabicDigits(count)+' تعليقاً';
  const formatShares=count=>count===1?'١ مشاركة':count===2?'٢ مشاركتان':arabicDigits(count)+' مشاركة';
  const reactionSummary=t>0?'<button type="button" class="post-reaction-summary" data-a="reaction-details" data-r="all" aria-label="عرض '+t+' تفاعلاً"><span class="post-reaction-icons" aria-hidden="true">'+reactionBadges.map(([kind])=>'<span class="post-reaction-badge '+(kind==='أعجبني'?'is-like':kind==='أحببته'?'is-love':'is-other')+'">'+(kind==='أحببته'?'<svg class="post-reaction-heart-svg" viewBox="0 0 24 24" aria-hidden="true"><path d="M20.8 4.7a5.5 5.5 0 0 0-7.8 0L12 5.8l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.4 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z" fill="#fff"/></svg>':reactionIcon(kind,14))+'</span>').join('')+'</span><span class="post-reaction-count">'+arabicDigits(t)+'</span><span class="post-reaction-copy">'+esc(''+arabicDigits(t)+' تفاعلاً')+'</span></button>':'<span class="post-reaction-empty"></span>';
  const statLabels=[];if(comments.length)statLabels.push(formatComments(comments.length));const shareTotal=Math.max(0,Number(p.sh)||0);if(shareTotal)statLabels.push(formatShares(shareTotal));
  const statMeta=statLabels.length?'<span class="post-stat-meta">'+statLabels.map(label=>'<span>'+label+'</span>').join('')+'</span>':'';
  const authorHeader=options.hideAuthor?'':'<div class="row post-author"><button type="button" class="avatar-profile-link" data-profile-open="'+authorId+'" aria-label="فتح ملف '+esc(authorName)+'"><span class="post-avatar-wrap">'+av(authorId)+(isLive?'<span class="post-live-badge">LIVE</span>':'')+'</span></button>'+
   '<div class="post-author-main"><div class="post-author-title"><button type="button" class="post-author-name" data-profile-open="'+authorId+'">'+esc(authorName)+'</button>'+verifiedMarkup+followSeparator+followMarkup+'</div><div class="post-meta-line"><time>'+esc(postAgeCompact(p))+'</time><span class="post-meta-separator">·</span><span class="post-meta-globe" title="'+esc(audience)+'">'+ic('globe',14)+'</span></div></div>'+
   '<div class="post-head-actions"><div class="post-more"><button type="button" data-a="more" aria-label="خيارات المنشور" aria-haspopup="true">•••</button><div class="post-menu">'+ownerActions+'<button type="button" data-a="sv">'+(sv?'إزالة من المحفوظات':'حفظ المنشور')+'</button><button type="button" data-a="sh">مشاركة المنشور</button><button type="button" data-a="copylink">نسخ رابط المنشور</button><button type="button" data-a="copy">نسخ نص المنشور</button></div></div><button type="button" class="post-hide-btn" data-a="hide" aria-label="إخفاء المنشور" title="إخفاء المنشور">×</button></div></div>';
  return '<article class="c post-card'+(!commentSection?' is-compact-end':'')+'" id="post-'+esc(p.id)+'" data-p="'+esc(p.id)+'">'+authorHeader+
   textMarkup+poll+media+fallbackVisual+
   '<div class="post-stats">'+reactionSummary+statMeta+'</div>'+
   '<div class="acts post-action-bar"><div class="rw"><button type="button" data-a="like" aria-label="'+esc(p.my||'أعجبني')+'" aria-expanded="false" class="like-action '+(p.my?'on':'')+' '+(window._pop===p.id&&p.my?'pop':'')+'"><span class="like-symbol '+(p.my?'is-selected':'')+'">'+(p.my?reactionIcon(p.my,19):outlineLikeIcon(20))+'</span><span class="like-label">'+esc(p.my||'أعجبني')+'</span></button><div class="rx" role="group" aria-label="اختيار نوع التفاعل">'+REX.map(r=>'<button type="button" data-a="rx" data-r="'+esc(r)+'" aria-label="'+esc(r)+'" title="'+esc(r)+'" class="'+(p.my===r?'selected':'')+'" aria-pressed="'+(p.my===r?'true':'false')+'"><span>'+reactionIcon(r,21)+'</span><small>'+r+'</small></button>').join('')+'</div></div>'+
   '<button type="button" data-a="cm" aria-label="التعليق">'+ic('chat',19)+'<span>تعليق</span></button><button type="button" data-a="sh" aria-label="مشاركة المنشور">'+'<svg class="ic" width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 18v-1a6 6 0 0 1 6-6h5M14 6l4 5-4 5"/></svg>'+'<span>مشاركة</span></button></div>'+
   commentSection+'</article>';
}
const POST_PAGE_SIZE=12;
function paginatedPosts(items,key,emptyMarkup){
 const list=Array.isArray(items)?items:[];
 if(!list.length)return emptyMarkup||'<div class="c mu">لا توجد منشورات للعرض حالياً.</div>';
 const id=String(key||'posts').slice(0,180);
 const limits=window._postLimits||(window._postLimits={});
 if(!Object.prototype.hasOwnProperty.call(limits,id)){
  const keys=Object.keys(limits);
  while(keys.length>=24)delete limits[keys.shift()];
  limits[id]=POST_PAGE_SIZE;
 }
 const limit=Math.max(POST_PAGE_SIZE,Math.min(5000,Math.floor(Number(limits[id])||POST_PAGE_SIZE)));
 const visible=list.slice(0,limit),remaining=Math.max(0,list.length-visible.length);
 const profileKey=/^profile:(\d+):/.exec(id),profileOwnerId=profileKey?Number(profileKey[1]):null;
  let markup=visible.map(item=>post(item,{hideAuthor:profileOwnerId!==null&&Number(item.u)===profileOwnerId})).join('');
 if(remaining){
  markup+='<div class="post-load-more"><button type="button" class="btn" data-post-more="'+esc(id)+'">عرض المزيد من المنشورات ('+Math.min(POST_PAGE_SIZE,remaining)+')</button><small>عُرض '+visible.length+' من '+list.length+' منشوراً</small></div>';
 }
 return markup;
}
function home(){const q=(window._q||'').trim();
 const ownActiveStories=S.myStories.filter(storyIsActive);
 let ps=S.posts.filter(p=>!S.hiddenPosts.includes(p.id)&&!S.blockedUsers.includes(Number(p.u))&&postMatchesPreferences(p)&&(!q||String(p.t||'').toLocaleLowerCase().includes(q.toLocaleLowerCase())||U(p.u).n.includes(q))&&(p.u===0||canSeeProfileAudience(Number(p.u),p.audience||'عام',false)));
 if(S.feedMode==='friends')ps=ps.filter(p=>S.friends.includes(p.u)||p.u===0);
 if(S.feedMode==='suggested')ps=ps.filter(p=>(S.interests||[]).some(x=>String(p.t||'').toLocaleLowerCase().includes(String(x).toLocaleLowerCase()))||p.demo);
 if(S.feedMode==='pages')ps=ps.filter(p=>p.pageId&&S.followedPages.includes(Number(p.pageId)));
 if(S.feedMode==='groups')ps=ps.filter(p=>p.groupId&&S.joinedGroups.includes(Number(p.groupId)));
 if(S.activeGroup&&S.feedMode==='groups')ps=ps.filter(p=>Number(p.groupId)===Number(S.activeGroup));
 if(S.activePage&&S.feedMode==='pages')ps=ps.filter(p=>Number(p.pageId)===Number(S.activePage));
 ps.sort((a,b)=>(Number(b.createdAt)||0)-(Number(a.createdAt)||0));
 const groupDestinations=GROUPS.concat(S.myGroups||[]).filter(g=>S.joinedGroups.includes(Number(g.id)));
 const pageDestinations=PAGES.concat(S.myPages||[]).filter(p=>S.followedPages.includes(Number(p.id)));
 const composerDestination= S.feedMode==='groups'&&S.activeGroup?'group:'+S.activeGroup:S.feedMode==='pages'&&S.activePage?'page:'+S.activePage:'timeline';
 const destinationOptions='<option value="timeline" '+(composerDestination==='timeline'?'selected':'')+'>ملفي الشخصي</option>'+groupDestinations.map(g=>'<option value="group:'+Number(g.id)+'" '+(composerDestination==='group:'+g.id?'selected':'')+'>مجموعة: '+esc(g.n)+'</option>').join('')+pageDestinations.map(p=>'<option value="page:'+Number(p.id)+'" '+(composerDestination==='page:'+p.id?'selected':'')+'>صفحة: '+esc(p.n)+'</option>').join('');
 return ` <div class="composer-launch c"><div class="row composer-trigger"><button type="button" class="avatar-profile-link composer-avatar-link" data-profile-open="0" aria-label="فتح ملفي الشخصي">${av(0)}</button><button type="button" id="composer-open" class="composer-entry">بماذا تفكر يا ${esc(S.me.n)}؟</button><button type="button" id="composer-photo-open" class="composer-photo-open" aria-label="إضافة صورة أو فيديو">${ic('image',22)}</button></div></div>
 <div class="stories-section"><div class="stories"><div class="st st-own" data-id="0" data-story="قصتك"><div class="st-own-cover">${ownActiveStories.length?(ownActiveStories[ownActiveStories.length-1].img?'<img src="'+esc(safeSrc(ownActiveStories[ownActiveStories.length-1].img))+'" alt="" loading="lazy">':'<span class="story-video-thumb" aria-label="قصة فيديو">▶</span>'):av(0)}</div><div class="st-own-action"><span class="st-add-plus">${ic('plus',18)}</span><small>${ownActiveStories.length?'قصتك':'أضف قصة'}</small></div></div>${FR.map(f=>`<div class="st" style="background-image:linear-gradient(0deg,#06140b99,transparent 68%),url('${(STORY_MEDIA[f.id]||[{img:photo(f.id)}])[0].img}')" data-id="${f.id}" data-story="${esc(f.n)}"><b><img src="${photo(f.id)}" alt="" style="width:100%;height:100%;object-fit:cover;border-radius:50%"></b>${esc(f.n.split(' ')[0])}</div>`).join('')}</div></div>
 <div class="feed-tools home-feed-filters"><button data-feed="latest" class="${S.feedMode==='latest'?'on':''}">الأحدث</button><button data-feed="friends" class="${S.feedMode==='friends'?'on':''}">الأصدقاء</button><button data-feed="suggested" class="${S.feedMode==='suggested'?'on':''}">مقترح لك</button></div>
 ${paginatedPosts(ps,'home:'+S.feedMode+':'+(S.activeGroup||0)+':'+(S.activePage||0)+':'+q.toLocaleLowerCase(),'<div class="c mu">لا توجد منشورات مطابقة. جرّب كلمة أخرى.</div>')}
 <div class="compose-layer" id="compose-layer" aria-hidden="true"><button class="compose-backdrop" id="compose-backdrop" aria-label="إغلاق"></button><section class="compose-sheet" role="dialog" aria-modal="true" aria-label="إنشاء منشور">
  <div class="compose-sheet-head"><b>إنشاء منشور</b><button type="button" id="compose-close" aria-label="إغلاق">×</button></div>
  <div class="row compose-identity">${av(0)}<div><b>${esc(S.me.n)}</b><div class="mu">شارك لحظتك مع الآخرين</div></div></div>
  <textarea id="nt" rows="4" placeholder="بماذا تفكر؟ اكتب ما تريد مشاركته..."></textarea><div id="pv" class="composer-preview"></div>
  <div class="compose-options">
   <label class="compose-action" for="nfile">${ic('image',20)}<span>إضافة صور وفيديو</span><input type="file" id="nfile" accept="image/*,video/*" multiple hidden></label>
   <label class="compose-select"><span>${ic('heart',18)} الشعور</span><select id="nf" aria-label="الشعور"><option value="">اختر شعورك</option><option value="سعيد">سعيد</option><option value="ممتن">ممتن</option><option value="متحمس">متحمس</option><option value="متعب">متعب</option><option value="يحتفل">يحتفل</option><option value="يستمع إلى الموسيقى">يستمع إلى الموسيقى</option></select></label>
   <label class="compose-select"><span>${ic('globe',18)} الجمهور</span><select id="post-audience" aria-label="من يمكنه رؤية المنشور"><option value="عام" ${S.privacy.defaultAudience==='عام'?'selected':''}>عام</option><option value="الأصدقاء" ${S.privacy.defaultAudience==='الأصدقاء'?'selected':''}>الأصدقاء</option><option value="المقربون" ${S.privacy.defaultAudience==='المقربون'?'selected':''}>المقربون</option><option value="أنا فقط" ${S.privacy.defaultAudience==='أنا فقط'?'selected':''}>أنا فقط</option></select></label>
   <label class="compose-select"><span>نشر إلى</span><select id="post-destination" aria-label="مكان نشر المنشور">${destinationOptions}</select></label>
  </div>
  <div class="compose-location-row"><label for="post-location">⌖ الموقع</label><input id="post-location" type="text" maxlength="70" placeholder="مثلاً: نواكشوط، تفرغ زينة"></div>
  <div class="compose-tag-row"><details><summary>الإشارة إلى أصدقاء</summary><div class="compose-tag-options" id="post-tags">${S.friends.filter(id=>!S.blockedUsers.includes(id)).map(id=>'<label><input type="checkbox" value="'+id+'"><span>'+esc(U(id).n)+'</span></label>').join('')||'<small class="mu">أضف أصدقاء أولاً</small>'}</div></details></div>
  <div class="compose-poll-row"><details><summary>إضافة استطلاع رأي</summary><div class="compose-poll-options" id="post-poll-options"><small class="mu">اكتب سؤالك في المنشور، ثم أضف خيارين على الأقل.</small><input type="text" maxlength="50" data-poll-option placeholder="الخيار الأول"><input type="text" maxlength="50" data-poll-option placeholder="الخيار الثاني"><input type="text" maxlength="50" data-poll-option placeholder="الخيار الثالث (اختياري)"><input type="text" maxlength="50" data-poll-option placeholder="الخيار الرابع (اختياري)"></div></details></div>
  <div class="compose-footer"><button type="button" class="btn g" id="compose-cancel">إلغاء</button><button type="button" class="btn" id="pub">نشر</button></div>
 </section></div>`}
const isCloseFriend=id=>Array.isArray(S.closeFriends)&&S.closeFriends.includes(Number(id));
function friends(){
 const sug=FR.filter(f=>!S.friends.includes(f.id)&&!S.reqs.includes(f.id)&&!S.sentReqs.includes(f.id)&&!S.blockedUsers.includes(f.id));
 const row=(f,b,kind='')=>{
  if(!f)return '';
  if(kind==='friend-request-card')return '<div class="fr friend-request-card">'+av(f.id)+'<div class="friend-request-info"><b class="friend-display-name">'+esc(f.n)+'</b><div class="friend-actions">'+b+'</div></div></div>';
  return '<div class="fr">'+av(f.id)+'<b class="friend-display-name">'+esc(f.n)+'</b><div class="friend-actions">'+b+'</div></div>';
 };
 return '<div class="c"><h3>طلبات الصداقة الواردة ('+S.reqs.length+')</h3>'+
  (S.reqs.map(id=>row(FR.find(f=>f.id===id),'<button class="btn" data-ok="'+id+'">تأكيد</button><button class="btn g" data-no="'+id+'">حذف</button>','friend-request-card')).join('')||'<p class="mu">لا توجد طلبات جديدة.</p>')+'</div>'+
  '<div class="c"><h3>الطلبات المرسلة ('+S.sentReqs.length+')</h3>'+
  (S.sentReqs.map(id=>row(FR.find(f=>f.id===id),'<button class="btn g" data-cancel-request="'+id+'">إلغاء الطلب</button>')).join('')||'<p class="mu">لا توجد طلبات مرسلة.</p>')+'</div>'+
  '<div class="c"><h3>أشخاص قد تعرفهم</h3>'+
  (sug.map(f=>row(f,'<button class="btn" data-add="'+f.id+'">إضافة</button>')).join('')||'<p class="mu">لا توجد اقتراحات جديدة.</p>')+'</div>'+
  '<div class="c"><h3>أصدقاؤك ('+S.friends.length+')</h3><p class="mu">المقربون: '+S.friends.filter(isCloseFriend).length+' · اختر «المقربون» من الجمهور لتنشر لهم وحدهم.</p>'+
  (S.friends.map(id=>row(FR.find(f=>f.id===id),'<button class="btn g" data-msg="'+id+'">رسالة</button><button class="btn g close-friend-toggle'+(isCloseFriend(id)?' on':'')+'" data-close="'+id+'" aria-pressed="'+isCloseFriend(id)+'">'+(isCloseFriend(id)?'★ مقرّب':'☆ مقرّب')+'</button><button class="btn g" data-rm="'+id+'">إزالة</button>')).join('')||'<p class="mu">ابدأ بإضافة أصدقاء.</p>')+'</div>';
}
function chat(){
 const id=Number(S.chat)||0,allowMessages=!!S.privacy.allowMessages;
 const friendIds=[...new Set([...(Array.isArray(S.friends)?S.friends:[]),...Object.keys(S.chats||{}).map(Number)].map(Number).filter(value=>Number.isSafeInteger(value)&&value>0))];
 const chatFriends=FR.filter(friend=>S.friends.includes(friend.id)).sort((a,b)=>a.n.localeCompare(b.n,'ar'));
 const timestampOf=message=>Number(message&&message.ts)||Number(message&&message.createdAt)||0;
 const people=friendIds.map(friendId=>{
  const messages=Array.isArray(S.chats&&S.chats[friendId])?S.chats[friendId]:[];
  const last=messages.length?messages[messages.length-1]:null;
  const touched=Number(S.chatTouched&&S.chatTouched[friendId])||0;
  return {id:friendId,user:FR.find(friend=>friend.id===friendId)||U(friendId),messages,last,stamp:timestampOf(last)||touched};
 }).sort((a,b)=>b.stamp-a.stamp||a.id-b.id);
 const onlineStrip='<div class="tabs chat-friends-strip" aria-label="الأصدقاء وآخر المحادثات">'+
  (chatFriends.map(friend=>'<button type="button" data-ch="'+friend.id+'" class="'+(S.chatOpen&&friend.id===id?'on':'')+'" aria-label="فتح محادثة '+esc(friend.n)+'"><span class="chat-friend-avatar">'+av(friend.id)+'</span><span class="chat-friend-name">'+esc(friend.n.split(' ')[0])+'</span></button>').join('')||'<span class="mu">أضف أصدقاء لبدء محادثة</span>')+'</div>';
 const timeLabel=stamp=>{
  if(!stamp)return '';
  const date=new Date(stamp),now=new Date();
  if(!Number.isFinite(date.getTime()))return '';
  if(date.toDateString()===now.toDateString())return date.toLocaleTimeString('ar-MR',{hour:'2-digit',minute:'2-digit'});
  const days=Math.floor((new Date(now.getFullYear(),now.getMonth(),now.getDate())-new Date(date.getFullYear(),date.getMonth(),date.getDate()))/86400000);
  if(days===1)return 'أمس';
  if(days>=0&&days<7)return date.toLocaleDateString('ar-MR',{weekday:'short'});
  return date.toLocaleDateString('ar-MR',{day:'numeric',month:'short'});
 };
 if(S.chatOpen){
  const messages=Array.isArray(S.chats&&S.chats[id])?S.chats[id]:[];
  const user=FR.find(friend=>friend.id===id)||U(id);
  const transcript=messages.map(message=>'<div class="m '+(message.f?'':'me')+'">'+esc(message.t)+'</div>').join('');
  const composer=allowMessages?'<div class="row chat-compose-row"><input id="mi" placeholder="اكتب رسالة..." aria-label="اكتب رسالة"><button class="btn" id="ms">إرسال</button></div>':'<div class="chat-local-note">استقبال الرسائل مغلق من إعدادات الخصوصية. فعّله لإرسال رسائل محلية في هذا النموذج.</div>';
  return onlineStrip+
   '<div class="c chat-thread-panel"><div class="chat-thread-header"><button type="button" class="chat-back-button" data-chat-back aria-label="العودة إلى المحادثات">'+ic('chevron-right',20)+'</button>'+av(id)+'<div class="chat-thread-title"><b>'+esc(user.n)+'</b><small>محادثة محفوظة على هذا الجهاز</small></div></div>'+
   '<div class="chat-local-note">الرسائل في هذه النسخة تُحفظ على هذا الهاتف فقط، ولا تصل إلى الطرف الآخر قبل ربط الحسابات والخادم.</div>'+
   '<div class="chat" id="cb">'+(transcript||'<p class="mu">ابدأ المحادثة بتحية.</p>')+(window._typ===id?'<div class="m typ"><i></i><i></i><i></i></div>':'')+'</div>'+composer+'</div>';
 }
 const rows=people.map(person=>{
  const last=person.last,preview=last?((last.f?'':'أنت: ')+String(last.t||'')).replace(/\s+/g,' ').slice(0,82):'ابدأ محادثة جديدة';
  const stamp=timeLabel(person.stamp);
  return '<button type="button" class="chat-thread-row" data-thread-open="'+person.id+'">'+
   '<span class="chat-thread-avatar">'+av(person.id)+'</span>'+
   '<span class="chat-thread-copy"><span class="chat-thread-top"><b>'+esc(person.user.n)+'</b><time>'+esc(stamp)+'</time></span><span class="chat-thread-preview">'+esc(preview)+'</span></span>'+
   '<span class="chat-thread-chevron">'+ic('chevron-left',17)+'</span></button>';
 }).join('');
 return onlineStrip+
  '<section class="c chat-inbox"><div class="chat-inbox-heading"><div><h3>المحادثات</h3><p>الأحدث أولاً</p></div><span class="chat-inbox-count">'+people.length+'</span></div>'+
  '<div class="chat-local-note">قائمة محادثاتك على هذا الجهاز، مرتّبة حسب وقت آخر رسالة.</div>'+
  '<div class="chat-thread-list">'+(rows||'<div class="chat-inbox-empty">'+ic('message-circle',30)+'<b>لا توجد محادثات بعد</b><span>ابدأ محادثة مع أحد أصدقائك لتظهر هنا</span></div>')+'</div></section>';
}
function notifs(){
 const unread=S.notifs.filter(item=>!item.r).length;
 const controls=S.notifs.length?'<div class="notifications-toolbar"><span class="notifications-unread">غير المقروء: <b>'+unread+'</b></span><span class="notifications-toolbar-actions"><button type="button" class="btn g" data-notif-read-all '+(unread?'':'disabled')+'>قراءة الكل</button><button type="button" class="btn g" data-notif-clear>مسح الكل</button></span></div>':'';
 const rows=S.notifs.map((item,index)=>{
  const info=notificationActorInfo(item),avatar=notificationAvatarMarkup(item,info);
  return '<article class="notification-page-row '+(item.r?'is-read':'is-unread')+'" data-notification-row="'+index+'">'+
   avatar+
   '<div class="notification-page-copy" dir="rtl"><b class="notification-page-actor">'+esc(info.actor)+'</b><span class="notification-page-action">'+esc(info.action)+'</span></div>'+
   '<div class="notification-menu-anchor"><button type="button" class="notification-menu-trigger" data-notif-menu="'+index+'" aria-label="خيارات الإشعار" aria-expanded="false">•••</button>'+
    '<div class="notification-options" role="menu"><button type="button" role="menuitem" data-notif-toggle-read="'+index+'">'+(item.r?'وضع كغير مقروء':'وضع كمقروء')+'</button><button type="button" role="menuitem" data-notif-delete="'+index+'">حذف الإشعار</button></div></div>'+
  '</article>';
 }).join('');
 return '<section class="notifications-screen" aria-labelledby="notifications-title">'+
  '<header class="notifications-header"><div><h1 id="notifications-title">الإشعارات</h1><p>آخر التفاعلات والنشاط في الخيام</p></div><button type="button" class="notifications-back" data-notif-back aria-label="العودة إلى الرئيسية">'+ic('arrow-right',20)+'</button></header>'+
  controls+'<div class="notification-page-list">'+(rows||'<div class="notifications-empty"><span>'+ic('bell',30)+'</span><b>لا توجد إشعارات</b><p>ستظهر هنا التفاعلات والنشاطات الجديدة</p></div>')+'</div></section>';
}
function markNotificationRead(index){
 const item=S.notifs[Number(index)];if(!item||item.r)return false;
 item.r=true;
 if(!persistOrRollback(()=>{item.r=false},'تعذر حفظ حالة الإشعار.'))return false;
 draw();return true;
}
function toggleNotificationRead(index){
 const item=S.notifs[Number(index)];if(!item)return false;
 const previous=!!item.r;item.r=!previous;
 if(!persistOrRollback(()=>{item.r=previous},'تعذر حفظ حالة الإشعار.'))return false;
 draw();return true;
}
function markAllNotificationsRead(){
 const previous=S.notifs.map(item=>item.r);
 S.notifs.forEach(item=>item.r=true);
 if(!persistOrRollback(()=>S.notifs.forEach((item,index)=>{item.r=previous[index]}),'تعذر حفظ حالة الإشعارات.'))return false;
 draw();return true;
}
function deleteNotification(index){
 const position=Number(index);if(!Number.isInteger(position)||position<0||position>=S.notifs.length)return false;
 const removed=S.notifs.splice(position,1)[0];
 if(!persistOrRollback(()=>S.notifs.splice(position,0,removed),'تعذر حذف الإشعار.'))return false;
 draw();return true;
}
function clearNotifications(){
 const previous=S.notifs.slice();S.notifs=[];
 if(!persistOrRollback(()=>{S.notifs=previous},'تعذر مسح الإشعارات.'))return false;
 draw();return true;
}
function search(){
 const q=String(window._q||'').trim().toLocaleLowerCase(),match=value=>!q||String(value||'').toLocaleLowerCase().includes(q);
 const posts=S.posts.filter(p=>!S.hiddenPosts.includes(p.id)&&!S.blockedUsers.includes(Number(p.u))&&postMatchesPreferences(p)&&(Number(p.u)===0||canSeeProfileAudience(Number(p.u),p.audience||'عام',false))&&match(p.t));
 const people=FR.filter(f=>!S.blockedUsers.includes(Number(f.id))&&match(f.n));
 const groupsFound=GROUPS.concat(S.myGroups||[]).filter(g=>match(g.n)||match(g.desc));
 const pagesFound=PAGES.concat(S.myPages||[]).filter(p=>match(p.n)||match(p.cat));
 const eventsFound=EVENTS.concat(S.myEvents||[]).filter(e=>match(e.n)||match(e.where));
 const products=MARKET_ITEMS.concat(S.myListings||[]).filter(x=>match(x.n)||match(x.category)||match(x.where));
 return `<div class="c search-page"><h3>البحث في الخيام</h3><input id="q" type="search" value="${esc(window._q||'')}" placeholder="ابحث عن الأشخاص والمنشورات والمجموعات والمنتجات...">
 <h3 style="margin-top:18px">الأشخاص</h3>${people.map(f=>`<div class="fr">${av(f.id)}<b style="flex:1;font-weight:500">${esc(f.n)}</b><button class="btn g" data-profile-open="${f.id}">الملف الشخصي</button></div>`).join('')||'<p class="mu">لا توجد أسماء مطابقة.</p>'}
 <h3 style="margin-top:18px">المنشورات</h3>${paginatedPosts(posts,'search:'+q,'<p class="mu">لا توجد منشورات مطابقة.</p>')}
 <h3 style="margin-top:18px">المجموعات والصفحات</h3>${groupsFound.map(g=>`<div class="fr"><b style="flex:1">${esc(g.n)}</b><button class="btn g" data-group-open="${Number(g.id)}">عرض المجموعة</button></div>`).join('')}${pagesFound.map(p=>`<div class="fr"><b style="flex:1">${esc(p.n)}</b><button class="btn g" data-page-open="${Number(p.id)}">عرض الصفحة</button></div>`).join('')||(!groupsFound.length?'<p class="mu">لا توجد مجموعات أو صفحات مطابقة.</p>':'')}
 <h3 style="margin-top:18px">الفعاليات والمنتجات</h3>${eventsFound.map(e=>`<div class="fr"><b style="flex:1">${esc(e.n)}</b><small>${esc(e.where)}</small></div>`).join('')}${products.map(x=>`<div class="fr"><b style="flex:1">${esc(x.n)}</b><small>${esc(x.price)}</small></div>`).join('')||(!eventsFound.length?'<p class="mu">لا توجد نتائج أخرى.</p>':'')}</div>`;
}
function menu(){
 const items=[['feeds','list','الموجز','الأحدث والأصدقاء والمقترحات'],['search','search','البحث','الأشخاص والمنشورات والصور'],['groups','group','المجموعات','مجتمعات وموضوعات مشتركة'],['pages','star','الصفحات','جهات ومبدعون تتابعهم'],['events','calendar','الفعاليات','لقاءات وفعاليات قادمة'],['marketplace','bag','السوق','إعلانات البيع والشراء'],['reels','video','المقاطع','فيديوهات قصيرة واكتشاف'],['live','video','البث المباشر','معاينة الكاميرا والبث'],['notifs','bell','الإشعارات','آخر التفاعلات والطلبات'],['saved','bm','المحفوظات','كل ما حفظته'],['storyArchive','clock','أرشيف القصص','قصصك المحفوظة والمميزة'],['profile','user','ملفي الشخصي','منشوراتك وصورك ومقاطعك'],['preferences','settings','تخصيص المحتوى','تحكم في التوصيات'],['settings','settings','الإعدادات والخصوصية','الأمان والتحكم بالحساب']];
 return `<div class="feed-title"><b>المزيد</b><span>كل الخيام في مكان واحد</span></div><div class="hub-grid">${items.map(([k,i,t,d])=>`<button class="hub-tile" data-t="${k}"><span class="hub-ico">${ic(i,22)}</span><span><b>${t}</b><small>${d}</small></span></button>`).join('')}</div><div class="c"><h3>مركز المساعدة والسلامة</h3><p class="mu">تجد هنا أدوات التحكم في الخصوصية، وإدارة التوصيات، والإبلاغ عن المحتوى. هذه نسخة تجريبية محلية.</p><button class="btn g" data-t="settings">فتح الإعدادات</button></div>`;
}
function saved(){
 const posts=S.posts.filter(p=>S.saved.some(id=>String(id)===String(p.id))).sort((a,b)=>(Number(b.createdAt)||0)-(Number(a.createdAt)||0));
 const products=MARKET_ITEMS.concat(S.myListings).filter(x=>S.savedMarket.some(id=>String(id)===String(x.id)));
 return `<div class="c"><h3>المحفوظات</h3><p class="mu">المنشورات والمنتجات التي حفظتها للعودة إليها.</p></div><h3 style="margin:12px 16px">المنشورات</h3>${paginatedPosts(posts,'saved','<div class="c mu">لم تحفظ منشورات بعد.</div>')}<h3 style="margin:12px 16px">السوق</h3><div class="market-list">${products.map(x=>`<div class="market-item">${safeImageSrc(x.img)?'<img src="'+esc(safeImageSrc(x.img))+'" alt="">':'<div class="market-image-placeholder market-saved-placeholder" aria-label="لا توجد صورة للسلعة">'+ic('image',22)+'</div>'}<div style="flex:1"><b>${esc(x.n)}</b><div class="price">${esc(x.price)}</div><small>${esc(x.where)}</small></div></div>`).join('')||'<p class="mu">لا توجد منتجات محفوظة.</p>'}</div>`;
}
function groups(){
 const items=GROUPS.concat(S.myGroups||[]);
 return `<div class="feed-title"><b>المجموعات</b><span>مجتمعات تجمع المهتمين</span></div><div class="demo-note">الأسماء والأعداد الأولية في هذه القائمة أمثلة توضيحية، وليست مجتمعات ذات أعضاء حقيقيين متصلين.</div><div class="c"><p class="mu">انضم إلى مجموعة، وشارك المنشورات المخصصة لها. يمكنك الآن فتح موجز كل مجموعة ونشر محتوى فيها.</p><button class="btn" id="create-group">إنشاء مجموعة</button></div><div class="group-list">${items.map(g=>{const id=Number(g.id)||0,joined=S.joinedGroups.includes(id);return `<div class="group-item"><img src="${esc(safeSrc(g.img))}" alt="" style="width:78px;height:78px;object-fit:cover;border-radius:13px"><div style="flex:1;min-width:0"><b>${esc(g.n)}</b><small>${esc(g.desc)}</small><small>${esc(g.members)} عضو</small><button type="button" class="btn g" data-group-open="${id}">عرض منشورات المجموعة</button></div><button class="btn ${joined?'g':''}" data-join="${id}">${joined?'انضممت':'انضمام'}</button></div>`}).join('')}</div>`;
}
function pages(){
 const items=PAGES.concat(S.myPages||[]);
 return `<div class="feed-title"><b>الصفحات</b><span>جهات ومشروعات ومبدعون</span></div><div class="demo-note">الصفحات المعروضة أمثلة محلية للتجربة؛ لم تُنشأ أو تُوثّق كصفحات عامة حقيقية.</div><div class="c"><p class="mu">تابع الصفحات لعرض منشوراتها في موجز الصفحات.</p><button class="btn g" id="create-page">إنشاء صفحة</button></div><div class="page-list">${items.map(p=>{const id=Number(p.id)||0,on=S.followedPages.includes(id);return `<div class="page-item"><img src="${esc(safeSrc(p.img))}" alt="" style="width:70px;height:70px;object-fit:cover;border-radius:50%"><div style="flex:1;min-width:0"><b>${esc(p.n)}</b><small>${esc(p.cat)} · ${esc(p.followers)} متابع</small><button type="button" class="btn g" data-page-open="${id}">عرض منشورات الصفحة</button></div><button class="btn ${on?'g':''}" data-follow="${id}">${on?'تتابع':'متابعة'}</button></div>`}).join('')}</div>`;
}
function events(){
 const items=EVENTS.concat(S.myEvents||[]);
 return `<div class="feed-title"><b>الفعاليات</b><span>اكتشف ما يحدث حولك</span></div><div class="demo-note">الفعاليات الأولية أمثلة للعرض وليست دعوات أو مواعيد مؤكدة. فعالياتك التي تنشئها تُحفظ محلياً على هذا الهاتف.</div><div class="event-list">${items.map(e=>{const id=Number(e.id)||0,on=S.rsvps.includes(id);return `<div class="event-item" style="align-items:flex-start"><img src="${esc(safeSrc(e.img))}" alt="" style="width:104px;height:112px;object-fit:cover;border-radius:13px"><div style="flex:1;min-width:0"><b>${esc(e.n)}</b><small>${esc(e.when)}</small><small>${esc(e.where)}</small><button class="btn ${on?'g':''}" style="margin-top:8px" data-rsvp="${id}">${on?'إلغاء الاهتمام':'سأهتم'}</button></div></div>`}).join('')}</div><div class="c"><p class="mu">أنشئ فعالية مع تحديد مكانها وموعدها على هذا الجهاز.</p><button class="btn" id="create-event">إنشاء فعالية</button></div>`;
}

function marketCategoryKey(value){
 const raw=String(value||'الكل').trim();
 const aliases={'إلكترونيات':'هواتف وإلكترونيات','مركبات':'سيارات ومركبات','منزل':'منزل وأثاث'};
 const key=aliases[raw]||raw;
 return ['الكل','هواتف وإلكترونيات','سيارات ومركبات','عقارات','منزل وأثاث','ملابس وإكسسوارات','خدمات','أخرى'].includes(key)?key:'أخرى';
}
function marketplace(){
 const categories=[
  {key:'الكل',label:'كل الإعلانات',icon:'▦'},
  {key:'هواتف وإلكترونيات',label:'هواتف وإلكترونيات',icon:'▣'},
  {key:'سيارات ومركبات',label:'سيارات ومركبات',icon:'🚗'},
  {key:'عقارات',label:'عقارات',icon:'⌂'},
  {key:'منزل وأثاث',label:'منزل وأثاث',icon:'▤'},
  {key:'ملابس وإكسسوارات',label:'ملابس وإكسسوارات',icon:'◇'},
  {key:'خدمات',label:'خدمات',icon:'✦'},
  {key:'أخرى',label:'أخرى',icon:'⋯'}
 ];
 const allItems=MARKET_ITEMS.concat(Array.isArray(S.myListings)?S.myListings:[]).slice().sort((a,b)=>Number(b.createdAt||0)-Number(a.createdAt||0));
 const selected=marketCategoryKey(S.marketCategory);
 const savedOnly=!!window._marketSavedOnly;
 const savedCount=allItems.filter(x=>(S.savedMarket||[]).some(value=>String(value)===String(x.id))).length;
 const items=allItems.filter(x=>(selected==='الكل'||marketCategoryKey(x.category||'أخرى')===selected)&&(!savedOnly||(S.savedMarket||[]).some(value=>String(value)===String(x.id))));
 const categoryMarkup=categories.map(cat=>{
  const count=cat.key==='الكل'?allItems.length:allItems.filter(x=>marketCategoryKey(x.category||'أخرى')===cat.key).length;
  return '<button type="button" data-market-cat="'+esc(cat.key)+'" class="'+(selected===cat.key?'on':'')+'" aria-pressed="'+(selected===cat.key?'true':'false')+'"><span class="market-cat-icon">'+cat.icon+'</span><span>'+esc(cat.label)+'</span><small>'+count+'</small></button>';
 }).join('');
 const cards=items.map(x=>{
  const id=String(x.id),seller=Number(x.seller),mine=Number.isFinite(seller)&&seller===0;
  const sellerId=Number.isFinite(seller)&&seller>0?seller:1;
  const sellerName=mine?S.me.n:U(sellerId).n;
  const category=marketCategoryKey(x.category||'أخرى');
  const saved=(S.savedMarket||[]).some(value=>String(value)===id);
  const photoSrc=safeImageSrc(x.img);
  const photoMarkup=photoSrc?'<img src="'+esc(photoSrc)+'" alt="'+esc(x.n||'صورة المنتج')+'" loading="lazy">':'<div class="market-image-placeholder" role="img" aria-label="لا توجد صورة مرفقة للسلعة">'+ic('image',30)+'<span>لا توجد صورة</span></div>';
  const location=String(x.where||'الموقع غير محدد');
  const description=String(x.description||'');
  return '<article class="market-item" data-market-item="'+esc(id)+'" data-market-category="'+esc(category)+'">'+
   photoMarkup+
   '<div class="market-item-body">'+
    '<h3>'+esc(x.n||'إعلان دون عنوان')+'</h3>'+
    '<div class="price">'+esc(x.price||'السعر عند التواصل')+'</div>'+
    '<small class="muted">'+esc(location)+'</small>'+
    '<small class="muted">'+esc(category)+'</small>'+
    (description?'<p class="market-description">'+esc(description)+'</p>':'')+
    '<div class="market-seller-line"><span>●</span><span>'+(mine?'إعلانك':'البائع: '+esc(sellerName))+'</span></div>'+
    '<div class="market-item-actions">'+
     (mine?'<button type="button" class="market-delete" data-market-delete="'+esc(id)+'">حذف الإعلان</button>':'<button type="button" class="btn" data-seller="'+sellerId+'" '+(S.privacy&&S.privacy.allowMessages?'':'disabled')+'>مراسلة البائع</button>')+
     '<button type="button" class="btn g" data-msave="'+esc(id)+'" aria-pressed="'+(saved?'true':'false')+'">'+(saved?'✓ محفوظ':'حفظ الإعلان')+'</button>'+
    '</div>'+
   '</div>'+
  '</article>';
 }).join('');
 return '<section class="market-shell" aria-label="السوق">'+
  '<div class="market-heading"><div class="market-heading-copy"><h1>السوق</h1><p>اعثر على ما تحتاجه أو اعرض ما تريد بيعه في موريتانيا</p></div><button type="button" class="btn" id="sell-item">＋ إضافة إعلان</button></div>'+
  '<div class="market-search"><span aria-hidden="true">'+ic('search',19)+'</span><input id="market-q" type="search" value="'+esc(window._marketQ||'')+'" placeholder="ابحث عن هاتف، سيارة، عقار، أثاث..." aria-label="البحث في السوق"><button type="button" id="market-q-clear" aria-label="مسح البحث">×</button></div>'+
  '<div class="market-categories" role="group" aria-label="تصنيفات السوق">'+categoryMarkup+'</div>'+
  '<div class="market-saved-filter-row"><button type="button" id="market-saved-filter" class="market-saved-toggle '+(savedOnly?'active':'')+'" aria-pressed="'+(savedOnly?'true':'false')+'">'+ic('bookmark',16)+' <span>'+(savedOnly?'عرض كل الإعلانات':'الإعلانات المحفوظة')+'</span><b>'+savedCount+'</b></button><small>'+(savedOnly?'تعرض الإعلانات التي حفظتها فقط':'يمكنك تصفية السوق حسب إعلاناتك المحفوظة')+'</small></div>'+
  '<div class="market-safety-note"><span aria-hidden="true">ⓘ</span><div><strong>تسوّق بوعي وأمان.</strong> افحص السلعة وقابل البائع في مكان مناسب قبل الدفع. بعض الإعلانات أمثلة توضيحية، وإعلاناتك ورسائلك في هذه النسخة محلية ولا تصل بعد إلى أجهزة مستخدمين آخرين.</div></div>'+
  '<div class="market-results-heading"><strong>الإعلانات</strong><span><b id="market-result-count">'+items.length+'</b> إعلان</span></div>'+
  '<div class="market-list" id="market-results">'+(cards||'')+'</div>'+
  '<div class="market-empty" id="market-no-results" '+(items.length?'hidden':'')+'>'+(savedOnly?'لم تحفظ أي إعلان يطابق هذا التصنيف بعد.':'لا توجد إعلانات في هذا التصنيف حالياً. أضف أول إعلان ليظهر هنا.')+'</div>'+
 '</section>';
}
function openMarketListingForm(){
 if($('#market-listing-modal'))return;
 const previousFocus=document.activeElement;
 const overlay=document.createElement('div');
 overlay.id='market-listing-modal';
 overlay.className='market-modal-backdrop';
 overlay.innerHTML='<section class="market-modal" role="dialog" aria-modal="true" aria-labelledby="market-form-title">'+
  '<div class="market-modal-head"><div><h2 id="market-form-title">إضافة إعلان جديد</h2><p>املأ البيانات ليظهر إعلانك في السوق على هذا الهاتف</p></div><button type="button" class="market-modal-close" data-market-close aria-label="إغلاق">×</button></div>'+
  '<form class="market-form" id="market-listing-form">'+
   '<div class="market-form-field"><label for="market-name">اسم السلعة أو الخدمة *</label><input id="market-name" name="name" type="text" maxlength="90" placeholder="مثلاً: هاتف سامسونغ بحالة ممتازة" required></div>'+
   '<div class="market-form-grid">'+
    '<div class="market-form-field"><label for="market-price">السعر بالأوقية الجديدة *</label><input id="market-price" name="price" type="text" inputmode="numeric" maxlength="14" placeholder="مثلاً: 18000" required></div>'+
    '<div class="market-form-field"><label for="market-category">التصنيف *</label><select id="market-category" name="category" required><option value="هواتف وإلكترونيات">هواتف وإلكترونيات</option><option value="سيارات ومركبات">سيارات ومركبات</option><option value="عقارات">عقارات</option><option value="منزل وأثاث">منزل وأثاث</option><option value="ملابس وإكسسوارات">ملابس وإكسسوارات</option><option value="خدمات">خدمات</option><option value="أخرى">أخرى</option></select></div>'+
   '</div>'+
   '<div class="market-form-field"><label for="market-location">الحي أو المدينة *</label><input id="market-location" name="location" type="text" maxlength="80" placeholder="مثلاً: تفرغ زينة، نواكشوط" required></div>'+
   '<div class="market-form-field"><label for="market-description">تفاصيل إضافية (اختياري)</label><textarea id="market-description" name="description" maxlength="420" placeholder="اذكر الحالة، المواصفات، المقاس أو أي تفاصيل تساعد المشتري..."></textarea></div>'+
   '<div class="market-form-field"><label>صورة السلعة (اختياري)</label><div class="market-photo-row"><img class="market-photo-preview" id="market-photo-preview" alt="معاينة الصورة"><div><label class="market-photo-pick" for="market-photo">＋ اختيار صورة</label><input id="market-photo" type="file" accept="image/*" hidden><small class="market-photo-help">اختر صورة واضحة. سيُضغط حجمها تلقائياً لتناسب مساحة الهاتف.</small></div></div></div>'+
   '<div class="market-form-error" id="market-form-error" role="alert"></div>'+
   '<div class="market-form-actions"><button type="button" class="btn g" data-market-close>إلغاء</button><button type="submit" class="btn">نشر الإعلان</button></div>'+
  '</form>'+
 '</section>';
 document.body.append(overlay);
 let chosenFile=null,previewUrl='';
 const form=overlay.querySelector('#market-listing-form');
 const error=overlay.querySelector('#market-form-error');
 const submit=form.querySelector('[type="submit"]');
 const resetPhotoChoice=()=>{
  chosenFile=null;
  if(previewUrl){try{URL.revokeObjectURL(previewUrl)}catch(problem){}previewUrl=''}
  const preview=form.querySelector('#market-photo-preview');
  if(preview){preview.removeAttribute('src');preview.style.display='none'}
  const pickLabel=form.querySelector('.market-photo-pick');
  if(pickLabel)pickLabel.textContent='＋ اختيار صورة';
 };
 const close=()=>{
  if(previewUrl){try{URL.revokeObjectURL(previewUrl)}catch(problem){}previewUrl=''}
  chosenFile=null;
  overlay.remove();
  document.removeEventListener('keydown',onKey);
  if(window._activeOverlayClose===close)window._activeOverlayClose=null;
  if(previousFocus&&previousFocus.isConnected&&typeof previousFocus.focus==='function'){try{previousFocus.focus()}catch(problem){}}
 };
 const onKey=event=>{
  if(event.key==='Escape'){event.preventDefault();close();return}
  if(event.key==='Tab'){
   const focusable=[...overlay.querySelectorAll('button:not([disabled]),input:not([disabled]),textarea:not([disabled]),select:not([disabled]),[tabindex]:not([tabindex="-1"])')].filter(node=>!node.hidden);
   if(!focusable.length){event.preventDefault();return}
   const first=focusable[0],last=focusable[focusable.length-1];
   if(!overlay.contains(document.activeElement)){event.preventDefault();first.focus()}
   else if(event.shiftKey&&document.activeElement===first){event.preventDefault();last.focus()}
   else if(!event.shiftKey&&document.activeElement===last){event.preventDefault();first.focus()}
  }
 };
 window._activeOverlayClose=close;
 document.addEventListener('keydown',onKey);
 overlay.addEventListener('click',event=>{if(event.target===overlay)close()});
 overlay.querySelectorAll('[data-market-close]').forEach(button=>button.addEventListener('click',close));
 const photoInput=form.querySelector('#market-photo');
 photoInput.addEventListener('change',()=>{
  const file=photoInput.files&&photoInput.files[0];
  if(!file)return;
  if(!file.type.startsWith('image/')){resetPhotoChoice();error.textContent='اختر ملف صورة صالحاً.';error.style.display='block';photoInput.value='';return}
  if(file.size>8*1024*1024){resetPhotoChoice();error.textContent='حجم الصورة كبير. اختر صورة أقل من 8 ميغابايت.';error.style.display='block';photoInput.value='';return}
  chosenFile=file;
  error.style.display='none';
  const preview=form.querySelector('#market-photo-preview');
  if(previewUrl)URL.revokeObjectURL(previewUrl);
  previewUrl=URL.createObjectURL(file);
  preview.src=previewUrl;preview.style.display='block';
  form.querySelector('.market-photo-pick').textContent='تغيير الصورة';
 });
 const compressPhoto=file=>new Promise((resolve,reject)=>{
  const reader=new FileReader();
  reader.onerror=()=>reject(new Error('تعذرت قراءة الصورة.'));
  reader.onload=()=>{
   const image=new Image();
   image.onerror=()=>reject(new Error('صيغة الصورة غير مدعومة.'));
   image.onload=()=>{
    const scale=Math.min(1,900/Math.max(image.width,image.height));
    const canvas=document.createElement('canvas');
    canvas.width=Math.max(1,Math.round(image.width*scale));
    canvas.height=Math.max(1,Math.round(image.height*scale));
    const context=canvas.getContext('2d');
    if(!context){reject(new Error('تعذر تجهيز الصورة.'));return}
    context.fillStyle='#ffffff';context.fillRect(0,0,canvas.width,canvas.height);
    context.drawImage(image,0,0,canvas.width,canvas.height);
    let data=canvas.toDataURL('image/jpeg',0.7);
    if(data.length>380000)data=canvas.toDataURL('image/jpeg',0.56);
    if(data.length>450000){reject(new Error('الصورة ما زالت كبيرة بعد الضغط. اختر صورة أصغر.'));return}
    resolve(data);
   };
   image.src=String(reader.result||'');
  };
  reader.readAsDataURL(file);
 });
 form.addEventListener('submit',async event=>{
  event.preventDefault();
  const name=form.querySelector('#market-name').value.trim();
  const rawPrice=form.querySelector('#market-price').value.trim();
  const digits=rawPrice.replace(/[٠-٩۰-۹]/g,char=>String('٠١٢٣٤٥٦٧٨٩۰۱۲۳۴۵۶۷۸۹'.indexOf(char)%10)).replace(/[^\d]/g,'');
  const priceNumber=Number(digits);
  const category=form.querySelector('#market-category').value;
  const location=form.querySelector('#market-location').value.trim();
  const description=form.querySelector('#market-description').value.trim();
  if(name.length<2||!Number.isSafeInteger(priceNumber)||priceNumber<=0||!location){error.textContent='أكمل اسم السلعة والسعر الصحيح والموقع أولاً.';error.style.display='block';return}
  submit.disabled=true;submit.textContent='جارٍ تجهيز الإعلان...';error.style.display='none';
  let imageData='';
  try{
   if(chosenFile)imageData=await compressPhoto(chosenFile);
  }catch(problem){
   error.textContent=problem&&problem.message?problem.message:'تعذر تجهيز الصورة.';
   error.style.display='block';submit.disabled=false;submit.textContent='نشر الإعلان';return;
  }
  const entry={id:Date.now(),seller:0,category,n:name.slice(0,90),price:priceNumber.toLocaleString('en-US')+' أوقية جديدة',where:location.slice(0,80),description:description.slice(0,420),img:imageData,createdAt:Date.now()};
  S.myListings.push(entry);
  if(save({rollback:false})){
   S.marketCategory=category;window._marketQ='';close();toast('تم نشر إعلانك وحفظه على هذا الهاتف');draw();
  }else{
   S.myListings=S.myListings.filter(item=>String(item.id)!==String(entry.id));
   submit.disabled=false;submit.textContent='نشر الإعلان';
   error.textContent='لم يُنشر الإعلان لأن مساحة التخزين غير كافية. جرّب صورة أصغر أو احذف بعض الملفات.';
   error.style.display='block';
  }
 });
 setTimeout(()=>form.querySelector('#market-name').focus(),40);
}

function reels(){
 const demos=[{id:'0',u:4,t:'جمال الصحراء الموريتانية',img:DEMO_PHOTOS.oasis},{id:'1',u:3,t:'لحظات وضحكات مع الأصدقاء',img:DEMO_PHOTOS.friends},{id:'2',u:2,t:'طبق موريتاني لا يقاوم',img:DEMO_PHOTOS.food},{id:'3',u:6,t:'أجواء الملاعب',img:DEMO_PHOTOS.stadium},{id:'4',u:5,t:'استراحة قهوة',img:DEMO_PHOTOS.cafe}];
 const items=demos.concat((S.myReels||[]).map(item=>({id:String(item.id),u:0,t:item.t||'مقطعك',video:item.video,createdAt:item.createdAt,local:true})));
 window._currentReelItems=items;
 const icons={
 like:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 10v10H4a1 1 0 0 1-1-1v-8a1 1 0 0 1 1-1zM7 10l5-7c1.4 0 2.4 1.1 2.1 2.5L13 10h5.4a2 2 0 0 1 2 2.3l-1.2 6A2 2 0 0 1 17.2 20H7"/></svg>',
 comment:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 11.5a8.5 8.5 0 0 1-8.5 8.5 8.4 8.4 0 0 1-3.8-.9L3 21l1.9-4.7A8.4 8.4 0 0 1 4 12a8.5 8.5 0 0 1 8.5-8.5h.5a8.5 8.5 0 0 1 8 8z"/></svg>',
 share:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 16V4m-5 5 5-5 5 5M5 13v6a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-6"/></svg>',
 save:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 4.8A1.8 1.8 0 0 1 7.8 3h8.4A1.8 1.8 0 0 1 18 4.8V21l-6-4-6 4z"/></svg>',
 pause:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14M16 5v14"/></svg>',
 sound:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9zM17 9a5 5 0 0 1 0 6"/></svg>'};
 const cards=items.map((item,index)=>{
  const id=String(item.id),liked=(S.likedReels||[]).includes(id),saved=(S.savedReels||[]).includes(id),following=(S.following||[]).includes(Number(item.u));
  const likes=Object.prototype.hasOwnProperty.call(S.reelLikeCounts||{},id)?Number(S.reelLikeCounts[id])||0:(item.local?0:(index+1)*12);
  const comments=countCommentTree(S.reelComments&&S.reelComments[id]||[]);
  const shares=Math.max(0,Number(S.reelShareCounts&&S.reelShareCounts[id])||0),saves=Math.max(0,Number(S.reelSaveCounts&&S.reelSaveCounts[id])||(saved?1:0));
  const name=item.local?S.me.n:U(item.u).n,caption=String(item.t||'');
  const media=item.video?'<video class="reel-media" data-reel-video playsinline webkit-playsinline preload="metadata" loop muted src="'+esc(safeSrc(item.video))+'"></video>':'<img class="reel-media" src="'+esc(safeSrc(item.img))+'" alt="'+esc(caption)+'" loading="'+(index>1?'lazy':'eager')+'">';
  const follow=item.local?'':'<button type="button" class="reel-follow '+(following?'following':'')+'" data-reel-follow="'+Number(item.u)+'">'+(following?'تتابعه':'متابعة')+'</button>';
  const more=caption.length>86?'<button type="button" class="reel-caption-more" data-reel-caption-more aria-expanded="false">... المزيد</button>':'';
  return '<article class="reel-card immersive-reel" data-reel="'+esc(id)+'" data-reel-index="'+index+'">'+media+'<div class="reel-vignette"></div>'+
   '<div class="reel-creator"><button type="button" class="reel-avatar" data-profile-open="'+(item.local?0:Number(item.u))+'" aria-label="فتح ملف '+esc(name)+'">'+av(item.local?0:Number(item.u))+'</button><div class="reel-creator-copy"><b>'+esc(name)+'</b></div>'+follow+'<p class="reel-caption">'+esc(caption)+'</p>'+more+'</div>'+
   '<div class="reel-action-rail">'+
   '<button type="button" class="reel-action '+(liked?'on':'')+'" data-reel-like="'+esc(id)+'" aria-label="إعجاب" aria-pressed="'+(liked?'true':'false')+'"><span class="reel-action-icon">'+icons.like+'</span><small class="reel-action-count">'+likes+'</small></button>'+
   '<button type="button" class="reel-action" data-reel-open-comments="'+esc(id)+'" aria-label="التعليقات"><span class="reel-action-icon">'+icons.comment+'</span><small class="reel-action-count">'+comments+'</small></button>'+
   '<button type="button" class="reel-action" data-reel-share="'+esc(id)+'" aria-label="مشاركة المقطع"><span class="reel-action-icon">'+icons.share+'</span><small class="reel-action-count">'+shares+'</small></button>'+
   '<button type="button" class="reel-action '+(saved?'on':'')+'" data-reel-save="'+esc(id)+'" aria-label="حفظ المقطع" aria-pressed="'+(saved?'true':'false')+'"><span class="reel-action-icon">'+icons.save+'</span><small class="reel-action-count">'+saves+'</small></button>'+
   (item.video?'<button type="button" class="reel-action reel-play-toggle" data-reel-toggle-play="'+esc(id)+'" aria-label="إيقاف المقطع مؤقتاً"><span class="reel-action-icon">'+icons.pause+'</span><small class="reel-action-label">إيقاف</small></button><button type="button" class="reel-action" data-reel-mute="'+esc(id)+'" aria-label="تشغيل الصوت"><span class="reel-action-icon">'+icons.sound+'</span><small class="reel-action-label">الصوت</small></button>':'')+'</div>'+
   '<form class="reel-comment-dock" data-reel-comment-form="'+esc(id)+'"><div class="reel-comment-tools" aria-hidden="true"><span>@</span><span>☺</span><b>GIF</b></div><input type="text" data-reel-comment-input maxlength="500" placeholder="إضافة تعليق..." autocomplete="off" aria-label="إضافة تعليق على المقطع"><button type="submit" class="reel-comment-submit" hidden>إرسال</button></form>'+
   '<div class="reel-progress" aria-hidden="true"><i></i></div></article>';
 }).join('');
 return '<section class="reels-page" aria-label="مقاطع الخيام"><div class="reels-toolbar"><button type="button" class="reels-back" data-reels-exit aria-label="العودة إلى الرئيسية">→</button><div class="reels-title">مقاطع واكتشاف</div><button type="button" class="reels-add" id="pick-reel" aria-label="إضافة مقطع من الهاتف"><svg class="reels-add-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg></button><input id="reel-file" type="file" accept="video/*" hidden></div><div class="reels-feed" id="reels-feed">'+(cards||'<div class="reels-empty">لا توجد مقاطع بعد. أضف أول مقطع من هاتفك.</div>')+'</div><div class="reels-hint">اسحب إلى الأعلى لمشاهدة المقطع التالي</div></section>';
}

function preferences(){
 return `<div class="c"><h3>خوارزمية الخيام</h3><p class="mu">أخبر الخيام بما تريد رؤيته أكثر، وما تفضّل أن يقل ظهوره. هذه التفضيلات تحفظ على هذا الجهاز وتؤثر في ترتيب عينة الخلاصة.</p><div class="form-row"><input id="interest-input" placeholder="مثلاً: التقنية، الرياضة، أخبار موريتانيا"><button class="btn" id="add-interest">إضافة</button></div><h3>أهتم به</h3><div>${S.interests.map((x,i)=>`<span class="interest-chip">${esc(x)} <button data-interest-del="${i}">×</button></span>`).join('')||'<p class="mu">لم تضف اهتمامات بعد.</p>'}</div><h3 style="margin-top:15px">لا أريد رؤية الكثير منه</h3><div>${S.notInterests.map((x,i)=>`<span class="interest-chip">${esc(x)} <button data-notinterest-del="${i}">×</button></span>`).join('')||'<p class="mu">لم تحدد مواضيع مستبعدة.</p>'}</div><div class="form-row"><input id="notinterest-input" placeholder="موضوع تريد تقليل ظهوره"><button class="btn g" id="add-notinterest">تقليل</button></div></div><div class="c"><h3>طريقة ترتيب الخلاصة</h3><button class="btn g" data-feed="latest">الأحدث أولاً</button> <button class="btn g" data-feed="suggested">مقترح لك</button> <button class="btn g" data-feed="friends">الأصدقاء فقط</button></div>`;
}
function settings(){
 const blocked=S.blockedUsers||[];
 const tagged=S.posts.filter(p=>Number(p.u)!==0&&(p.taggedUsers||[]).map(Number).includes(0)&&!p.tagApproved);
 const timeline=S.posts.filter(p=>Number(p.u)!==0&&(p.taggedUsers||[]).map(Number).includes(0)&&!p.timelineApproved&&!p.timelineHidden);
 const reportItems=(S.supportReports||[]).slice(-8).reverse();
 const reportMarkup=reportItems.length?reportItems.map(item=>'<div class="privacy-block-row"><span>'+esc(item.text)+' · '+esc(new Date(item.createdAt||Date.now()).toLocaleString('ar'))+'</span><small>محفوظ على الهاتف</small></div>').join(''):'<p class="mu">لا توجد بلاغات محفوظة.</p>';
 const reviewMarkup=(S.privacy.tagReview?'<h3>الإشارات التي تنتظر موافقتك ('+tagged.length+')</h3>'+(tagged.map(p=>'<div class="privacy-block-row"><span>'+esc(U(p.u).n)+' أشار إليك في: '+esc(String(p.t||'').slice(0,100))+'</span><span><button class="btn" data-review-tag="'+esc(p.id)+'">قبول الإشارة</button><button class="btn g" data-ignore-tag="'+esc(p.id)+'">رفض</button></span></div>').join('')||'<p class="mu">لا توجد إشارات واردة تنتظر المراجعة على هذا الجهاز.</p>'):'')+
  (S.privacy.timelineReview?'<h3>منشورات تنتظر الظهور على ملفك ('+timeline.length+')</h3>'+(timeline.map(p=>'<div class="privacy-block-row"><span>'+esc(U(p.u).n)+' · '+esc(String(p.t||'').slice(0,100))+'</span><span><button class="btn" data-review-timeline="'+esc(p.id)+'">إظهار</button><button class="btn g" data-hide-timeline="'+esc(p.id)+'">إخفاء</button></span></div>').join('')||'<p class="mu">لا توجد منشورات تنتظر المراجعة على هذا الجهاز.</p>'):'');
 return '<div class="c app-language-card"><h3>لغة التطبيق</h3><div class="privacy-setting-row"><label for="app-language">لغة التطبيق</label><select id="app-language" aria-label="لغة التطبيق"><option value="auto" '+(S.language==='auto'?'selected':'')+'>تلقائي حسب لغة الهاتف</option><option value="ar" '+(S.language==='ar'?'selected':'')+'>العربية</option><option value="fr" '+(S.language==='fr'?'selected':'')+'>الفرنسية</option><option value="en" '+(S.language==='en'?'selected':'')+'>الإنجليزية</option></select></div><p class="mu">يُستخدم هذا الاختيار للواجهة وشاشة الترحيب. اتركه تلقائياً ليتبع لغة هاتفك.</p></div>'+
 '<div class="feed-title"><b>الإعدادات والخصوصية</b><span>تحكم في من يرى معلوماتك وكيف يتفاعل معك</span></div>'+
 '<div class="c"><h3>الجمهور والخصوصية</h3><div class="privacy-setting-row"><label for="audience">الجمهور الافتراضي لمنشوراتي</label><select id="audience"><option value="عام" '+(S.privacy.defaultAudience==='عام'?'selected':'')+'>عام</option><option value="الأصدقاء" '+(S.privacy.defaultAudience==='الأصدقاء'?'selected':'')+'>الأصدقاء</option><option value="المقربون" '+(S.privacy.defaultAudience==='المقربون'?'selected':'')+'>المقربون</option><option value="أنا فقط" '+(S.privacy.defaultAudience==='أنا فقط'?'selected':'')+'>أنا فقط</option></select></div>'+
 '<div class="privacy-setting-row"><label for="story-audience">من يستطيع مشاهدة قصصي</label><select id="story-audience"><option value="عام" '+(S.privacy.storyAudience==='عام'?'selected':'')+'>عام</option><option value="الأصدقاء" '+(S.privacy.storyAudience==='الأصدقاء'?'selected':'')+'>الأصدقاء</option><option value="أنا فقط" '+(S.privacy.storyAudience==='أنا فقط'?'selected':'')+'>أنا فقط</option></select></div>'+
 '<div class="privacy-setting-row"><label for="profile-audience">الرؤية الافتراضية لمعلومات ملفي</label><select id="profile-audience"><option value="عام" '+(S.privacy.profileAudience==='عام'?'selected':'')+'>عام</option><option value="الأصدقاء" '+(S.privacy.profileAudience==='الأصدقاء'?'selected':'')+'>الأصدقاء</option><option value="أنا فقط" '+(S.privacy.profileAudience==='أنا فقط'?'selected':'')+'>أنا فقط</option></select></div>'+
 '<div class="privacy-setting-row"><label for="friends-audience">من يستطيع رؤية قائمة أصدقائي</label><select id="friends-audience"><option value="عام" '+(S.privacy.friendsAudience==='عام'?'selected':'')+'>عام</option><option value="الأصدقاء" '+(S.privacy.friendsAudience==='الأصدقاء'?'selected':'')+'>الأصدقاء</option><option value="أنا فقط" '+(S.privacy.friendsAudience==='أنا فقط'?'selected':'')+'>أنا فقط</option></select></div>'+
 '<label class="privacy-toggle"><input type="checkbox" id="toggle-messages" '+(S.privacy.allowMessages?'checked':'')+'><span>السماح بالرسائل المحلية في هذا الجهاز</span></label>'+
 '<label class="privacy-toggle"><input type="checkbox" id="tag-review" '+(S.privacy.tagReview?'checked':'')+'><span>مراجعة الإشارات إليّ قبل اعتمادها</span></label>'+
 '<label class="privacy-toggle"><input type="checkbox" id="timeline-review" '+(S.privacy.timelineReview?'checked':'')+'><span>مراجعة المنشورات المشار إليّ فيها قبل ظهورها في ملفي</span></label>'+
 '<p class="mu">تعمل المراجعة على العناصر الواردة الموجودة في بيانات هذا الجهاز. لا يمكن استقبال إشارات أو منشورات من أعضاء حقيقيين قبل ربط خادم وحسابات.</p></div>'+
 '<div class="c"><h3>مراجعة الإشارات والمنشورات</h3>'+reviewMarkup+'</div>'+
 '<div class="c"><h3>تفضيلات الخلاصة</h3><button class="btn g" data-t="preferences">تخصيص ما يظهر في آخر الأخبار</button><button class="btn g" data-t="profile">فتح ملفي الشخصي</button></div>'+
 '<div class="c"><h3>الحسابات المحظورة ('+blocked.length+')</h3>'+(blocked.length?blocked.map(id=>'<div class="privacy-block-row"><span>'+esc(U(id).n)+'</span><button class="btn g" data-unblock-profile="'+id+'">إلغاء الحظر</button></div>').join(''):'<p class="mu">لا توجد حسابات محظورة.</p>')+'</div>'+
 '<div class="c"><h3>النسخ الاحتياطي المحلي</h3><p class="mu">نزّل نسخة JSON تتضمن منشوراتك ورسائلك وإعداداتك والوسائط المحفوظة داخل التخزين المحلي. احتفظ بها في مكان آمن؛ فهي قد تحتوي على معلومات خاصة. هذه النسخة لا تزامن البيانات مع جهاز آخر تلقائياً.</p><div class="row"><button type="button" class="btn" id="backup-export">تنزيل نسخة احتياطية</button><button type="button" class="btn g" id="backup-import-open">استعادة نسخة</button><input type="file" id="backup-import-file" accept="application/json,.json" hidden></div></div>'+
 '<div class="c"><h3>المظهر والمساعدة</h3><div class="privacy-setting-row"><span>الوضع الليلي</span><button class="btn g" id="th"></button></div><button class="btn g" id="report-problem">الإبلاغ عن مشكلة</button><h3>البلاغات المحفوظة</h3>'+reportMarkup+'<p class="mu">الخيام حالياً نموذج محلي؛ الحسابات والمحادثات والإشعارات والخصوصية لا تتزامن بين المستخدمين. لا توجد جلسة حساب حقيقية لتسجيل الخروج منها.</p></div>';
}
function photos(){
 const items=S.posts.filter(p=>!S.hiddenPosts.includes(p.id)&&!S.blockedUsers.includes(Number(p.u))&&(Number(p.u)===0||canSeeProfileAudience(Number(p.u),p.audience||'عام',false))).flatMap(p=>{
  const mediaImages=Array.isArray(p.media)?p.media.filter(item=>item&&item.type==='image').map(item=>item.src):[];
  const legacyImages=Array.isArray(p.imgs)&&p.imgs.length?p.imgs:(p.img?[p.img]:[]);
  const sources=mediaImages.length?mediaImages:legacyImages;
  return sources.map(src=>({src:safeImageSrc(src),owner:U(p.u).n,txt:p.t})).filter(item=>item.src);
 });
 window._galleryPhotos=items;
 return `<div class="feed-title"><b>الصور</b><span>معرض صور الخيام</span></div><div class="photo-gallery-grid">${items.map((item,index)=>`<button type="button" class="photo-gallery-item" data-gallery-photo-index="${index}" aria-label="عرض صورة من منشورات ${esc(item.owner)}"><img src="${esc(item.src)}" alt="${esc(item.txt)}" loading="lazy"></button>`).join('')||'<p class="mu">لم تُنشر صور بعد.</p>'}</div>`;
}
function memories(){const items=S.posts.filter(p=>p.demo||p.u===0);return `<div class="c"><h3>ذكريات من الخيام</h3><p class="mu">المنشورات واللحظات السابقة.</p></div>${paginatedPosts(items,'memories','<div class="c mu">لا توجد ذكريات بعد.</div>')}`}
function professional(){const mine=S.posts.filter(p=>p.u===0),likes=mine.reduce((n,p)=>n+tot(p),0),comments=mine.reduce((n,p)=>n+p.c.length,0),shares=mine.reduce((n,p)=>n+p.sh,0),stats=[['منشوراتك',mine.length],['تفاعلات',likes],['تعليقات',comments],['مشاركات',shares]];return `<div class="feed-title"><b>لوحة المحترفين</b><span>أداء محتواك ونشاطك</span></div><div class="hub-grid">${stats.map(([n,v])=>`<div class="hub-tile"><span class="hub-ico">${ic('star',20)}</span><span><b>${v}</b><small>${n}</small></span></div>`).join('')}</div><div class="c"><h3>أدوات إنشاء المحتوى</h3><p class="mu">يمكنك نشر الصور والمنشورات ومتابعة التفاعل. أدوات تحقيق الدخل وإدارة الإعلانات تحتاج ربط خدمات خلفية.</p><button class="btn" data-t="home">إنشاء منشور</button></div>`}
function live(){
 return `<div class="feed-title"><b>البث المباشر</b><span>تجربة الكاميرا والصوت</span></div><div class="c"><div class="live-status"><span class="live-dot"></span><b>جاهز للمعاينة</b></div><p class="mu">يمكنك اختبار الكاميرا والميكروفون على جهازك. هذه المعاينة لا تبث إلى أعضاء آخرين؛ البث العام يحتاج إلى خادم فيديو مباشر واتصال بحسابات المستخدمين.</p><video id="live-preview" playsinline autoplay muted hidden></video><div class="row live-controls"><button class="btn" id="live-start">تشغيل معاينة الكاميرا</button><button class="btn g" id="live-stop" disabled>إيقاف</button></div></div>`;
}
function feeds(){
 const options=[['latest','الأحدث','كل المنشورات الجديدة'],['friends','الأصدقاء','منشورات أصدقائك'],['suggested','مقترح لك','محتوى بحسب اهتماماتك'],['pages','الصفحات','من الصفحات التي تتابعها'],['groups','المجموعات','من مجتمعاتك']];
 const filter=S.feedMode||'latest';
 let list=S.posts.filter(p=>!S.hiddenPosts.includes(p.id)&&!S.blockedUsers.includes(Number(p.u))&&postMatchesPreferences(p)&&(Number(p.u)===0||canSeeProfileAudience(Number(p.u),p.audience||'عام',false)));
 if(filter==='friends')list=list.filter(p=>S.friends.includes(Number(p.u))||Number(p.u)===0);
 if(filter==='suggested')list=list.filter(p=>(S.interests||[]).some(x=>String(p.t||'').toLocaleLowerCase().includes(String(x).toLocaleLowerCase()))||p.demo);
 if(filter==='pages')list=list.filter(p=>p.pageId&&S.followedPages.includes(Number(p.pageId)));
 if(filter==='groups')list=list.filter(p=>p.groupId&&S.joinedGroups.includes(Number(p.groupId)));
 if(filter==='groups'&&S.activeGroup)list=list.filter(p=>Number(p.groupId)===Number(S.activeGroup));
 if(filter==='pages'&&S.activePage)list=list.filter(p=>Number(p.pageId)===Number(S.activePage));
 list.sort((a,b)=>(Number(b.createdAt)||0)-(Number(a.createdAt)||0));
 const group=filter==='groups'&&S.activeGroup?GROUPS.concat(S.myGroups||[]).find(x=>Number(x.id)===Number(S.activeGroup)):null;
 const page=filter==='pages'&&S.activePage?PAGES.concat(S.myPages||[]).find(x=>Number(x.id)===Number(S.activePage)):null;
 const heading=group?'منشورات مجموعة: '+esc(group.n):page?'منشورات صفحة: '+esc(page.n):'الموجز';
 const composeButton=group?'<button class="btn" data-compose-to-group="'+Number(group.id)+'">اكتب منشوراً للمجموعة</button>':page?'<button class="btn" data-compose-to-page="'+Number(page.id)+'">اكتب منشوراً للصفحة</button>':'';
 const clearButton=group||page?'<button class="btn g" data-clear-active-feed>عرض كل الموجز</button>':'';
 return '<div class="feed-title"><b>'+heading+'</b><span>اختر موجزك أو افتح منشورات مجموعة أو صفحة</span></div><div class="feed-filter-list">'+options.map(([id,title,desc])=>'<button class="feed-filter '+(filter===id?'on':'')+'" data-feed-mode="'+id+'"><b>'+title+'</b><small>'+desc+'</small></button>').join('')+'</div><div class="feed-tools"><button data-t="groups">المجموعات</button><button data-t="pages">الصفحات</button><button data-t="home">العودة إلى الرئيسية</button>'+composeButton+clearButton+'</div>'+paginatedPosts(list,'feeds:'+filter+':'+(S.activeGroup||0)+':'+(S.activePage||0),'<div class="c mu">لا توجد منشورات في هذا الموجز بعد.</div>');
}
function openPhotoOptions(field){
 const isAvatar=field==='avatar',current=S.me[field]||'';
 const d=document.createElement('div');d.className='photo-options-layer';
 const title=isAvatar?'الصورة الشخصية':'صورة الغلاف';
 d.innerHTML='<button class="photo-options-backdrop" aria-label="إغلاق"></button>'+
  '<section class="photo-options-sheet" role="dialog" aria-modal="true" aria-label="خيارات '+title+'">'+
   '<div class="photo-options-head"><b>'+title+'</b><button type="button" data-op="close" aria-label="إغلاق">×</button></div>'+
   (current?'<button class="photo-option" data-op="view">'+ic('eye',20)+'<span>عرض الصورة الحالية</span></button>':'')+
   '<button class="photo-option" data-op="gallery">'+ic('image',20)+'<span>اختيار صورة من الهاتف</span></button>'+
   '<button class="photo-option" data-op="camera">'+ic('camera',20)+'<span>التقاط صورة بالكاميرا</span></button>'+
   '<button class="photo-option" data-op="existing">'+ic('images',20)+'<span>اختيار من صوري المنشورة</span></button>'+
   (isAvatar?'<button class="photo-option" data-op="frame">'+ic('award',20)+'<span>إضافة إطار للصورة</span></button>':'')+
   (current?'<button class="photo-option danger" data-op="remove">'+ic('trash',20)+'<span>إزالة الصورة</span></button>':'')+
   '<button class="photo-option cancel" data-op="close">إلغاء</button>'+
   '<input id="photo-gallery-input" type="file" accept="image/*" hidden>'+
   '<input id="photo-camera-input" type="file" accept="image/*" capture="'+(isAvatar?'user':'environment')+'" hidden>'+
  '</section>';
 const close=()=>{d.remove();if(window._activeOverlayClose===close)window._activeOverlayClose=null};
 const pick=inputId=>{const input=d.querySelector('#'+inputId);if(!input)return;input.onchange=()=>{const file=input.files&&input.files[0];if(!file)return;close();openPhotoEditor(field,file)};input.click()};
 d.querySelectorAll('[data-op]').forEach(b=>b.onclick=()=>{
  const op=b.dataset.op;
  if(op==='close'){close();return}
  if(op==='gallery'){pick('photo-gallery-input');return}
  if(op==='camera'){pick('photo-camera-input');return}
  if(op==='view'){close();openPhotoViewer(current);return}
  if(op==='existing'){close();openPhotoLibrary(field);return}
  if(op==='frame'){close();openAvatarFramePicker();return}
  if(op==='remove'){
   const old=S.me[field];S.me[field]='';
   if(!save()){S.me[field]=old;toast('تعذر الحفظ؛ مساحة التخزين غير كافية');return}
   close();draw();toast('تمت إزالة '+title);return;
  }
 });
 d.querySelector('.photo-options-backdrop').onclick=close;
 window._activeOverlayClose=close;document.body.append(d);
}
function openPhotoLibrary(field){
 const photos=[];
 S.posts.filter(p=>p.u===0).forEach(p=>(p.imgs&&p.imgs.length?p.imgs:(p.img?[p.img]:[])).forEach(src=>{if(typeof src==='string'&&src.startsWith('data:image/'))photos.push(src)}));
 const unique=[...new Set(photos)];
 if(!unique.length){toast('لا توجد صور منشورة محفوظة على هذا الجهاز بعد');return}
 const d=document.createElement('div');d.className='photo-options-layer';
 d.innerHTML='<button class="photo-options-backdrop" aria-label="إغلاق"></button><section class="photo-library-sheet" role="dialog" aria-modal="true"><div class="photo-options-head"><b>اختر من صورك</b><button type="button" data-close aria-label="إغلاق">×</button></div><div class="photo-library-grid">'+unique.map((src,i)=>'<button type="button" data-photo-index="'+i+'"><img src="'+esc(src)+'" alt="صورة منشورة"></button>').join('')+'</div></section>';
 const close=()=>{d.remove();if(window._activeOverlayClose===close)window._activeOverlayClose=null};
 d.querySelector('.photo-options-backdrop').onclick=close;d.querySelector('[data-close]').onclick=close;
 d.querySelectorAll('[data-photo-index]').forEach(b=>b.onclick=()=>{const src=unique[Number(b.dataset.photoIndex)];close();openPhotoEditor(field,src)});
 window._activeOverlayClose=close;document.body.append(d);
}
function openAvatarFramePicker(){
 const frames=[['none','بدون إطار'],['green','أخضر أنيق'],['mauritania','ألوان موريتانيا'],['white','أبيض كلاسيكي']];
 const d=document.createElement('div');d.className='photo-options-layer';
 d.innerHTML='<button class="photo-options-backdrop" aria-label="إغلاق"></button><section class="photo-options-sheet" role="dialog" aria-modal="true"><div class="photo-options-head"><b>إطار الصورة</b><button type="button" data-close>×</button></div><div class="frame-choice-grid">'+frames.map(([id,name])=>'<button type="button" data-frame-choice="'+id+'"><span class="frame-sample frame-'+id+'"></span><span>'+name+'</span></button>').join('')+'</div><button class="photo-option cancel" data-close>إلغاء</button></section>';
 const close=()=>{d.remove();if(window._activeOverlayClose===close)window._activeOverlayClose=null};
 d.querySelector('.photo-options-backdrop').onclick=close;d.querySelectorAll('[data-close]').forEach(b=>b.onclick=close);
 d.querySelectorAll('[data-frame-choice]').forEach(b=>b.onclick=()=>{const old=S.me.avatarFrame;S.me.avatarFrame=b.dataset.frameChoice;if(!save()){S.me.avatarFrame=old;toast('تعذر حفظ الإطار');return}close();draw();toast('تم تحديث إطار الصورة')});
 window._activeOverlayClose=close;document.body.append(d);
}
function openPhotoEditor(field,fileOrUrl){
 const isAvatar=field==='avatar';
 const oldImage=S.me[field]||'',oldFrame=S.me.avatarFrame||'none';
 const objectUrl=typeof fileOrUrl==='string'?'':URL.createObjectURL(fileOrUrl);
 const source=typeof fileOrUrl==='string'?fileOrUrl:objectUrl;
 const img=new Image();
 img.onload=()=>{
  const d=document.createElement('div');d.className='photo-editor-layer';
  const outW=isAvatar?720:1400,outH=isAvatar?720:560;
  const frameOptions=isAvatar?'<label class="photo-frame-select"><span>إطار الصورة</span><select id="crop-frame"><option value="none">بدون إطار</option><option value="green">أخضر أنيق</option><option value="mauritania">ألوان موريتانيا</option><option value="white">أبيض كلاسيكي</option></select></label>':'';
  d.innerHTML='<section class="photo-editor-sheet" role="dialog" aria-modal="true" aria-label="تعديل '+(isAvatar?'الصورة الشخصية':'صورة الغلاف')+'">'+
   '<div class="photo-editor-head"><div><b>ضبط '+(isAvatar?'الصورة الشخصية':'صورة الغلاف')+'</b><small>حرّك الصورة وكبّرها حتى تظهر بالشكل الذي تريده</small></div><button type="button" id="crop-close" aria-label="إغلاق">×</button></div>'+
   '<div class="photo-crop-stage '+(isAvatar?'avatar':'cover')+'"><canvas id="crop-canvas" width="'+outW+'" height="'+outH+'"></canvas></div>'+
   '<div class="photo-crop-tools"><label for="crop-zoom">تكبير الصورة</label><input id="crop-zoom" type="range" min="1" max="3.2" step="0.02" value="1"><div class="photo-crop-actions"><button type="button" id="crop-rotate">'+ic('rotate-cw',18)+' تدوير</button><button type="button" id="crop-reset">'+ic('refresh-ccw',18)+' إعادة ضبط</button></div>'+frameOptions+'<label class="photo-share-toggle"><input type="checkbox" id="photo-share-feed" checked><span>انشر تحديث الصورة في آخر الأخبار وعلى ملفي الشخصي</span></label><small class="photo-share-note">أزل علامة الاختيار لحفظ الصورة في الملف الشخصي فقط دون نشرها.</small></div>'+
   '<div class="photo-editor-footer"><button type="button" id="crop-cancel">إلغاء</button><button type="button" id="crop-save">حفظ الصورة</button></div>'+
  '</section>';
  const canvas=d.querySelector('#crop-canvas'),ctx=canvas.getContext('2d'),zoomInput=d.querySelector('#crop-zoom'),frameSelect=d.querySelector('#crop-frame');
  let zoom=1,rotation=0,offsetX=0,offsetY=0,closed=false;
  const pointers=new Map();let lastPoint=null,pinchStart=0,pinchZoom=1;
  if(frameSelect)frameSelect.value=oldFrame;
  function clamp(v,min,max){return Math.max(min,Math.min(max,v))}
  function metrics(){
   const rotated=rotation%180!==0;
   const rw=rotated?img.naturalHeight:img.naturalWidth,rh=rotated?img.naturalWidth:img.naturalHeight;
   const scale=Math.max(outW/rw,outH/rh)*zoom;
   const px=outW/(canvas.clientWidth||320),py=outH/(canvas.clientHeight||(canvas.clientWidth||320)*outH/outW);
   const sw=rw*scale,sh=rh*scale;
   offsetX=clamp(offsetX,-Math.max(0,(sw-outW)/(2*px)),Math.max(0,(sw-outW)/(2*px)));
   offsetY=clamp(offsetY,-Math.max(0,(sh-outH)/(2*py)),Math.max(0,(sh-outH)/(2*py)));
   return {scale,px,py};
  }
  function renderCrop(){
   const {scale,px,py}=metrics();
   ctx.clearRect(0,0,outW,outH);ctx.fillStyle='#111';ctx.fillRect(0,0,outW,outH);
   ctx.save();ctx.translate(outW/2+offsetX*px,outH/2+offsetY*py);ctx.rotate(rotation*Math.PI/180);ctx.scale(scale,scale);ctx.drawImage(img,-img.naturalWidth/2,-img.naturalHeight/2);ctx.restore();
  }
  function close(){if(closed)return;closed=true;d.remove();if(objectUrl)URL.revokeObjectURL(objectUrl);if(window._activeOverlayClose===close)window._activeOverlayClose=null;document.removeEventListener('keydown',onKey)}
  function onKey(e){if(e.key==='Escape')close()}
  d.querySelector('#crop-close').onclick=close;d.querySelector('#crop-cancel').onclick=close;
  d.querySelector('#crop-rotate').onclick=()=>{rotation=(rotation+90)%360;offsetX=0;offsetY=0;renderCrop()};
  d.querySelector('#crop-reset').onclick=()=>{zoom=1;rotation=0;offsetX=0;offsetY=0;zoomInput.value='1';renderCrop()};
  zoomInput.oninput=()=>{zoom=Number(zoomInput.value)||1;renderCrop()};
  if(frameSelect)frameSelect.onchange=()=>{d.querySelector('.photo-crop-stage').dataset.frame=frameSelect.value};
  canvas.addEventListener('pointerdown',e=>{
   canvas.setPointerCapture(e.pointerId);pointers.set(e.pointerId,{x:e.clientX,y:e.clientY});
   if(pointers.size===1)lastPoint={x:e.clientX,y:e.clientY};
   if(pointers.size===2){const a=[...pointers.values()];pinchStart=Math.hypot(a[1].x-a[0].x,a[1].y-a[0].y);pinchZoom=zoom}
  });
  canvas.addEventListener('pointermove',e=>{
   if(!pointers.has(e.pointerId))return;
   pointers.set(e.pointerId,{x:e.clientX,y:e.clientY});
   if(pointers.size===1&&lastPoint){offsetX+=e.clientX-lastPoint.x;offsetY+=e.clientY-lastPoint.y;lastPoint={x:e.clientX,y:e.clientY};renderCrop()}
   else if(pointers.size===2&&pinchStart){const a=[...pointers.values()];const distance=Math.hypot(a[1].x-a[0].x,a[1].y-a[0].y);zoom=clamp(pinchZoom*distance/Math.max(1,pinchStart),1,3.2);zoomInput.value=String(zoom);renderCrop()}
  });
  const endPointer=e=>{pointers.delete(e.pointerId);lastPoint=pointers.size===1?[...pointers.values()][0]:null;if(pointers.size<2)pinchStart=0};
  canvas.addEventListener('pointerup',endPointer);canvas.addEventListener('pointercancel',endPointer);canvas.addEventListener('lostpointercapture',endPointer);
d.querySelector('#crop-save').onclick=()=>{
    renderCrop();
    const output=canvas.toDataURL('image/jpeg',.83);
    const shareUpdate=d.querySelector('#photo-share-feed')?.checked!==false;
    const oldNextId=S.nid,oldAvatar=S.me.avatar,oldCover=S.me.cover;
    S.me[field]=output;if(isAvatar&&frameSelect)S.me.avatarFrame=frameSelect.value;
    let updatePost=null;
    if(shareUpdate){
     const label=isAvatar?'الصورة الشخصية':'صورة الغلاف';
     updatePost={id:S.nid++,u:0,t:'قمت بتحديث '+label,i:0,img:output,imgs:[output],media:[{type:'image',src:output}],rx:{},my:null,c:[],sh:0,ts:'الآن',createdAt:Date.now(),audience:S.privacy.defaultAudience||'عام',profilePhotoUpdate:field};
     S.posts.unshift(updatePost);
    }
    if(!save()){
     S.me.avatar=oldAvatar;S.me.cover=oldCover;S.me.avatarFrame=oldFrame;S.nid=oldNextId;
     if(updatePost)S.posts=S.posts.filter(p=>p!==updatePost);
     toast('تعذر حفظ الصورة أو نشر تحديثها؛ جرّب صورة أصغر أو أزل علامة نشر التحديث');return
    }
    close();S.feedMode='latest';draw();toast(shareUpdate?'تم حفظ الصورة ونشر تحديثها في آخر الأخبار':'تم حفظ الصورة في ملفك الشخصي فقط');
   };
  window._activeOverlayClose=close;document.addEventListener('keydown',onKey);document.body.append(d);renderCrop();
 };
 img.onerror=()=>{if(objectUrl)URL.revokeObjectURL(objectUrl);toast('تعذر فتح الصورة؛ اختر صورة أخرى')};
 img.src=source;
}

function profilePhotoSources(ownerId=0){
 const sources=[];
 S.posts.filter(p=>Number(p.u)===Number(ownerId)&&!S.hiddenPosts.includes(p.id)&&!S.blockedUsers.includes(Number(p.u))&&canSeeProfileAudience(Number(ownerId),p.audience||'عام',Number(ownerId)===0&&!S.previewProfile)).forEach(p=>{
  const media=Array.isArray(p.media)?p.media.filter(x=>x&&x.type==='image').map(x=>x.src):[];
  const images=p.imgs&&p.imgs.length?p.imgs:(p.img?[p.img]:[]);
  sources.push(...images,...media);
 });
 return [...new Set(sources.filter(src=>typeof src==='string'&&src.length>0))];
}
function canSeeProfileAudience(ownerId,audience,isMine){
 if(isMine)return true;
 if(audience==='أنا فقط'||audience==='المقربون')return false;
 if(audience==='الأصدقاء')return ownerId!==0&&S.friends.includes(Number(ownerId));
 return true;
}

function profileCompletionData(){
 const checks=[
  {key:'name',label:'الاسم الظاهر',done:!!String(S.me.n||'').trim()},
  {key:'avatar',label:'الصورة الشخصية',done:!!S.me.avatar},
  {key:'tribe',label:'القبيلة',done:!!String(S.me.tribe||'').trim()},
   {key:'wilaya',label:'الولاية',done:!!String(S.me.wilaya||'').trim()},
  {key:'bio',label:'النبذة الشخصية',done:!!String(S.me.bio||'').trim()},
  {key:'city',label:'المدينة الحالية',done:!!String(S.me.city||'').trim()},
  {key:'work',label:'العمل',done:!!String(S.me.work||'').trim()},
  {key:'education',label:'التعليم',done:!!String(S.me.education||'').trim()},
  {key:'hobbies',label:'الهوايات والاهتمامات',done:!!String(S.me.hobbies||'').trim()},
  {key:'username',label:'اسم المستخدم',done:!!String(S.me.username||'').trim()}
 ];
 const completed=checks.filter(item=>item.done).length;
 return {checks,completed,total:checks.length,percent:Math.round(completed/checks.length*100),missing:checks.filter(item=>!item.done)};
}
function openProfileEditor(){
 const existing=document.querySelector('.profile-editor-overlay');
 if(existing){const first=existing.querySelector('[data-profile-name]');if(first)first.focus();return}
 const previousFocus=document.activeElement;
 const d=document.createElement('div');d.className='profile-editor-overlay';
 const photos=profilePhotoSources(0),featured=S.me.featuredPhotos||[];
 const groups=[
  {title:'هوية الخيمة',description:'القبيلة والولاية اللتان تميّزان خيمتك بين الخيام',keys:['tribe','wilaya']},
   {title:'المعلومات الشخصية',description:'المعلومات الأساسية التي تساعد الناس على التعرف عليك',keys:['bio','city','hometown','birthday','relationship']},
  {title:'العمل والتعليم',description:'أضف خبراتك ودراستك باختصار',keys:['work','education']},
  {title:'الاهتمامات والروابط',description:'شارك اهتماماتك ورابط موقعك إن وجد',keys:['hobbies','website']}
 ];
 const makeField=field=>{
  const value=String(S.me[field.key]||'');
  const audience=(S.me.profileVisibility||{})[field.key]||'عام';
  const id='profile-field-'+field.key;
  let control='';
  if(field.type==='textarea')control='<textarea id="'+id+'" data-profile-field="'+field.key+'" maxlength="'+field.max+'" rows="3" placeholder="'+(field.key==='bio'?'اكتب نبذة قصيرة وواضحة عن نفسك...':field.label)+'">'+esc(value)+'</textarea>';
  else if(field.type==='wilaya'){
    control='<select id="'+id+'" data-profile-field="'+field.key+'"><option value="">اختر ولايتك</option>'+WILAYAS.map(option=>'<option value="'+esc(option)+'" '+(value===option?'selected':'')+'>'+esc(option)+'</option>').join('')+'</select>';
   }else if(field.type==='relationship'){
   const options=['','أعزب','متزوج','مخطوب','منفصل','أفضل عدم الإجابة'];
   control='<select id="'+id+'" data-profile-field="'+field.key+'">'+options.map(option=>'<option value="'+esc(option)+'" '+(value===option?'selected':'')+'>'+(option?esc(option):'اختر الحالة الاجتماعية')+'</option>').join('')+'</select>';
  }else control='<input id="'+id+'" data-profile-field="'+field.key+'" type="'+(field.type==='date'?'date':'text')+'" maxlength="'+field.max+'" value="'+esc(value)+'" placeholder="'+(field.key==='city'?'مثلاً: نواكشوط':field.key==='work'?'المسمى الوظيفي أو جهة العمل':field.key==='education'?'المؤسسة أو مجال الدراسة':field.key==='website'?'https://example.com':field.label)+'">';
  return '<div class="profile-edit-field"><div class="profile-edit-label"><label for="'+id+'">'+esc(field.label)+'</label><label class="profile-field-audience"><span>الظهور</span><select data-profile-audience="'+field.key+'" aria-label="من يستطيع رؤية '+esc(field.label)+'"><option value="عام" '+(audience==='عام'?'selected':'')+'>عام</option><option value="الأصدقاء" '+(audience==='الأصدقاء'?'selected':'')+'>الأصدقاء</option><option value="أنا فقط" '+(audience==='أنا فقط'?'selected':'')+'>أنا فقط</option></select></label></div>'+control+'</div>';
 };
 const fieldMarkup=groups.map(group=>'<section class="profile-edit-section"><div class="profile-edit-section-head"><b>'+group.title+'</b><small>'+group.description+'</small></div>'+group.keys.map(key=>PROFILE_FIELDS.find(field=>field.key===key)).filter(Boolean).map(makeField).join('')+'</section>').join('');
 const completion=profileCompletionData();
 const photoMarkup=photos.length?'<div class="profile-feature-picker">'+photos.map((src,index)=>'<label class="profile-feature-choice"><input type="checkbox" data-featured-index="'+index+'" '+(featured.includes(src)?'checked':'')+'><img src="'+esc(src)+'" alt="صورة من منشوراتك"><span>اختيار الصورة</span></label>').join('')+'</div>':'<div class="profile-empty-featured">انشر صوراً في ملفك أولاً، ثم اختر منها صوراً مميزة.</div>';
 d.innerHTML='<div class="profile-editor-backdrop" data-profile-editor-close></div><section class="profile-editor-sheet" role="dialog" aria-modal="true" aria-labelledby="profile-editor-title">'+
  '<header class="profile-editor-head"><div><b id="profile-editor-title">تعديل الملف الشخصي</b><small>رتّب معلوماتك وحدد خصوصية كل معلومة</small></div><button type="button" data-profile-editor-close aria-label="إغلاق">×</button></header>'+
  '<div class="profile-editor-body">'+
   '<section class="profile-edit-section profile-edit-identity"><div class="profile-edit-section-head"><b>الهوية على الخيام</b><small>هذه المعلومات تظهر في مقدمة ملفك الشخصي</small></div>'+
    '<div class="profile-edit-field"><label for="profile-display-name">الاسم الظاهر</label><input id="profile-display-name" data-profile-name maxlength="30" value="'+esc(S.me.n||'')+'" placeholder="اكتب اسمك الذي يعرفك به الناس"></div>'+
    '<div class="profile-edit-field"><label for="profile-username">اسم المستخدم</label><div class="profile-username-input"><span>@</span><input id="profile-username" data-profile-field="username" maxlength="24" value="'+esc(S.me.username||'')+'" placeholder="اسم قصير بالإنجليزية"></div><small class="profile-field-help">استخدم الحروف الإنجليزية والأرقام والنقطة أو الشرطة السفلية.</small></div>'+
   '</section>'+
   fieldMarkup+
   '<section class="profile-edit-section profile-edit-featured"><div class="profile-edit-section-head"><b>الصور المميزة</b><small>اختر حتى خمس صور لتظهر في بداية ملفك الشخصي</small></div>'+photoMarkup+'</section>'+
   '<label class="profile-edit-share"><input type="checkbox" id="profile-edit-share"><span><b>مشاركة تحديث الملف</b><small>انشر إشعاراً في آخر الأخبار عند تغيير معلوماتك</small></span></label>'+
   '<div class="profile-editor-privacy-note"><span>🔒</span><span>تحكم في ظهور كل معلومة من قائمة «الظهور». اختيار «أنا فقط» يخفيها عن بقية الأعضاء.</span></div>'+
  '</div>'+
  '<footer class="profile-editor-footer"><button type="button" class="btn g" data-profile-editor-close>إلغاء</button><button type="button" class="btn" id="profile-editor-save">حفظ التغييرات</button></footer>'+
 '</section>';
 const dialog=d.querySelector('.profile-editor-sheet');
 const close=()=>{
  d.remove();
  document.removeEventListener('keydown',onKey);
  if(window._activeOverlayClose===close)window._activeOverlayClose=null;
  if(previousFocus&&previousFocus.isConnected&&typeof previousFocus.focus==='function'){try{previousFocus.focus()}catch(error){}}
 };
 const onKey=e=>{
  if(e.key==='Escape'){e.preventDefault();close();return}
  if(e.key==='Tab'){
   const focusable=[...dialog.querySelectorAll('button:not([disabled]),input:not([disabled]),textarea:not([disabled]),select:not([disabled]),[tabindex]:not([tabindex="-1"])')].filter(node=>!node.hidden);
   if(!focusable.length){e.preventDefault();return}
   const first=focusable[0],last=focusable[focusable.length-1];
   if(!dialog.contains(document.activeElement)){e.preventDefault();first.focus()}
   else if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus()}
   else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus()}
  }
 };
 d.querySelectorAll('[data-profile-editor-close]').forEach(button=>button.onclick=close);
 d.querySelectorAll('[data-featured-index]').forEach(input=>input.onchange=()=>{
  const checked=d.querySelectorAll('[data-featured-index]:checked');
  if(checked.length>5){input.checked=false;toast('يمكنك اختيار خمس صور مميزة فقط')}
 });
 d.querySelector('#profile-editor-save').onclick=()=>{
  const name=d.querySelector('[data-profile-name]').value.trim();
  if(!name){toast('اكتب اسمك الظاهر أولاً');d.querySelector('[data-profile-name]').focus();return}
  const usernameRaw=(d.querySelector('[data-profile-field="username"]').value||'').trim().replace(/^@/,'');
  const username=usernameRaw.replace(/[^a-zA-Z0-9._]/g,'').slice(0,24);
  if(usernameRaw&&username.length<3){toast('اسم المستخدم يجب أن يحتوي على ثلاثة أحرف أو أكثر');d.querySelector('#profile-username').focus();return}
  const oldMe=JSON.parse(JSON.stringify(S.me)),oldNid=S.nid;
  const oldSignature=JSON.stringify({n:S.me.n,username:S.me.username,fields:PROFILE_FIELDS.map(field=>[field.key,S.me[field.key],(S.me.profileVisibility||{})[field.key]]),featured:S.me.featuredPhotos||[]});
  S.me.n=name.slice(0,30);
  S.me.username=username;
  S.me.profileVisibility=S.me.profileVisibility||{};
  PROFILE_FIELDS.forEach(field=>{
   const input=d.querySelector('[data-profile-field="'+field.key+'"]');
   const audience=d.querySelector('[data-profile-audience="'+field.key+'"]');
   S.me[field.key]=input?input.value.trim().slice(0,field.max):'';
   S.me.profileVisibility[field.key]=audience?audience.value:'عام';
  });
  S.me.bio=S.me.bio||'';
  S.me.featuredPhotos=[...d.querySelectorAll('[data-featured-index]:checked')].map(input=>photos[Number(input.dataset.featuredIndex)]).filter(Boolean).slice(0,5);
  const newSignature=JSON.stringify({n:S.me.n,username:S.me.username,fields:PROFILE_FIELDS.map(field=>[field.key,S.me[field.key],(S.me.profileVisibility||{})[field.key]]),featured:S.me.featuredPhotos||[]});
  const changed=oldSignature!==newSignature;
  const share=d.querySelector('#profile-edit-share').checked;
  let updatePost=null;
  if(share&&changed){
   updatePost={id:S.nid++,u:0,t:'حدّثت معلومات ملفي الشخصي في الخيام',i:0,rx:{},my:null,c:[],sh:0,ts:'الآن',createdAt:Date.now(),audience:S.privacy.defaultAudience||'عام',profileUpdate:true};
   S.posts.unshift(updatePost);
  }
  if(!save()){
   S.me=oldMe;S.nid=oldNid;if(updatePost)S.posts=S.posts.filter(p=>p!==updatePost);
   toast('تعذر الحفظ؛ مساحة التخزين قد تكون ممتلئة');return;
  }
  S.previewProfile=false;close();draw();toast('تم تحديث ملفك الشخصي بنجاح');
 };
 document.body.append(d);
 window._activeOverlayClose=close;document.addEventListener('keydown',onKey);
 setTimeout(()=>{if(d.isConnected)d.querySelector('[data-profile-name]')?.focus()},40);
}



const TENT_ASSET_ROOT='assets/tent-world/';
const TENT_ITEM_OPTIONS=[
 {key:'tentWhite',label:'الخيمة البيضاء',file:'tent-white-blue.webp',kind:'tent'},
 {key:'tentBlack',label:'الخيمة السوداء',file:'tent-black-woven.webp',kind:'tent'},
 {key:'saddle',label:'السرج الموريتاني',file:'saddle.webp'},
 {key:'mattress',label:'الفراش الأحمر',file:'mattress-red.webp'},
 {key:'cushions',label:'الوسائد',file:'cushions.webp'},
 {key:'carpet',label:'الزربية',file:'carpet.webp'},
 {key:'tea',label:'عدة الشاي والنعناع',file:'tea-set.webp'},
 {key:'mabkhara',label:'المبخرة',file:'mabkhara.webp'}
];
function normalizeTentSetup(value){
 const source=value&&typeof value==='object'&&!Array.isArray(value)?value:{};
 const rawItems=source.items&&typeof source.items==='object'&&!Array.isArray(source.items)?source.items:{};
 const items={};
 TENT_ITEM_OPTIONS.forEach(item=>{items[item.key]=rawItems[item.key]===true});
 if(rawItems.tentWhite===undefined&&rawItems.tentBlack===undefined){
  const legacyBlack=source.color==='black';
  items.tentWhite=!legacyBlack;items.tentBlack=legacyBlack;
 }
 return {
  color:items.tentBlack&&!items.tentWhite?'black':'white',
  host:source.host==='female'?'female':'none',
  items
 };
}
function renderTentScene(value,person){
 const config=normalizeTentSetup(value);
 const name=String(person&&person.n||'صاحب الخيمة').slice(0,50);
 const host=config.host==='female'?'host-female.webp':'';
 const hostMarkup=host?'<img class="tent-host-figure" src="'+TENT_ASSET_ROOT+host+'" alt="مضيف افتراضي داخل الخيمة" loading="lazy" decoding="async" draggable="false">':'';
 const tents=TENT_ITEM_OPTIONS.filter(item=>item.kind==='tent'&&config.items[item.key]);
 const tentMarkup=tents.map(item=>'<img class="tent-piece tent-piece-'+item.key+'" src="'+TENT_ASSET_ROOT+item.file+'" alt="'+item.label+'" decoding="async" draggable="false">').join('');
 const objects=TENT_ITEM_OPTIONS.filter(item=>item.kind!=='tent'&&config.items[item.key]).map(item=>
  '<div class="tent-object tent-object-'+item.key+'"><img src="'+TENT_ASSET_ROOT+item.file+'" alt="'+item.label+'" loading="lazy" decoding="async" draggable="false"></div>'
 ).join('');
 const greeting=host?'<div class="tent-host-greeting">حيّاك الله، تفضل</div>':'';
 return '<div class="tent-stage" data-tent-theme="'+config.color+'" data-tent-count="'+tents.length+'">'+
  '<img class="tent-stage-bg" src="'+TENT_ASSET_ROOT+'scene-oasis.webp" alt="" aria-hidden="true" decoding="async" draggable="false">'+
  (tentMarkup?'<div class="tent-stage-tents" aria-label="خيام صاحب الخيمة">'+tentMarkup+'</div>':'')+
  '<div class="tent-stage-nameplate">خيمة '+esc(name)+'</div>'+
  hostMarkup+greeting+
  (objects?'<div class="tent-stage-objects" aria-label="مقتنيات الخيمة">'+objects+'</div>':'')+
 '</div>';
}
function openTentCustomizer(){
 if(document.querySelector('.tent-customizer-overlay'))return;
 let draft=normalizeTentSetup(S.me.tent);
 const overlay=document.createElement('div');
 overlay.className='tent-customizer-overlay';
 const render=()=>{
  const colorChoice=(color,label,file)=>'<button type="button" class="tent-choice tent-color-choice '+(draft.color===color?'is-selected':'')+'" data-tent-color="'+color+'" aria-pressed="'+(draft.color===color)+'"><img src="'+TENT_ASSET_ROOT+file+'" alt=""><span>'+label+'</span></button>';
  const hostChoice=(host,label,file)=>'<button type="button" class="tent-choice tent-host-choice '+(draft.host===host?'is-selected':'')+'" data-tent-host="'+host+'" aria-pressed="'+(draft.host===host)+'">'+(file?'<img src="'+TENT_ASSET_ROOT+file+'" alt="">':'<span class="tent-host-none">بدون</span>')+'<span>'+label+'</span></button>';
  const itemChoice=item=>'<button type="button" class="tent-choice tent-item-choice '+(draft.items[item.key]?'is-selected':'')+'" data-tent-item="'+item.key+'" aria-pressed="'+draft.items[item.key]+'"><img src="'+TENT_ASSET_ROOT+item.file+'" alt=""><span>'+item.label+'</span><i aria-hidden="true">'+(draft.items[item.key]?'✓':'+')+'</i></button>';
  overlay.innerHTML=
   '<button type="button" class="tent-customizer-backdrop" data-tent-cancel aria-label="إغلاق"></button>'+
   '<section class="tent-customizer-sheet" role="dialog" aria-modal="true" aria-labelledby="tent-customizer-title">'+
    '<header class="tent-customizer-header"><div><b id="tent-customizer-title">تخصيص خيمتي</b><small>اختر المشهد والمضيف والمقتنيات التي تعبّر عنك</small></div><button type="button" data-tent-cancel aria-label="إغلاق">×</button></header>'+
    '<div class="tent-customizer-body">'+
     '<div class="tent-customizer-preview">'+renderTentScene(draft,S.me)+'</div>'+
     '<section class="tent-customizer-section"><h3>مضيف الخيمة الافتراضي</h3><p>اختياري؛ يمكنك إبقاء الخيمة دون شخصية.</p><div class="tent-choice-grid tent-host-grid">'+hostChoice('none','بدون مضيف','')+hostChoice('female','مضيفة امرأة','host-female.webp')+'</div></section>'+
     '<section class="tent-customizer-section"><h3>مقتنيات الخيمة</h3><p>أضف أيًّا منها كما تشاء: الخيمتين والسرج والأثاث. مشهد العشب والنخيل ثابت لا يتغير.</p><div class="tent-choice-grid tent-items-grid">'+TENT_ITEM_OPTIONS.map(itemChoice).join('')+'</div></section>'+
     '<p class="tent-customizer-note">هذه نسخة أولية: تُحفظ اختيارات الخيمة على هذا الجهاز، والمضيف هنا صورة ثابتة بلا صوت أو حركة بعد.</p>'+
    '</div>'+
    '<footer class="tent-customizer-footer"><button type="button" class="btn g" data-tent-cancel>إلغاء</button><button type="button" class="btn" data-tent-save>حفظ الخيمة</button></footer>'+
   '</section>';
 };
 const close=()=>{
  overlay.remove();
  document.removeEventListener('keydown',onKey);
  if(window._activeOverlayClose===close)window._activeOverlayClose=null;
 };
 const onKey=event=>{if(event.key==='Escape'){event.preventDefault();close()}};
 render();
 overlay.addEventListener('click',event=>{
  const target=event.target.closest('[data-tent-color],[data-tent-host],[data-tent-item],[data-tent-save],[data-tent-cancel]');
  if(!target)return;
  if(target.hasAttribute('data-tent-cancel')){close();return}
  if(target.hasAttribute('data-tent-color'))draft.color=target.dataset.tentColor==='black'?'black':'white';
  else if(target.hasAttribute('data-tent-host'))draft.host=target.dataset.tentHost==='female'?'female':'none';
  else if(target.hasAttribute('data-tent-item')){
   const key=target.dataset.tentItem;
   if(TENT_ITEM_OPTIONS.some(item=>item.key===key))draft.items[key]=!draft.items[key];
  }else if(target.hasAttribute('data-tent-save')){
   const previous=S.me.tent;
   S.me.tent=normalizeTentSetup(draft);
   if(!save()){S.me.tent=previous;return}
   close();draw();toast('تم حفظ تصميم خيمتك على هذا الجهاز');return;
  }
  render();
 });
 document.body.append(overlay);
 window._activeOverlayClose=close;
 document.addEventListener('keydown',onKey);
 const closeButton=overlay.querySelector('[data-tent-cancel]');
 if(closeButton)closeButton.focus();
}

function profile(){
 const profileId=Number(S.profileViewId)||0,preview=profileId===0&&S.previewProfile,isMine=profileId===0&&!preview;
 const person=profileId===0?S.me:U(profileId);
 const profileData=profileId===0?S.me:((S.friendProfiles&&S.friendProfiles[profileId])||{});
 if(profileId!==0&&S.blockedUsers.includes(profileId))return '<div class="c profile-blocked"><h3>هذا الملف غير متاح</h3><p class="mu">لقد حظرت هذا الحساب على هذا الجهاز.</p><button class="btn g" data-unblock-profile="'+profileId+'">إلغاء الحظر</button></div>';
 const allMemberPosts=S.posts.filter(p=>!S.hiddenPosts.includes(p.id)&&((Number(p.u)===profileId)||(profileId===0&&(p.taggedUsers||[]).map(Number).includes(0)))&&!S.blockedUsers.includes(Number(p.u)));
 const memberPosts=allMemberPosts.filter(p=>canSeeProfileAudience(Number(p.u),p.audience||'عام',Number(p.u)===0&&isMine)&&!(profileId===0&&(p.taggedUsers||[]).map(Number).includes(0)&&((S.privacy.timelineReview&&!p.timelineApproved)||p.timelineHidden))).sort((a,b)=>(Number(b.createdAt)||0)-(Number(a.createdAt)||0));
 const photos=profilePhotoSources(profileId);
 const featured=(profileData.featuredPhotos||[]).filter(src=>photos.includes(src)).slice(0,5);
 const active=S.profileSection||'posts';let content='';
 if(active==='photos')content=photos.length?'<div class="profile-photo-grid">'+photos.map((src,index)=>'<button type="button" class="profile-photo" data-profile-photo-index="'+index+'"><img src="'+esc(safeImageSrc(src))+'" alt="صورة منشورة" loading="lazy"></button>').join('')+'</div>':'<div class="c profile-empty-state"><span>▧</span><b>لا توجد صور بعد</b><small>الصور التي تشاركها في منشوراتك ستظهر هنا.</small></div>';
 else if(active==='about'){
  const visible=PROFILE_FIELDS.filter(field=>profileData[field.key]&&canSeeProfileAudience(profileId,(profileData.profileVisibility||{})[field.key]||'عام',isMine));
  content='<section class="c profile-info-card"><div class="profile-section-heading"><div><h3>معلومات عن '+esc(person.n)+'</h3><p>التفاصيل التي اختار صاحب الملف مشاركتها</p></div>'+(isMine?'<button type="button" class="btn g" id="profile-edit-open-about">تعديل</button>':'')+'</div>'+ (visible.length?visible.map(field=>'<div class="profile-info-row"><span>'+field.label+'</span><b>'+esc(profileData[field.key])+'</b></div>').join(''):'<div class="profile-empty-state"><span>⌑</span><b>المعلومات غير متاحة</b><small>لم يضف هذا العضو معلومات عامة إلى ملفه الشخصي.</small></div>')+'</section>';
 }
 else if(active==='friends'){
  const friendListAudience=profileId===0?(S.privacy.friendsAudience||'عام'):(profileData.friendsAudience||'عام');
  const friendListVisible=isMine||canSeeProfileAudience(profileId,friendListAudience,false);
  const list=friendListVisible?(profileId===0?S.friends:(Array.isArray(profileData.friends)?profileData.friends:[])).filter(id=>!S.blockedUsers.includes(id)):[];
  content='<section class="c profile-info-card"><div class="profile-section-heading"><div><h3>'+(isMine?'الأصدقاء':'الأصدقاء')+'</h3><p>'+(isMine?'الأشخاص المرتبطون بملفك':'الأصدقاء الذين يمكن عرضهم')+'</p></div><strong>'+list.length+'</strong></div>'+ (friendListVisible?(list.length?list.map(id=>'<div class="profile-friend-row">'+av(id)+'<button type="button" data-profile-open="'+id+'">'+esc(U(id).n)+'</button><span>صديق</span></div>').join(''):'<div class="profile-empty-state"><span>♙</span><b>لا توجد بيانات أصدقاء متاحة</b></div>'):'<div class="profile-empty-state"><span>🔒</span><b>قائمة الأصدقاء خاصة</b><small>لا يمكن عرض هذه القائمة وفق إعدادات الخصوصية.</small></div>')+'</section>';
 }
 else if(active==='reels'){
  const videos=memberPosts.filter(p=>(p.media||[]).some(m=>m&&m.type==='video')||(p.imgs||[]).some(src=>/\.(mp4|webm|ogg)(?:$|[?#])/i.test(src)));
  content=paginatedPosts(videos,'profile:'+profileId+':reels','<div class="c profile-empty-state"><span>▷</span><b>لا توجد مقاطع منشورة</b><small>ستظهر مقاطع الفيديو التي يشاركها هذا الملف هنا.</small></div>');
 }
 else content=paginatedPosts(memberPosts,'profile:'+profileId+':'+active,'<div class="c profile-empty-state"><span>▤</span><b>لا توجد منشورات بعد</b><small>'+(isMine?'شارك أول منشور ليبدأ ملفك الشخصي في التكوّن.':'لم يشارك هذا العضو منشورات يمكن عرضها حالياً.')+'</small>'+(isMine?'<button type="button" class="btn" data-t="home">إنشاء منشور</button>':'')+'</div>');
 const coverMarkup=renderTentScene(profileData.tent,person);
 const profileAvatarMissing=profileId===0&&!String(profileData.avatar||'').trim();
 const ownerAvatarMarkup=profileAvatarMissing?'<div class="av khayma-owner-avatar khayma-owner-avatar-empty" aria-label="لم تضف صورتك بعد">'+ic('user-round',38)+'<small>'+translateLabel('لم تضف صورتك بعد')+'</small></div>':av(profileId,'khayma-owner-avatar');
 const avatarControls=isMine?'<button type="button" id="avatar-photo-edit" class="profile-avatar-edit" aria-label="تغيير الصورة الشخصية">'+ic('camera',15)+'</button>':'';
 const ownerAvatarBlock='<div class="khayma-owner-photo-wrap">'+ownerAvatarMarkup+avatarControls+'</div>';
 const avatarPrompt=isMine&&profileAvatarMissing?'<div class="khayma-photo-prompt"><span>'+translateLabel('أضف صورتك لتكتمل خيمتك')+'</span><button type="button" id="profile-add-avatar">'+translateLabel('أضف صورتي')+'</button></div>':'';
 const coverEditControl=isMine?'<button type="button" id="tent-customize" class="khayma-scene-edit">'+ic('image',15)+' تخصيص الخيمة والأثاث</button>':'';
 const isFriend=profileId!==0&&S.friends.includes(profileId);
 const isFollowing=profileId!==0&&S.following.includes(profileId);
 const hasSent=profileId!==0&&S.sentReqs.includes(profileId);
 const profileActions=isMine?
  '<button type="button" class="btn profile-edit-main" id="profile-edit-open">'+ic('edit',16)+' تعديل الخيمة</button><div class="profile-more"><button type="button" id="profile-more" aria-label="خيارات الملف الشخصي">•••</button><div class="profile-menu"><button type="button" id="view-profile-public">'+ic('eye',16)+' عرض الخيمة كما يراها الزوار</button><button type="button" id="avatar-photo-edit-menu">'+ic('user',16)+' تغيير الصورة الشخصية</button><button type="button" data-t="settings">'+ic('settings',16)+' الخصوصية والإعدادات</button></div></div>'
  :
  '<div class="profile-more"><button type="button" id="profile-more" aria-label="خيارات الملف الشخصي">•••</button><div class="profile-menu"><button type="button" data-profile-report="'+profileId+'">'+ic('flag',16)+' الإبلاغ عن الملف</button><button type="button" data-profile-block="'+profileId+'">'+ic('slash',16)+' حظر الحساب</button>'+(isFriend?'<button type="button" data-profile-unfriend="'+profileId+'">'+ic('user-minus',16)+' إزالة من الأصدقاء</button>':'')+'</div></div><button class="btn" type="button" data-profile-follow="'+profileId+'">'+ic('user-plus',16)+(isFollowing?' تتابع':' متابعة')+'</button>'+(isFriend?'<span class="profile-friend-badge">صديق</span>':hasSent?'<span class="profile-friend-badge">تم إرسال طلب الصداقة</span>':'<button class="btn g" type="button" data-profile-add="'+profileId+'">'+ic('users',16)+' إضافة صديق</button>')+'<button class="btn g" type="button" data-profile-message="'+profileId+'">'+ic('chat',16)+' مراسلة</button>';
 const storyOwner=profileId===0?S.me:profileData;
 const storyPool=profileId===0?S.myStories:(Array.isArray(profileData.stories)?profileData.stories:[]);
 const canShowHighlights=profileId===0?canSeeProfileAudience(0,S.privacy.storyAudience||'الأصدقاء',isMine):canSeeProfileAudience(profileId,profileData.storyAudience||'عام',false);
 const storyHighlights=canShowHighlights?(storyOwner.storyHighlights||[]).map(id=>storyPool.find(item=>String(item.id)===String(id))).filter(Boolean):[];
 const storyHighlightsMarkup=storyHighlights.length?'<div class="profile-featured-strip profile-stories-strip"><div class="profile-featured-title">قصص مميزة</div><div class="profile-featured-list">'+storyHighlights.map((item,index)=>'<button type="button" data-profile-story-highlight="'+index+'">'+((item.video||item.type==='video')?'<span class="profile-story-video">'+ic('play',22)+'</span>':'<img src="'+esc(safeImageSrc(item.img||''))+'" alt="قصة مميزة">')+'<span>'+esc(item.text||'قصة '+(index+1))+'</span></button>').join('')+'</div></div>':'';
 const featuredMarkup=featured.length?'<div class="profile-featured-strip"><div class="profile-featured-title">صور مميزة</div><div class="profile-featured-list">'+featured.map((src,index)=>'<button type="button" data-featured-photo="'+index+'"><img src="'+esc(safeImageSrc(src))+'" alt="صورة مميزة"><span>صورة '+(index+1)+'</span></button>').join('')+'</div></div>':'';
 const introFirst=field=>field.key==='tribe'||field.key==='wilaya'?1:0;
  const introText=field=>(field.key==='tribe'?'قبيلة ':field.key==='wilaya'?'ولاية ':'')+profileData[field.key];
  const intro=PROFILE_FIELDS.slice().sort((a,b)=>introFirst(b)-introFirst(a)).filter(field=>profileData[field.key]&&canSeeProfileAudience(profileId,(profileData.profileVisibility||{})[field.key]||'عام',isMine)).slice(0,4).map(field=>'<span class="profile-intro-item">'+ic('info',14)+esc(introText(field))+'</span>').join('');
 const username=profileData.username?'<p class="profile-username">@'+esc(profileData.username)+'</p>':'';
 const stats=isMine?[
  [S.friends.length,'الأصدقاء'],[S.following.length,'يتابعهم'],[memberPosts.length,'المنشورات']
 ]:[[memberPosts.length,'المنشورات'],[isFriend?'✓':'—','الصداقة'],[isFollowing?'✓':'—','المتابعة']];
 const statsMarkup='<div class="profile-stats">'+stats.map(([value,label])=>'<div><b>'+value+'</b><span>'+label+'</span></div>').join('')+'</div>';
 const completion=profileCompletionData();
 const missingPreview=completion.missing.slice(0,3).map(item=>'<span>'+esc(item.label)+'</span>').join('');
 const completionMarkup=isMine?'<section class="profile-completion-card"><div class="profile-completion-top"><div><b>اكتمال ملفك الشخصي</b><small>'+(completion.percent===100?'أحسنت! أضفت كل المعلومات الأساسية.':'أضف بعض التفاصيل ليصبح ملفك أكثر اكتمالاً.')+'</small></div><strong>'+completion.percent+'٪</strong></div><div class="profile-completion-track" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="'+completion.percent+'"><i style="width:'+completion.percent+'%"></i></div><div class="profile-completion-bottom"><span>'+completion.completed+' من '+completion.total+' عناصر مكتملة</span><button type="button" id="profile-complete-open">'+(completion.percent===100?'مراجعة الملف':'استكمال الملف الشخصي')+'</button></div>'+(missingPreview?'<div class="profile-completion-missing"><small>ما يزال ينقصك:</small>'+missingPreview+'</div>':'')+'</section>':'';
 return (preview?'<div class="profile-preview-banner"><span>معاينة الملف كما يراه الآخرون</span><button type="button" id="profile-preview-exit">إنهاء المعاينة</button></div>':'')+
  '<div class="profile-cover khayma-profile"><div class="profile-cover-art khayma-cover-art">'+coverMarkup+'</div>'+
  '<div class="profile-about khayma-profile-about"><div class="khayma-owner-card"><div class="khayma-owner-identity">'+ownerAvatarBlock+'<div class="khayma-owner-details"><div class="profile-identity-kicker">'+translateLabel('صاحب الخيمة')+'</div><h2><span>'+translateLabel('خيمة')+'</span><strong>'+esc(person.n)+'</strong></h2>'+username+'<p class="profile-bio">'+esc(canSeeProfileAudience(profileId,(profileData.profileVisibility||{}).bio||'عام',isMine)?(profileData.bio||(profileId===0?'أضف نبذة قصيرة تعرّف الناس بك':'عضو في الخيام')):(profileId===0?'نبذتك مخفية في المعاينة':'عضو في الخيام'))+'</p></div></div>'+avatarPrompt+
  '<div class="profile-intro-list">'+intro+'</div>'+statsMarkup+
  '<div class="row profile-buttons">'+profileActions+'</div>'+coverEditControl+'</div></div>'+completionMarkup+featuredMarkup+storyHighlightsMarkup+
  '<div class="profile-tabs khayma-tabs" role="tablist" aria-label="أقسام الخيمة"><button role="tab" aria-selected="'+(active==='posts')+'" data-profile-section="posts" class="'+(active==='posts'?'on':'')+'">'+translateLabel('أحاديث المجلس')+'</button><button role="tab" aria-selected="'+(active==='about')+'" data-profile-section="about" class="'+(active==='about'?'on':'')+'">'+translateLabel('عن الخيمة')+'</button><button role="tab" aria-selected="'+(active==='photos')+'" data-profile-section="photos" class="'+(active==='photos'?'on':'')+'">الصور</button><button role="tab" aria-selected="'+(active==='friends')+'" data-profile-section="friends" class="'+(active==='friends'?'on':'')+'">الأصدقاء</button><button role="tab" aria-selected="'+(active==='reels')+'" data-profile-section="reels" class="'+(active==='reels'?'on':'')+'">المقاطع</button></div>'+
  '<div class="profile-content'+(active==='photos'?' is-photo-gallery':'')+'">'+content+'</div>';
}

function compressPhoto(file,maxWidth=900,quality=.72){
 return new Promise(resolve=>{
  if(!file||!String(file.type||'').startsWith('image/')||!Number.isFinite(Number(file.size))||Number(file.size)<=0||Number(file.size)>15*1024*1024){resolve('');return}
  let url='';
  const finish=value=>{if(url){try{URL.revokeObjectURL(url)}catch(error){}url=''}resolve(value)};
  try{
   const img=new Image();url=URL.createObjectURL(file);
   img.onload=()=>{
    try{
     if(!img.naturalWidth||!img.naturalHeight||img.naturalWidth>16000||img.naturalHeight>16000||img.naturalWidth*img.naturalHeight>65000000){finish('');return}
     const baseScale=Math.min(1,Math.max(240,Number(maxWidth)||900)/Math.max(img.naturalWidth,img.naturalHeight));
     const render=(factor,q)=>{
      const canvas=document.createElement('canvas');
      canvas.width=Math.max(1,Math.round(img.naturalWidth*baseScale*factor));
      canvas.height=Math.max(1,Math.round(img.naturalHeight*baseScale*factor));
      const context=canvas.getContext('2d');
      if(!context)return '';
      context.fillStyle='#fff';context.fillRect(0,0,canvas.width,canvas.height);
      context.drawImage(img,0,0,canvas.width,canvas.height);
      return canvas.toDataURL('image/jpeg',q);
     };
     const maxEncodedChars=480000;
     let data=render(1,Math.min(.88,Math.max(.45,Number(quality)||.72)));
     if(!data){finish('');return}
     if(data.length>maxEncodedChars)data=render(1,.58);
     if(data.length>maxEncodedChars)data=render(.78,.54);
     if(data.length>maxEncodedChars)data=render(.62,.48);
     if(data.length>maxEncodedChars)data=render(.48,.44);
     finish(data&&data.length<=maxEncodedChars?data:'');
    }catch(error){console.warn('Alkhiyam image compression failed:',error);finish('')}
   };
   img.onerror=()=>finish('');
   img.src=url;
  }catch(error){finish('')}
 });
}
function storyArchive(){
 const ids=(S.storyArchive||[]).slice().reverse(),items=ids.map(id=>(S.myStories||[]).find(item=>String(item.id)===String(id))).filter(Boolean);
 return '<div class="feed-title"><b>أرشيف القصص</b><span>قصصك المحفوظة على هذا الجهاز</span></div><div class="c"><p class="mu">يمكنك إعادة فتح قصصك أو إبرازها في ملفك الشخصي.</p><button class="btn" data-id="0" data-story="قصتك">إضافة قصة جديدة</button></div>'+
 (items.length?'<div class="story-archive-grid">'+items.map((item,index)=>'<button type="button" data-story-archive-index="'+index+'"><span class="story-archive-thumb">'+((item.video||item.type==='video')?'<span class="story-video-mark">▶</span><span class="story-archive-video-placeholder">'+ic('video',28)+'</span>':'<img src="'+esc(safeSrc(item.img||''))+'" alt="">')+'</span><b>'+esc(item.text||'قصة من أرشيفك')+'</b><small>'+esc(item.time||'')+'</small></button>').join('')+'</div>':'<div class="c mu">أرشيف القصص فارغ حالياً.</div>');
}

function openStory(s){
 let currentId=Number(s.dataset.id)||0;
 function chooseMyStoryFile(onSaved){
  const picker=document.createElement('input');picker.type='file';picker.accept='image/*,video/*';
  picker.onchange=async()=>{
   const file=picker.files&&picker.files[0];if(!file)return;
   const commit=entry=>{
    entry.id=String(Date.now())+'-'+String(S.myStories.length);entry.createdAt=Date.now();
    S.myStories.push(entry);S.storyArchive=S.storyArchive||[];S.storyArchive.push(entry.id);
    if(!save()){S.myStories.pop();S.storyArchive.pop();toast('مساحة التخزين لا تكفي لحفظ القصة؛ اختر ملفاً أصغر');return}
    if(onSaved)onSaved(entry);
   };
   if(file.type.startsWith('image/')){
    if(file.size>15*1024*1024){toast('الصورة كبيرة جداً؛ اختر صورة أقل من 15 ميغابايت');return}
    const img=await compressPhoto(file,1080,.76);
    if(!img){toast('تعذر قراءة الصورة أو ضغطها؛ اختر صورة أصغر أو بصيغة مدعومة');return}
    const caption=await appPrompt('أضف عبارة تظهر على القصة (اختياري):','',{title:'نص القصة',maxLength:180});if(caption===null)return;commit({img,text:String(caption||'').trim().slice(0,180),time:'الآن'});return;
   }
   if(file.type.startsWith('video/')){
    if(file.size>400000){toast('الفيديو كبير على مساحة الحفظ المحلية؛ اختر مقطعاً أقصر من 400 كيلوبايت');return}
    const reader=new FileReader();
    reader.onload=()=>commit({video:String(reader.result),type:'video',time:'الآن'});
    reader.onerror=()=>toast('تعذر تجهيز الفيديو');
    reader.readAsDataURL(file);return;
   }
   toast('اختر صورة أو فيديو');
  };
  picker.click();
 }
 if(currentId===0&&!S.myStories.some(storyIsActive)&&s.dataset.archive!=='true'){chooseMyStoryFile(()=>openStory({dataset:{id:'0',story:S.me.n}}));return}
 const archiveMode=s.dataset.archive==='true';
 const ownStoryList=()=>archiveMode?S.myStories:S.myStories.filter(storyIsActive);
 const storyIds=()=>[0,...FR.map(f=>f.id)].filter(id=>id===0?(archiveMode?S.myStories.length>0:S.myStories.some(storyIsActive)):(STORY_MEDIA[id]||[]).length>0);
 let sequence=storyIds(),sequenceIndex=sequence.indexOf(currentId);
 if(sequenceIndex<0){sequenceIndex=0;currentId=sequence[0]??0}
 let owner=currentId===0?S.me.n:U(currentId).n;
 let list=currentId===0?ownStoryList():(STORY_MEDIA[currentId]||[]);
 if(!list.length)return;
 const d=document.createElement('div');d.className='story-screen';
 let initialIndex=window._storyStartId?list.findIndex(item=>String(item.id)===String(window._storyStartId)):0;
 let index=Math.max(0,initialIndex);window._storyStartId=null;
 let timer=null,closed=false,paused=false,startX=0,startY=0,ignoreClickUntil=0;
 let durationMs=5800,remainingMs=5800,progressStartedAt=0,activeVideo=null;
 const clamp=(value,min,max)=>Math.max(min,Math.min(max,value));
 function clearTimer(){if(timer){clearTimeout(timer);timer=null}}
 function currentItem(){return list[index]}
 function isVideoItem(item){
  const src=String(item&& (item.video||item.src||'')||'');
  return !!(item&&(item.video||item.type==='video'))||/\.(mp4|webm|ogg)(?:$|[?#])/i.test(src);
 }
 function storyDuration(item){
  return isVideoItem(item)?15000:5000;
 }
 function close(){
  if(closed)return;
  closed=true;clearTimer();
  if(activeVideo){try{activeVideo.pause();activeVideo.removeAttribute('src');activeVideo.load()}catch(e){}}
  document.removeEventListener('keydown',keys);
  document.removeEventListener('visibilitychange',visibilityChange);
  if(window._activeOverlayClose===close)window._activeOverlayClose=null;
  d.remove();
 }
 function setPerson(id,pos,last){
  currentId=id;sequenceIndex=pos;owner=id===0?S.me.n:U(id).n;
  list=id===0?ownStoryList():(STORY_MEDIA[id]||[]);
  if(!list.length){close();return}
  index=last?list.length-1:0;paused=false;render();
 }
 function changeFriend(direction){
  sequence=storyIds();
  const pos=sequence.indexOf(currentId),target=pos+direction;
  if(target<0||target>=sequence.length){close();return}
  setPerson(sequence[target],target,direction<0);
 }
 function next(){
  if(index<list.length-1){index++;paused=false;render()}
  else changeFriend(1);
 }
 function prev(){
  if(index>0){index--;paused=false;render()}
  else changeFriend(-1);
 }
 function updateProgress(){
  const current=d.querySelector('.story-seg.current i');
  if(!current)return;
  const elapsed=clamp(durationMs-remainingMs,0,durationMs);
  const percent=durationMs?elapsed/durationMs*100:0;
  current.style.setProperty('--story-start',percent+'%');
  current.style.animationDuration=Math.max(0,remainingMs)+'ms';
  current.style.animationPlayState=paused?'paused':'running';
 }
 function pauseStory(){
  if(closed||paused)return;
  remainingMs=Math.max(0,remainingMs-Math.max(0,Date.now()-progressStartedAt));
  clearTimer();paused=true;
  if(activeVideo){try{activeVideo.pause()}catch(e){}}
  d.classList.add('is-paused');updateProgress();
 }
 function resumeStory(){
  if(closed||!paused)return;
  paused=false;progressStartedAt=Date.now();d.classList.remove('is-paused');
  if(activeVideo){try{const result=activeVideo.play();if(result&&result.catch)result.catch(()=>{})}catch(e){}}
  updateProgress();clearTimer();timer=setTimeout(next,Math.max(180,remainingMs));
 }
 function togglePause(){paused?resumeStory():pauseStory()}
 function keys(e){
  if(e.key==='ArrowRight')prev();
  else if(e.key==='ArrowLeft')next();
  else if(e.key==='Escape')close();
  else if(e.key===' '&& !e.target.closest('input,textarea,button')){e.preventDefault();togglePause()}
 }
 function render(){
  clearTimer();
  if(activeVideo){try{activeVideo.pause()}catch(e){}}
  const item=currentItem();if(!item){close();return}
  const src=safeSrc(item.img||item.video||item.src||photo(currentId))||photo(currentId);
  const caption=String(item.text||'');
  const videoStory=isVideoItem(item);
  durationMs=storyDuration(item);remainingMs=durationMs;progressStartedAt=Date.now();activeVideo=null;
  const media=videoStory?
   '<video class="story-photo" src="'+esc(src)+'" autoplay muted playsinline preload="auto"></video>':
   '<img class="story-photo" src="'+esc(src)+'" alt="قصة '+esc(owner)+'">';
  const bars=list.map((x,i)=>'<button type="button" class="story-seg '+(i<index?'done':'')+' '+(i===index?'current':'')+'" data-story-index="'+i+'" aria-label="عرض القصة '+(i+1)+' من '+list.length+'"><i></i></button>').join('');
  const reactionKey=String(currentId)+':'+String(item.id||index);
  const reactionData=S.storyReactions[reactionKey]||{counts:{},mine:null};
  const storyReactionIcons={'أعجبني':reactionIcon('أعجبني',20),'أحببته':'❤️','أهتم':'🤗','أضحكني':'😂','أدهشني':'😮','أحزنني':'😢','أغضبني':'😡'};
  const storyReactionCount=Object.values(reactionData.counts||{}).reduce((a,b)=>a+(Number(b)||0),0);
  const ownerTime=currentId===0?String(item.time||'منذ قليل'):'قصة نموذجية للعرض';
  d.classList.toggle('is-paused',paused);
  d.innerHTML=media+
   '<div class="story-shade"></div>'+
   '<div class="story-bars" role="group" aria-label="تقدم القصص">'+bars+'</div>'+
   '<div class="story-head">'+av(currentId)+'<span class="story-author"><b>'+esc(owner)+'</b><small>'+esc(ownerTime)+'</small></span>'+
    (currentId===0?'<button type="button" class="story-add" aria-label="إضافة قصة جديدة">＋</button>':'')+
    (videoStory?'<button type="button" class="story-sound" aria-label="تشغيل الصوت" title="تشغيل الصوت">'+ic('volume-x',18)+'</button>':'')+
    '<button type="button" class="story-close" aria-label="إغلاق القصة">×</button>'+
   '</div>'+
   '<button type="button" class="story-hit prev" aria-label="القصة السابقة"></button><button type="button" class="story-hit next" aria-label="القصة التالية"></button>'+
   (caption?'<div class="story-caption">'+esc(caption)+'</div>':'')+
   '<div class="story-pause-indicator" aria-hidden="true"><span>Ⅱ</span></div>'+
   (currentId===0?'<button type="button" class="story-highlight-add" id="story-highlight-add">إضافة إلى القصص المميزة</button>':'')+
   (currentId!==0?
    '<div class="story-bottom-panel"><div class="story-quick-reactions" aria-label="تفاعلات القصة">'+
     REX.map(r=>'<button type="button" data-story-react="'+esc(r)+'" class="'+(reactionData.mine===r?'selected':'')+'" aria-label="'+esc(r)+'" title="'+esc(r)+'"><span>'+storyReactionIcons[r]+'</span></button>').join('')+
     '<small class="story-reaction-total">'+storyReactionCount+'</small></div>'+
     (S.privacy.allowMessages?
      '<form class="story-reply-form"><input type="text" name="reply" maxlength="1000" autocomplete="off" placeholder="رد على القصة..." aria-label="اكتب رداً على القصة"><button type="submit" aria-label="إرسال الرد">'+ic('send',19)+'</button></form>':
      '<div class="story-reply-disabled">الرد على القصص مغلق من إعدادات الخصوصية</div>')+
    '</div>':
    '<div class="story-own-actions"><span>هذه قصتك</span><span>يمكنك إبرازها في ملفك الشخصي</span>'+(item.id?'<button type="button" class="story-delete">حذف القصة</button>':'')+'</div>');
  d.querySelector('.story-close').onclick=close;
  d.querySelectorAll('[data-story-index]').forEach(button=>button.onclick=()=>{
   const nextIndex=Number(button.dataset.storyIndex);
   if(Number.isInteger(nextIndex)&&nextIndex>=0&&nextIndex<list.length){index=nextIndex;paused=false;render()}
  });
  d.querySelectorAll('[data-story-react]').forEach(button=>button.onclick=()=>{
   const r=button.dataset.storyReact;
   const oldReaction=S.storyReactions[reactionKey]?JSON.parse(JSON.stringify(S.storyReactions[reactionKey])):null;
   const data=S.storyReactions[reactionKey]||{counts:{},mine:null};data.counts=data.counts||{};
   if(data.mine){data.counts[data.mine]=(Number(data.counts[data.mine])||0)-1;if(data.counts[data.mine]<=0)delete data.counts[data.mine]}
   if(data.mine===r)data.mine=null;else{data.mine=r;data.counts[r]=(Number(data.counts[r])||0)+1}
   S.storyReactions[reactionKey]=data;
   if(!save()){
    if(oldReaction)S.storyReactions[reactionKey]=oldReaction;else delete S.storyReactions[reactionKey];
    toast('تعذر حفظ تفاعل القصة؛ لم يُعتمد التغيير.');return;
   }
   d.querySelectorAll('[data-story-react]').forEach(control=>control.classList.toggle('selected',control.dataset.storyReact===data.mine));
   const total=d.querySelector('.story-reaction-total');
   if(total)total.textContent=String(Object.values(data.counts).reduce((sum,value)=>sum+(Number(value)||0),0));
  });
  d.querySelector('.story-hit.prev').onclick=prev;
  d.querySelector('.story-hit.next').onclick=next;
  const add=d.querySelector('.story-add');
  if(add)add.onclick=()=>chooseMyStoryFile(()=>{
   list=ownStoryList();index=Math.max(0,list.length-1);paused=false;render();
  });
  const highlight=d.querySelector('#story-highlight-add');
  if(highlight)highlight.onclick=()=>{
   const activeItem=currentItem();if(!activeItem||!activeItem.id){toast('احفظ قصتك في الأرشيف أولاً');return}
   const oldHighlights=(S.me.storyHighlights||[]).slice();
   S.me.storyHighlights=S.me.storyHighlights||[];
   if(!S.me.storyHighlights.some(id=>String(id)===String(activeItem.id)))S.me.storyHighlights.push(activeItem.id);
   S.me.storyHighlights=S.me.storyHighlights.slice(-12);
   if(!save()){S.me.storyHighlights=oldHighlights;toast('تعذر حفظ القصة المميزة');return}
   highlight.textContent='✓ أضيفت إلى المميزة';toast('أضيفت القصة إلى ملفك الشخصي');
  };
  const deleteStory=d.querySelector('.story-delete');
  if(deleteStory)deleteStory.onclick=async()=>{
   if(!await appConfirm('هل تريد حذف هذه القصة من أرشيفك؟','حذف',true))return;
   const oldStories=S.myStories.slice(),oldArchive=(S.storyArchive||[]).slice(),oldHighlights=(S.me.storyHighlights||[]).slice();
   S.myStories=S.myStories.filter(story=>String(story.id)!==String(item.id));
   S.storyArchive=(S.storyArchive||[]).filter(id=>String(id)!==String(item.id));
   S.me.storyHighlights=(S.me.storyHighlights||[]).filter(id=>String(id)!==String(item.id));
   if(!save()){S.myStories=oldStories;S.storyArchive=oldArchive;S.me.storyHighlights=oldHighlights;toast('تعذر حذف القصة؛ لم يتغير الأرشيف');return}
   list=ownStoryList();
   if(!list.length){toast('تم حذف القصة');close();return}
   index=Math.min(index,list.length-1);paused=false;toast('تم حذف القصة');render();
  };
  const replyForm=d.querySelector('.story-reply-form');
  if(replyForm){
   const replyInput=replyForm.querySelector('input[name="reply"]');
   if(replyInput){replyInput.addEventListener('focus',pauseStory);replyInput.addEventListener('blur',()=>{if(!document.hidden)resumeStory()})}
   replyForm.onsubmit=event=>{
   event.preventDefault();
   const input=replyForm.querySelector('input[name="reply"]'),message=input&&input.value.trim();
   if(!message)return;
   if(!S.privacy.allowMessages){toast('الرسائل مغلقة من إعدادات الخصوصية');return}
   const chatId=Number(currentId);
   const previous=(S.chats[chatId]||[]).slice(),oldTouched=S.chatTouched[chatId];
   const text='رد على القصة: '+(caption||'قصة من '+owner)+'\n'+message.slice(0,1000);
   S.chats[chatId]=previous.concat([{id:'story-'+Date.now(),f:0,t:text,ts:Date.now()}]);
   S.chatTouched[chatId]=Date.now();
   if(!save()){
    S.chats[chatId]=previous;
    if(oldTouched===undefined)delete S.chatTouched[chatId];else S.chatTouched[chatId]=oldTouched;
    toast('تعذر حفظ الرد؛ لم يتغير شيء');return;
   }
   input.value='';toast('حُفظ ردك في محادثة '+owner+' على هذا الهاتف فقط');
   };
  }
  const sound=d.querySelector('.story-sound');
  const video=d.querySelector('video.story-photo');
  if(video){
   activeVideo=video;
   if(sound)sound.onclick=()=>{
    video.muted=!video.muted;
    sound.innerHTML=ic(video.muted?'volume-x':'volume-2',18);
    sound.setAttribute('aria-label',video.muted?'تشغيل الصوت':'كتم الصوت');
    if(!paused){const result=video.play();if(result&&result.catch)result.catch(()=>{})}
   };
   video.addEventListener('loadedmetadata',()=>{
    if(closed||activeVideo!==video||!Number.isFinite(video.duration)||video.duration<=0)return;
    durationMs=clamp(video.duration*1000,5800,60000);remainingMs=durationMs;progressStartedAt=Date.now();
    clearTimer();if(!paused)timer=setTimeout(next,remainingMs);updateProgress();
   },{once:true});
   video.addEventListener('ended',()=>{clearTimer();next()},{once:true});
   video.addEventListener('error',()=>{if(!closed)toast('تعذر تشغيل فيديو القصة')},{once:true});
  }
  if(!paused)timer=setTimeout(next,remainingMs);
  updateProgress();
 }
 function visibilityChange(){
  if(document.hidden)pauseStory();
  else if(paused)resumeStory();
 }
 d.addEventListener('touchstart',e=>{
  if(!e.changedTouches||!e.changedTouches[0])return;
  startX=e.changedTouches[0].clientX;startY=e.changedTouches[0].clientY;
 },{passive:true});
 d.addEventListener('touchend',e=>{
  if(!e.changedTouches||!e.changedTouches[0])return;
  const dx=e.changedTouches[0].clientX-startX,dy=e.changedTouches[0].clientY-startY;
  if(Math.abs(dx)>55&&Math.abs(dx)>Math.abs(dy)){ignoreClickUntil=Date.now()+450;changeFriend(dx<0?1:-1)}
  else if(dy>100){ignoreClickUntil=Date.now()+450;close()}
 },{passive:true});
 d.addEventListener('click',e=>{
  if(Date.now()<ignoreClickUntil||e.target.closest('button,input,textarea,form'))return;
  const x=e.clientX/Math.max(1,d.clientWidth);
  if(x>.72)next();
  else if(x<.28)prev();
  else togglePause();
 });
 window._activeOverlayClose=close;
 document.addEventListener('keydown',keys);
 document.addEventListener('visibilitychange',visibilityChange);
 document.body.append(d);render();
}

function draw(){
 syncAppLanguage();
 if(document.body&&document.body.classList){document.body.classList.toggle('profile-focus',S.tab==='profile');document.body.classList.toggle('full-screen-page',S.tab!=='home');}
 nav();
 const views={home,friends,chat,notifs,profile,search,menu,saved,groups,pages,events,marketplace,reels,preferences,settings,photos,memories,professional,feeds,live,storyArchive};
 const render=views[S.tab]||home;const outlet=$('#v');if(!outlet)return;
 try{outlet.innerHTML=render()}catch(error){console.error('Alkhiyam view render failed:',error);outlet.innerHTML='<div class="c" role="alert"><h3>تعذر عرض هذه الصفحة</h3><p class="mu">لم تُحذف بياناتك. ارجع إلى الرئيسية ثم حاول فتح القسم مرة أخرى.</p><button type="button" class="btn" data-t="home">العودة إلى الرئيسية</button></div>'}
 theme();
 applyTranslations(document);
 try{bind()}catch(error){console.error('Alkhiyam control binding failed:',error);toast('بعض أزرار الصفحة لم تعمل؛ أعد فتح القسم من القائمة')}
 if(document.body&&document.body.classList){if(S.tab==='reels'){document.body.classList.add('reels-active')}else{document.body.classList.remove('reels-active')}}if(S.tab==='reels'){installReelPlayback()}else if(window._reelObserver){window._reelObserver.disconnect();window._reelObserver=null}
 window._pop=null;if(S.tab==='chat'){const c=$('#cb');if(c)c.scrollTop=c.scrollHeight}
}
const find=e=>S.posts.find(p=>p.id==e.closest('[data-p]').dataset.p);
function react(p,r){
 if(window._closeReactionMenu)window._closeReactionMenu();
 const before=JSON.stringify(p),wasPop=window._pop;
 p.rx=p.rx||{};p.reactionUsers=p.reactionUsers||{};
 if(p.my){
  const previous=p.my;
  p.rx[previous]=Math.max(0,(Number(p.rx[previous])||0)-1);
  if(!p.rx[previous])delete p.rx[previous];
  if(Array.isArray(p.reactionUsers[previous])){
   p.reactionUsers[previous]=p.reactionUsers[previous].filter(user=>user&&String(user.id)!=='0');
   if(!p.reactionUsers[previous].length)delete p.reactionUsers[previous];
  }
 }
 if(p.my===r)p.my=null;
 else{
  p.my=r;p.rx[r]=(Number(p.rx[r])||0)+1;
  const owners=Array.isArray(p.reactionUsers[r])?p.reactionUsers[r]:[];
  const mine={id:0,name:String(S.me.n||'أنا')};
  const mineIndex=owners.findIndex(user=>String(user.id)==='0');
  if(mineIndex>=0)owners[mineIndex]=mine;else owners.push(mine);
  p.reactionUsers[r]=owners;window._pop=p.id;
 }
 if(!save()){
  const restored=JSON.parse(before);Object.keys(p).forEach(key=>delete p[key]);Object.assign(p,restored);window._pop=wasPop;toast('تعذر حفظ التفاعل؛ لم يتغير المنشور.');draw();return;
 }
 draw();
}
function openReactionDetails(p){
 const total=tot(p);
 if(!total){toast('لا توجد تفاعلات على هذا المنشور بعد');return}
 let selected=window._requestedReactionKind||'all';
 window._requestedReactionKind='all';
 const countFor=kind=>kind==='all'?total:Math.max(0,Math.floor(Number(p.rx&&p.rx[kind])||0));
 const usersFor=kind=>(Array.isArray(p.reactionUsers&&p.reactionUsers[kind])?p.reactionUsers[kind]:[])
  .filter(user=>user&&String(user.name||'').trim())
  .map(user=>({id:String(user.id??user.name),name:String(user.name).trim()}));
 const allUsers=()=>{
  const seen=new Set();
  return REX.flatMap(kind=>usersFor(kind)).filter(user=>{
   if(seen.has(user.id))return false;seen.add(user.id);return true;
  });
 };
 const overlay=document.createElement('div');
 overlay.className='reaction-details-overlay';
 const close=()=>{
  if(window._activeOverlayClose===close)window._activeOverlayClose=null;
  document.removeEventListener('keydown',onKey);
  overlay.remove();
 };
 const onKey=event=>{if(event.key==='Escape')close()};
 const render=()=>{
  const tabs=[['all','الكل',reactionIcon('أعجبني',16),total],...REX.map(kind=>[kind,kind,reactionIcon(kind,16),countFor(kind)]).filter(item=>item[3]>0)];
  if(selected!=='all'&&!tabs.some(item=>item[0]===selected))selected='all';
  const count=countFor(selected),members=selected==='all'?allUsers():usersFor(selected);
  const missing=Math.max(0,count-members.length);
  const tabMarkup=tabs.map(([key,label,icon,value])=>'<button type="button" class="reaction-details-tab '+(selected===key?'active':'')+'" data-reaction-tab="'+esc(key)+'" aria-pressed="'+(selected===key?'true':'false')+'"><span>'+icon+'</span><span>'+esc(label)+'</span><b>'+value+'</b></button>').join('');
  const memberMarkup=members.map(user=>{
   const initial=esc((user.name.trim()[0]||'ع').toUpperCase());
   return '<div class="reaction-person"><span class="reaction-person-avatar">'+initial+'</span><span class="reaction-person-name">'+esc(user.name)+'</span></div>';
  }).join('');
  let note='';
  if(missing>0)note='<p class="reaction-details-note">هناك '+missing+' تفاعل محفوظ كعدد فقط، ولا يتوفر اسم صاحبه في البيانات الحالية.</p>';
  else if(!members.length)note='<p class="reaction-details-note">لا تتوفر أسماء المتفاعلين لهذا النوع في البيانات الحالية.</p>';
  overlay.innerHTML='<section class="reaction-details-sheet" role="dialog" aria-modal="true" aria-label="تفاصيل التفاعلات"><header class="reaction-details-header"><div><b>التفاعلات على المنشور</b><small>'+total+' تفاعل</small></div><button type="button" class="reaction-details-close" aria-label="إغلاق">×</button></header><div class="reaction-details-tabs">'+tabMarkup+'</div><div class="reaction-details-members"><div class="reaction-details-section-title">'+(selected==='all'?'الأشخاص الذين تفاعلوا':'الأشخاص الذين اختاروا '+esc(selected))+' <b>'+count+'</b></div><div class="reaction-members-list">'+memberMarkup+'</div>'+note+'</div></section>';
  overlay.querySelector('.reaction-details-close').onclick=close;
  overlay.querySelectorAll('[data-reaction-tab]').forEach(tab=>tab.onclick=()=>{selected=tab.dataset.reactionTab;render()});
 };
 overlay.onclick=event=>{if(event.target===overlay)close()};
 window._activeOverlayClose=close;
 document.addEventListener('keydown',onKey);
 document.body.append(overlay);
 render();
}
function stopLivePreview(){
 if(window._liveStream){window._liveStream.getTracks().forEach(t=>t.stop());window._liveStream=null}
 const v=$('#live-preview');if(v){v.srcObject=null;v.hidden=true}
 const start=$('#live-start'),stop=$('#live-stop');if(start)start.disabled=false;if(stop)stop.disabled=true;
}
function openPhotoViewer(src){
 src=safeImageSrc(src);if(!src)return;
 const d=document.createElement('div');d.className='photo-viewer';
 d.innerHTML='<button class="photo-viewer-close" aria-label="إغلاق">×</button><img alt="عرض الصورة" src="'+esc(src)+'">';
 const onKey=event=>{if(event.key==='Escape')close()};
 const close=()=>{if(window._activeOverlayClose===close)window._activeOverlayClose=null;document.removeEventListener('keydown',onKey);d.remove()};
 d.querySelector('.photo-viewer-close').onclick=close;
 d.onclick=e=>{if(e.target===d)close()};
 window._activeOverlayClose=close;document.addEventListener('keydown',onKey);document.body.append(d);
}
function openPostEditor(p){
 if(!p||p.u!==0)return;
 const layer=$('#edit-post-layer'),field=$('#edit-post-text'),audience=$('#edit-post-audience');
 if(!layer||!field||!audience)return;
 window._editingPostId=p.id;
 field.value=p.t||'';
 audience.value=p.audience||'عام';
 layer.classList.add('open');layer.setAttribute('aria-hidden','false');
 window._activeOverlayClose=closePostEditor;
 setTimeout(()=>field.focus(),30);
}
function closePostEditor(){
 const layer=$('#edit-post-layer');
 if(layer){layer.classList.remove('open');layer.setAttribute('aria-hidden','true')}
 window._editingPostId=null;
 if(window._activeOverlayClose===closePostEditor)window._activeOverlayClose=null;
}
function setComposer(open){const layer=$('#compose-layer');if(!layer)return;layer.classList.toggle('open',!!open);layer.setAttribute('aria-hidden',open?'false':'true');if(open){window._activeOverlayClose=()=>setComposer(false);const field=$('#nt');if(field)field.focus()}else if(window._activeOverlayClose)window._activeOverlayClose=null}
async function recordVoiceComment(button,p){
 if((p.c||[]).length>=500){toast('وصل المنشور إلى الحد الأقصى للتعليقات (500).');return}
 if(window._voiceSession&&window._voiceSession.postId===p.id){try{window._voiceSession.recorder.stop()}catch(e){}return}
 if(window._voiceSession){try{window._voiceSession.recorder.stop()}catch(e){}}
 if(!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia||!window.MediaRecorder){toast('تسجيل الصوت غير متاح في هذا الجهاز أو إصدار التطبيق');return}
 let stream;
 try{
  stream=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:true,noiseSuppression:true,autoGainControl:true}});
  const mime=['audio/webm;codecs=opus','audio/webm'].find(x=>MediaRecorder.isTypeSupported&&MediaRecorder.isTypeSupported(x));
  const recorder=mime?new MediaRecorder(stream,{mimeType:mime}):new MediaRecorder(stream);
  const chunks=[];
  recorder.ondataavailable=e=>{if(e.data&&e.data.size)chunks.push(e.data)};
  const session={postId:p.id,recorder,button,stream,timer:null,uiTimer:null,startedAt:Date.now()};
  window._voiceSession=session;
  button.classList.add('recording');
  button.innerHTML=ic('mic',18)+'<i class="voice-live-dot"></i><span class="voice-timer">00:00</span>';session.uiTimer=setInterval(()=>{const elapsed=Math.floor((Date.now()-session.startedAt)/1000);const clock=String(Math.floor(elapsed/60)).padStart(2,'0')+':'+String(elapsed%60).padStart(2,'0');const label=button.querySelector('.voice-timer');if(label)label.textContent=clock},1000);
  toast('يتم التسجيل الآن… اضغط إيقاف عند الانتهاء');
  recorder.onerror=()=>{if(session.uiTimer)clearInterval(session.uiTimer);stream.getTracks().forEach(t=>t.stop());button.classList.remove('recording');button.innerHTML=ic('mic',17)+'<span>صوت</span>';window._voiceSession=null;toast('تعذر تسجيل الصوت')};
  recorder.onstop=()=>{
   if(session.timer)clearTimeout(session.timer);if(session.uiTimer)clearInterval(session.uiTimer);
   stream.getTracks().forEach(t=>t.stop());
   button.classList.remove('recording');
   button.innerHTML=ic('mic',17)+'<span>صوت</span>';
   window._voiceSession=null;
   const blob=new Blob(chunks,{type:recorder.mimeType||'audio/webm'});
   if(!blob.size){toast('لم يتم التقاط صوت');return}
   if(blob.size>500000){toast('التسجيل كبير على مساحة الحفظ المحلية؛ حاول أن يكون أقصر من 15 ثانية');return}
   const reader=new FileReader();
   reader.onload=()=>{
    p.c.push({u:0,t:'',audio:String(reader.result),audioType:blob.type,voice:true,ts:'الآن',createdAt:Date.now()});
    if(!save()){p.c.pop();toast('تعذر حفظ التعليق الصوتي؛ مساحة التخزين غير كافية');return}
    toast('تمت إضافة التعليق الصوتي');draw();
   };
   reader.onerror=()=>toast('تعذر تجهيز التسجيل');
   reader.readAsDataURL(blob);
  };
  recorder.start(250);
  session.timer=setTimeout(()=>{if(window._voiceSession===session&&recorder.state==='recording'){toast('انتهت مدة التسجيل القصوى');recorder.stop()}},25000);
 }catch(error){
  if(stream)stream.getTracks().forEach(t=>t.stop());
  button.classList.remove('recording');button.innerHTML=ic('mic',17)+'<span>صوت</span>';
  window._voiceSession=null;
  const msg=error&&error.name==='NotAllowedError'?'اسمح للخيام باستخدام الميكروفون من إعدادات الهاتف.':'تعذر فتح الميكروفون؛ تحقق من إذن الصوت.';
  toast(msg);
 }
}
function handleAppBack(){
 if(S.tab==='live')stopLivePreview();
 if(window._activeOverlayClose){const close=window._activeOverlayClose;window._activeOverlayClose=null;try{close()}catch(e){}return}
 const composer=$('#compose-layer');if(composer&&composer.classList.contains('open')){setComposer(false);return}
 if(S.tab==='chat'&&S.chatOpen){S.chatOpen=false;draw();return}
 if(window._pageStack&&window._pageStack.length>1){
  window._pageStack.pop();S.tab=window._pageStack[window._pageStack.length-1]||'home';draw();window.scrollTo({top:0,behavior:'smooth'});return
 }
 if(S.tab!=='home'){
  S.tab='home';window._pageStack=['home'];draw();window.scrollTo({top:0,behavior:'smooth'});return
 }
 const now=Date.now();
 if(window._lastHomeBack&&now-window._lastHomeBack<1800){
  window._lastHomeBack=0;
  if(window._alkhiyamApp&&typeof window._alkhiyamApp.exitApp==='function'){
   Promise.resolve(window._alkhiyamApp.exitApp()).catch(()=>toast('تعذر إغلاق التطبيق؛ استخدم زر الرئيسية في الهاتف'))
  }else toast('يمكنك مغادرة التطبيق بزر الرئيسية في الهاتف')
 }else{
  window._lastHomeBack=now;
  toast('اضغط مرة أخرى للخروج، أو اختر قسماً للمتابعة')
 }
}
function hideNativeSplashNow(){
 try{
  const cap=window.Capacitor;
  if(cap&&typeof cap.registerPlugin==='function'){
   const splash=cap.registerPlugin('SplashScreen');
   if(splash&&typeof splash.hide==='function')Promise.resolve(splash.hide()).catch(()=>{});
  }
 }catch(e){}
}
function installAppBackHandler(){
 if(window._backHandlerInstalled)return;
 window._backHandlerInstalled=true;
 const cap=window.Capacitor;
 if(cap&&typeof cap.registerPlugin==='function'){
  try{
   const app=typeof cap.registerPlugin==='function'?cap.registerPlugin('App'):(cap.Plugins&&cap.Plugins.App);
   if(app&&typeof app.addListener==='function'){
    window._alkhiyamApp=app;
    const listener=app.addListener('backButton',handleAppBack);
    if(listener&&typeof listener.catch==='function')listener.catch(()=>document.addEventListener('backbutton',handleAppBack));
   }else document.addEventListener('backbutton',handleAppBack);
  }catch(error){document.addEventListener('backbutton',handleAppBack)}
 }else document.addEventListener('backbutton',handleAppBack);
 if(window.history&&window.addEventListener){
  try{window.history.replaceState({alkhiyam:true},'','#alkhiyam');window.addEventListener('popstate',()=>{handleAppBack();window.history.pushState({alkhiyam:true},'','#alkhiyam')})}catch(error){}
 }
}
function bind(){
 const v=$('#v');
 v.querySelectorAll('.av img').forEach(image=>{image.onerror=()=>{const avatar=image.closest('.av');if(!avatar||!image.isConnected)return;image.remove();avatar.textContent=avatar.dataset.initial||''}});
 v.querySelectorAll('[data-post-expand]').forEach(button=>button.onclick=()=>{
   const wrap=button.closest('.post-text-wrap');if(!wrap)return;
   const expanded=wrap.classList.toggle('is-expanded');
   wrap.classList.toggle('is-collapsed',!expanded);
   button.textContent=expanded?'عرض أقل':'... المزيد';
   button.setAttribute('aria-expanded',String(expanded));
  });
  v.querySelectorAll('[data-post-more]').forEach(button=>button.onclick=()=>{
  const key=String(button.dataset.postMore||'posts');
  window._postLimits=window._postLimits||{};
  const current=Math.max(POST_PAGE_SIZE,Number(window._postLimits[key])||POST_PAGE_SIZE);
  window._postLimits[key]=Math.min(5000,current+POST_PAGE_SIZE);
  const top=window.scrollY||0;
  draw();
  window.scrollTo({top,behavior:'auto'});
 });
 const brand=$('#brandbar');
 if(brand){
  brand.querySelectorAll('[data-t]').forEach(b=>b.onclick=e=>{e.preventDefault();go(b.dataset.t,{root:ROOT_TABS.has(b.dataset.t)})});
  const topNotifications=brand.querySelector('[data-top-notifs]');
  if(topNotifications)topNotifications.onclick=e=>{e.preventDefault();go('notifs',{root:true})};
 }
 const openComposer=$('#composer-open');if(openComposer)openComposer.onclick=()=>setComposer(true);
 const composerPhotoOpen=$('#composer-photo-open');if(composerPhotoOpen)composerPhotoOpen.onclick=()=>{setComposer(true);const mediaInput=$('#nfile');if(mediaInput)mediaInput.click()};
 ['compose-close','compose-cancel','compose-backdrop'].forEach(id=>{const b=$('#'+id);if(b)b.onclick=()=>setComposer(false)});
 const layer=$('#compose-layer');if(layer)layer.onclick=e=>{if(e.target===layer)setComposer(false)};
 const editLayer=$('#edit-post-layer');
 ['edit-post-close','edit-post-cancel','edit-post-backdrop'].forEach(id=>{const b=$('#'+id);if(b)b.onclick=closePostEditor});
 if(editLayer)editLayer.onclick=e=>{if(e.target===editLayer)closePostEditor()};
 const saveEdit=$('#edit-post-save');if(saveEdit)saveEdit.onclick=()=>{
  const p=S.posts.find(x=>String(x.id)===String(window._editingPostId));
  const field=$('#edit-post-text'),audience=$('#edit-post-audience');
  if(!p||!field||!audience){closePostEditor();return}
  const next=field.value.trim(),nextAudience=audience.value;
  const hasMedia=(Array.isArray(p.media)&&p.media.length)||(Array.isArray(p.imgs)&&p.imgs.length)||p.img;
  if(!next&&!hasMedia){toast('اكتب نصاً أو اترك صورة مرفقة قبل الحفظ');return}
  const oldText=p.t,oldAudience=p.audience,oldUpdated=p.updatedAt;
  p.t=next;p.audience=nextAudience;p.updatedAt=Date.now();
  if(!save()){p.t=oldText;p.audience=oldAudience;p.updatedAt=oldUpdated;toast('تعذر حفظ التعديل؛ مساحة التخزين قد تكون ممتلئة');return}
  closePostEditor();toast('تم حفظ تعديلات المنشور');draw();
 };

 const th=$('#th');if(th)th.onclick=()=>{S.dark=document.documentElement.dataset.theme!=='dark';theme();save()};
 const languagePicker=$('#app-language');if(languagePicker)languagePicker.onchange=()=>{const next=LANGUAGE_OPTIONS.includes(languagePicker.value)?languagePicker.value:'auto';S.language=next;save({rollback:false});syncAppLanguage();draw();toast(APP_LANG==='fr'?'Langue mise à jour':APP_LANG==='en'?'Language updated':'تم تحديث لغة التطبيق')};
 const q=$('#q');if(q)q.oninput=()=>{window._q=q.value;const pos=q.selectionStart||q.value.length;if(window._searchRenderTimer)clearTimeout(window._searchRenderTimer);window._searchRenderTimer=setTimeout(()=>{draw();const next=$('#q');if(next){next.focus();next.setSelectionRange(pos,pos)}},110)};
 v.querySelectorAll('[data-t]').forEach(b=>b.onclick=e=>{e.preventDefault();go(b.dataset.t)});
 v.querySelectorAll('[data-notif-read]').forEach(b=>b.onclick=()=>markNotificationRead(b.dataset.notifRead));
 v.querySelectorAll('[data-notif-read-all]').forEach(b=>b.onclick=markAllNotificationsRead);
 v.querySelectorAll('[data-notif-delete]').forEach(b=>b.onclick=()=>deleteNotification(b.dataset.notifDelete));
 v.querySelectorAll('[data-notif-clear]').forEach(b=>b.onclick=clearNotifications);
 v.querySelectorAll('[data-notif-menu]').forEach(b=>b.onclick=e=>{
  e.preventDefault();e.stopPropagation();
  const row=b.closest('.notification-page-row');if(!row)return;
  const wasOpen=row.classList.contains('menu-open');
  v.querySelectorAll('.notification-page-row.menu-open').forEach(other=>{other.classList.remove('menu-open');const trigger=other.querySelector('[data-notif-menu]');if(trigger)trigger.setAttribute('aria-expanded','false')});
  if(!wasOpen){row.classList.add('menu-open');b.setAttribute('aria-expanded','true')}
 });
 v.querySelectorAll('[data-notif-toggle-read]').forEach(b=>b.onclick=()=>toggleNotificationRead(b.dataset.notifToggleRead));
 v.querySelectorAll('[data-notif-back]').forEach(b=>b.onclick=()=>go('home',{root:true}));
 v.querySelectorAll('[data-feed]').forEach(b=>b.onclick=()=>{S.feedMode=b.dataset.feed;S.tab='home';window._pageStack=['home'];draw()});
 v.querySelectorAll('[data-feed-mode]').forEach(b=>b.onclick=()=>{S.feedMode=b.dataset.feedMode;S.activeGroup=null;S.activePage=null;draw()});
 v.querySelectorAll('[data-group-open]').forEach(b=>b.onclick=()=>{const id=Number(b.dataset.groupOpen);if(!S.joinedGroups.includes(id))S.joinedGroups.push(id);S.feedMode='groups';S.activeGroup=id;S.activePage=null;S.tab='feeds';save({rollback:false});if(window._pageStack[window._pageStack.length-1]!=='feeds')window._pageStack.push('feeds');draw()});
 v.querySelectorAll('[data-page-open]').forEach(b=>b.onclick=()=>{const id=Number(b.dataset.pageOpen);if(!S.followedPages.includes(id))S.followedPages.push(id);S.feedMode='pages';S.activePage=id;S.activeGroup=null;S.tab='feeds';save({rollback:false});if(window._pageStack[window._pageStack.length-1]!=='feeds')window._pageStack.push('feeds');draw()});
 v.querySelectorAll('[data-compose-to-group]').forEach(b=>b.onclick=()=>{S.feedMode='groups';S.activeGroup=Number(b.dataset.composeToGroup);S.activePage=null;S.tab='home';window._pageStack=['home'];draw();setComposer(true)});
 v.querySelectorAll('[data-compose-to-page]').forEach(b=>b.onclick=()=>{S.feedMode='pages';S.activePage=Number(b.dataset.composeToPage);S.activeGroup=null;S.tab='home';window._pageStack=['home'];draw();setComposer(true)});
 v.querySelectorAll('[data-clear-active-feed]').forEach(b=>b.onclick=()=>{S.activeGroup=null;S.activePage=null;S.feedMode='latest';draw()});
 v.querySelectorAll('[data-market-cat]').forEach(b=>b.onclick=()=>{S.marketCategory=b.dataset.marketCat;draw()});
 const savedMarketFilter=$('#market-saved-filter');if(savedMarketFilter)savedMarketFilter.onclick=()=>{window._marketSavedOnly=!window._marketSavedOnly;draw()};
 v.querySelectorAll('[data-profile-section]').forEach(b=>b.onclick=()=>{S.profileSection=b.dataset.profileSection;draw()});
 v.querySelectorAll('[data-photo-view]').forEach(b=>b.onclick=()=>openPhotoViewer(b.dataset.photoView));
 v.querySelectorAll('[data-gallery-photo-index]').forEach(button=>button.onclick=()=>{const item=(window._galleryPhotos||[])[Number(button.dataset.galleryPhotoIndex)];if(item)openPhotoViewer(item.src)});
 v.querySelectorAll('[data-profile-open]').forEach(b=>b.onclick=e=>{e.preventDefault();e.stopPropagation();openUserProfile(b.dataset.profileOpen)});
 v.querySelectorAll('[data-profile-message]').forEach(b=>b.onclick=()=>{if(!S.privacy.allowMessages){toast('الرسائل مغلقة من إعدادات الخصوصية');return}S.chat=Number(b.dataset.profileMessage)||1;go('chat')});
 v.querySelectorAll('.post-grid img').forEach(img=>{img.style.cursor='zoom-in';let lastTap=0,pendingTap=null;img.onclick=()=>{const now=Date.now();if(lastTap&&now-lastTap<310){if(pendingTap)clearTimeout(pendingTap);pendingTap=null;lastTap=0;const article=img.closest('article[data-p]'),p=article?find(article):null;if(p){react(p,'أعجبني');toast('أعجبك هذا المنشور')}return}lastTap=now;pendingTap=setTimeout(()=>{openPhotoViewer(img.src);pendingTap=null;lastTap=0},310)}});
 v.querySelectorAll('[data-close]').forEach(b=>b.onclick=()=>{
  const id=Number(b.dataset.close),old=(S.closeFriends||[]).slice();
  S.closeFriends=old.includes(id)?old.filter(x=>x!==id):[...old,id];
  if(!save()){S.closeFriends=old;toast('تعذر حفظ قائمة المقربين');return}
  draw();
 });
 v.querySelectorAll('[data-poll-vote]').forEach(b=>b.onclick=()=>{
  const p=find(b),i=Number(b.dataset.pollVote);if(!p||!p.poll||!p.poll.options[i])return;
  const prev=Number.isInteger(p.poll.my)?p.poll.my:null,oldPoll=JSON.stringify(p.poll);
  if(prev!==null&&p.poll.options[prev])p.poll.options[prev].v=Math.max(0,(Number(p.poll.options[prev].v)||0)-1);
  if(prev===i)p.poll.my=null;else{p.poll.options[i].v=(Number(p.poll.options[i].v)||0)+1;p.poll.my=i}
  if(!save()){p.poll=JSON.parse(oldPoll);toast('تعذر حفظ صوتك');return}
  draw();
 });
 v.querySelectorAll('[data-a]').forEach(b=>b.onclick=async()=>{
  const p=find(b),a=b.dataset.a;
  if(a==='comments'){openPostComments(p.id);return}
   
  if(a==='edit'){openPostEditor(p);return}
  if(a==='reaction-details'){window._requestedReactionKind=b.dataset.r||'all';openReactionDetails(p);return}
  if(a==='more'){const box=b.closest('.post-more');const wasOpen=box&&box.classList.contains('open');v.querySelectorAll('.post-more.open').forEach(x=>x.classList.remove('open'));if(box&&!wasOpen)box.classList.add('open');return}
  if(a==='hide'||a==='notinterested'){if(!S.hiddenPosts.includes(p.id))S.hiddenPosts.push(p.id);if(save())toast(a==='hide'?'تم إخفاء المنشور':'سنقلل عرض منشورات مشابهة');draw()}
  else if(a==='report'){const reason=await appPrompt('ما سبب الإبلاغ عن هذا المنشور؟','محتوى غير مناسب أو مضلل',{multiline:true,maxLength:300,title:'الإبلاغ عن منشور'});if(reason&&reason.trim()){S.reportedPosts.push({postId:p.id,reason:reason.trim().slice(0,300),createdAt:Date.now()});if(save())toast('تم تسجيل البلاغ على هذا الجهاز');else{S.reportedPosts.pop();toast('تعذر حفظ البلاغ')}draw()}}
  else if(a==='like')react(p,'أعجبني');
  else if(a==='rx')react(p,b.dataset.r);
  else if(a==='sv'){const wasSaved=S.saved.some(id=>String(id)===String(p.id)),previous=S.saved.slice();S.saved=wasSaved?S.saved.filter(id=>String(id)!==String(p.id)):S.saved.concat([p.id]);if(!persistOrRollback(()=>{S.saved=previous},'تعذر تحديث المحفوظات.'))return;draw();toast(wasSaved?'أُزيل المنشور من المحفوظات':'حُفظ المنشور')}
  else if(a==='sh'){const oldShares=Math.max(0,Number(p.sh)||0),oldNid=S.nid,shared={id:S.nid++,u:0,t:'شاركت منشور '+U(p.u).n+': '+p.t,i:0,img:p.img||'',imgs:p.imgs||[],media:p.media||[],rx:{},my:null,c:[],sh:0,ts:'الآن',createdAt:Date.now(),audience:S.privacy.defaultAudience,location:p.location||'',taggedUsers:p.taggedUsers||[]};p.sh=oldShares+1;S.posts.unshift(shared);if(!save()){S.posts.shift();p.sh=oldShares;S.nid=oldNid;toast('تعذر حفظ المشاركة؛ مساحة التخزين قد تكون غير كافية');return}S.feedMode='latest';toast('تمت مشاركة نسخة على صفحتك في هذا الهاتف');draw()}
  else if(a==='cm'){inlineReplyTarget=null;openPostComments(p.id);}
  else if(a==='send'){const i=b.closest('article').querySelector('[data-ci]');if(i&&i.value.trim()){const text=i.value.trim().slice(0,2000);const target=inlineReplyTarget&&String(inlineReplyTarget.postId)===String(p.id)?findCommentById(p.c,inlineReplyTarget.commentId):null;if(inlineReplyTarget&&String(inlineReplyTarget.postId)===String(p.id)&&!target){inlineReplyTarget=null;toast('تعذر العثور على التعليق الأصلي للرد.');draw();return}if(target){const oldReplies=Array.isArray(target.replies)?target.replies.slice():[];if(oldReplies.length>=100){toast('وصل هذا التعليق إلى الحد الأقصى للردود (100).');return}target.replies=oldReplies.slice();const item={id:String(Date.now())+'-'+String(Math.random()).slice(2,7),u:0,t:text.slice(0,500),replyToId:target.id,replyToName:String(U(target.u).n||''),likes:0,replies:[],createdAt:Date.now()};target.replies.push(item);const oldComposerOpen=!!p.commentComposerOpen;p.commentComposerOpen=false;if(!persistOrRollback(()=>{target.replies=oldReplies;p.commentComposerOpen=oldComposerOpen},'تعذر حفظ الرد؛ لم يُضف إلى التعليق.'))return;inlineReplyTarget=null;p.showAllComments=true;draw()}else{if((p.c||[]).length>=500){toast('وصل المنشور إلى الحد الأقصى للتعليقات (500).');return}const item={id:String(Date.now())+'-'+String(Math.random()).slice(2,7),u:0,t:text,likes:0,replies:[],createdAt:Date.now()};p.c.push(item);const oldComposerOpen=!!p.commentComposerOpen;p.commentComposerOpen=false;if(!persistOrRollback(()=>{p.c=p.c.filter(x=>x!==item);p.commentComposerOpen=oldComposerOpen},'تعذر حفظ التعليق؛ مساحة التخزين قد تكون ممتلئة.'))return;inlineReplyTarget=null;p.showAllComments=true;draw()}}}
  else if(a==='comment-like'){const comment=findCommentById(p.c,b.dataset.commentId);if(comment){const oldLiked=!!comment.likedByMe,oldLikes=Number(comment.likes)||0;comment.likedByMe=!oldLiked;comment.likes=Math.max(0,oldLikes+(comment.likedByMe?1:-1));if(!persistOrRollback(()=>{comment.likedByMe=oldLiked;comment.likes=oldLikes},'تعذر حفظ التفاعل؛ لم يتغير التعليق.'))return;draw()}}
  else if(a==='comment-reply'){const comment=findCommentById(p.c,b.dataset.commentId);if(comment)openPostComments(p.id,comment.id);}
  else if(a==='reply-cancel'){inlineReplyTarget=null;draw();const card=[...v.querySelectorAll('article[data-p]')].find(node=>String(node.dataset.p)===String(p.id));const field=card&&card.querySelector('[data-ci]');if(field)field.focus()}
  else if(a==='comment-edit'){const comment=findCommentById(p.c,b.dataset.commentId);if(comment&&Number(comment.u)===0){const next=await appPrompt('تعديل تعليقك:',comment.t||'',{multiline:true,maxLength:500,title:'تعديل التعليق'});if(next!==null&&next.trim()){const oldText=comment.t,oldEdited=comment.editedAt;comment.t=next.trim().slice(0,500);comment.editedAt=Date.now();if(!persistOrRollback(()=>{comment.t=oldText;comment.editedAt=oldEdited},'تعذر حفظ تعديل التعليق؛ أُعيد النص السابق.'))return;draw()}}}
  else if(a==='comment-delete'){const comment=findCommentById(p.c,b.dataset.commentId);if(comment&&Number(comment.u)===0&&await appConfirm('هل تريد حذف هذا التعليق نهائياً؟','حذف',true)){const oldComments=JSON.stringify(p.c),remove=(items)=>{const index=items.findIndex(x=>String(x.id)===String(comment.id));if(index>=0){items.splice(index,1);return true}return items.some(x=>remove(x.replies||[]))};remove(p.c);if(!persistOrRollback(()=>{p.c=JSON.parse(oldComments)},'تعذر حفظ حذف التعليق؛ أُعيدت التعليقات.'))return;draw()}}
  else if(a==='comment-pin'){const comment=findCommentById(p.c,b.dataset.commentId);if(comment&&Number(p.u)===0){const oldPins=p.c.map(x=>!!x.pinned);p.c.forEach(x=>x.pinned=false);comment.pinned=!oldPins[p.c.indexOf(comment)];if(!persistOrRollback(()=>p.c.forEach((x,index)=>{x.pinned=oldPins[index]}),'تعذر حفظ تثبيت التعليق.'))return;draw()}}
  else if(a==='comment-report'){const comment=findCommentById(p.c,b.dataset.commentId);if(comment){const reason=await appPrompt('سبب الإبلاغ عن التعليق:','تعليق مسيء أو غير مناسب',{multiline:true,maxLength:300,title:'الإبلاغ عن تعليق'});if(reason){S.reportedComments=S.reportedComments||[];const item={postId:p.id,commentId:comment.id,reason:reason.trim().slice(0,300),createdAt:Date.now()};S.reportedComments.push(item);if(persistOrRollback(()=>{S.reportedComments=S.reportedComments.filter(x=>x!==item)},'تعذر حفظ البلاغ.'))toast('تم تسجيل البلاغ محلياً')}}}
  else if(a==='copylink'){const link=String(window.location.href||'').split('#')[0]+'#post-'+encodeURIComponent(p.id);if(navigator.clipboard&&navigator.clipboard.writeText){try{await navigator.clipboard.writeText(link);toast('تم نسخ رابط المنشور داخل هذا التطبيق')}catch(error){await appShowCopy(link)}}else await appShowCopy(link)}
   else if(a==='copy'){const text=p.t||'';if(navigator.clipboard&&navigator.clipboard.writeText){try{await navigator.clipboard.writeText(text);toast('تم نسخ نص المنشور')}catch(error){await appShowCopy(text)}}else await appShowCopy(text)}
   else if(a==='del'&&await appConfirm('هل تريد حذف هذا المنشور؟ لا يمكن التراجع بعد الحذف.','حذف',true)){S.posts=S.posts.filter(x=>x!==p);save();draw()}
 });
 // Keep the touch-and-hold reaction palette fixed inside the phone viewport.
 const openReactionMenu=button=>{
  if(window._closeReactionMenu)window._closeReactionMenu();
  const menu=button.closest('.rw')?.querySelector('.rx');if(!menu)return;
  menu.classList.add('open');
  menu.style.position='fixed';menu.style.width=Math.min(window.innerWidth*.94,420)+'px';
  menu.style.maxWidth='94vw';menu.style.left='12px';menu.style.right='auto';menu.style.top='12px';menu.style.bottom='auto';menu.style.transform='none';
  const rect=button.getBoundingClientRect(),box=menu.getBoundingClientRect();
  const width=Math.min(window.innerWidth*.94,420),height=box.height||64;
  const left=Math.max(12,Math.min(window.innerWidth-width-12,rect.left+rect.width/2-width/2));
  const top=rect.top>=height+16?rect.top-height-8:Math.min(Math.max(10,window.innerHeight-height-10),rect.bottom+8);
  menu.style.left=left+'px';menu.style.top=top+'px';button.setAttribute('aria-expanded','true');
  const close=()=>{
   menu.classList.remove('open');
   ['position','width','maxWidth','left','right','top','bottom','transform'].forEach(key=>menu.style[key]='');
   button.setAttribute('aria-expanded','false');
   document.removeEventListener('pointerdown',dismiss,true);document.removeEventListener('keydown',escape);
   window.removeEventListener('resize',close);window.removeEventListener('scroll',close,true);
   if(window._closeReactionMenu===close)window._closeReactionMenu=null;
  };
  const dismiss=event=>{if(menu.contains(event.target)||button.contains(event.target))return;close()};
  const escape=event=>{if(event.key==='Escape')close()};
  window._closeReactionMenu=close;
  document.addEventListener('pointerdown',dismiss,true);document.addEventListener('keydown',escape);
  window.addEventListener('resize',close,{once:true});window.addEventListener('scroll',close,true);
 };
 v.querySelectorAll('article[data-p] .like-action').forEach(button=>{
  let holdTimer=0,longPressed=false;
  const clearHold=()=>{if(holdTimer){clearTimeout(holdTimer);holdTimer=0}};
  button.addEventListener('pointerdown',event=>{
   if(event.pointerType==='mouse')return;
   clearHold();longPressed=false;
   holdTimer=setTimeout(()=>{holdTimer=0;longPressed=true;window._longPressConsumed=true;openReactionMenu(button);try{if(navigator.vibrate)navigator.vibrate(18)}catch(e){}},430);
  },{passive:true});
  ['pointerup','pointercancel','pointerleave'].forEach(type=>button.addEventListener(type,clearHold,{passive:true}));
  button.addEventListener('click',event=>{
   if(longPressed){event.preventDefault();event.stopImmediatePropagation();longPressed=false}
   else button.setAttribute('aria-expanded','false');
  },true);
  button.addEventListener('contextmenu',event=>{event.preventDefault();openReactionMenu(button)});
  button.addEventListener('mouseenter',()=>{if(window.matchMedia&&window.matchMedia('(hover: hover)').matches)openReactionMenu(button)});
  button.addEventListener('mouseleave',()=>{const menu=button.closest('.rw')?.querySelector('.rx');window.setTimeout(()=>{if(!button.matches(':hover')&&!(menu&&menu.matches(':hover'))&&window._closeReactionMenu)window._closeReactionMenu()},160)});
  const dock=button.closest('.rw')?.querySelector('.rx');
  if(dock&&!dock.dataset.hoverCloseBound){dock.dataset.hoverCloseBound='true';dock.addEventListener('mouseleave',()=>{window.setTimeout(()=>{if(!dock.matches(':hover')&&window._closeReactionMenu)window._closeReactionMenu()},140)})}
  button.addEventListener('focus',()=>{if(window.matchMedia&&window.matchMedia('(hover: hover)').matches)openReactionMenu(button)});
 });
 v.querySelectorAll('article[data-p]').forEach(a=>a.ondblclick=e=>{if(e.target.closest('button,input,.rx'))return;const p=find(a);if(p&&!p.my)react(p,'أحببته')});
 v.querySelectorAll('[data-ci]').forEach(i=>i.onkeydown=e=>{if(e.key==='Enter')i.parentElement.querySelector('[data-a="send"]').click()});
 v.querySelectorAll('[data-voice-record]').forEach(button=>button.onclick=()=>{const p=find(button);if(p)recordVoiceComment(button,p)});
 const nf=$('#nfile');if(nf)nf.onchange=async()=>{
  const selectedFiles=[...(nf.files||[])];if(!selectedFiles.length)return;if(selectedFiles.length>4)toast('يمكنك إرفاق أربعة ملفات كحد أقصى؛ ستُستخدم الملفات الأربعة الأولى.');const files=selectedFiles.slice(0,4);
  const totalVideoBytes=files.filter(f=>f.type.startsWith('video/')).reduce((sum,f)=>sum+f.size,0);
  if(totalVideoBytes>400000){toast('اختر فيديو قصيراً بحجم إجمالي أقل من 400 كيلوبايت؛ مساحة الحفظ المحلية محدودة');nf.value='';return}
  const converted=[];
  let encodedMediaChars=0;
  for(const file of files){
   let item=null;
   if(file.type.startsWith('image/')){
    const src=await compressPhoto(file,1000,.68);
    if(src)item={type:'image',src};
   }else if(file.type.startsWith('video/')){
    item=await new Promise(resolve=>{
     const reader=new FileReader();
     reader.onload=()=>resolve({type:'video',src:String(reader.result)});
     reader.onerror=()=>resolve(null);
     try{reader.readAsDataURL(file)}catch(error){resolve(null)}
    });
   }
   if(!item){toast('تعذر تجهيز أحد الملفات المرفقة؛ تحقق من صيغته وحجمه.');continue}
   encodedMediaChars+=String(item.src||'').length;
   if(encodedMediaChars>1350000){toast('تجاوزت المرفقات الحد الآمن للحفظ. قلّل عدد الصور أو اختر صوراً أصغر.');nf.value='';window._postMedia=[];$('#pv').innerHTML='';return}
   converted.push(item);
  }
  window._postMedia=converted;
  $('#pv').innerHTML=window._postMedia.map(item=>item.type==='video'?'<video class="thumb" controls muted playsinline src="'+esc(safeVideoSrc(item.src))+'"></video>':'<img class="thumb" alt="معاينة" src="'+esc(safeImageSrc(item.src))+'">').join('');
 };
 const pub=$('#pub');if(pub)pub.onclick=()=>{
  const field=$('#nt'),t=field.value.trim(),feeling=$('#nf').value,media=window._postMedia||[];
   const pollTexts=[...document.querySelectorAll('#post-poll-options [data-poll-option]')].map(i=>i.value.trim().slice(0,50)).filter(Boolean);
   if(pollTexts.length===1){toast('أضف خيارين على الأقل للاستطلاع');return}
   const poll=pollTexts.length>=2?{options:pollTexts.map(x=>({t:x,v:0})),my:null}:null;
  if(!t&&!media.length&&!poll){toast('اكتب شيئاً أو أرفق صورة أو فيديو قبل النشر');return}
  const imgs=media.filter(item=>item.type==='image').map(item=>item.src);
  const taggedUsers=[...document.querySelectorAll('#post-tags input:checked')].map(input=>Number(input.value));
  const destination=(($('#post-destination')||{}).value||'timeline'),groupMatch=/^group:(\d+)$/.exec(destination),pageMatch=/^page:(\d+)$/.exec(destination),groupId=groupMatch?Number(groupMatch[1]):null,pageId=pageMatch?Number(pageMatch[1]):null;
  const entry={id:S.nid++,u:0,t:t+(feeling?'\n— يشعر بأنه '+feeling:''),i:0,img:imgs[0]||'',imgs,media,rx:{},my:null,c:[],sh:0,ts:'الآن',createdAt:Date.now(),audience:($('#post-audience')||{}).value||S.privacy.defaultAudience||'عام',location:(($('#post-location')||{}).value||'').trim().slice(0,70),taggedUsers,groupId,pageId};
   if(poll)entry.poll=poll;
  S.posts.unshift(entry);
  S.hiddenPosts=S.hiddenPosts.filter(id=>id!==entry.id);
  if(!save()){S.posts=S.posts.filter(p=>p!==entry);S.nid=Math.max(200,S.nid-1);toast('لم يُحفظ المنشور: مساحة الهاتف غير كافية. قلّل عدد الصور أو حجمها ثم أعد المحاولة.');return}
  if(groupId){S.feedMode='groups';S.activeGroup=groupId;S.activePage=null;S.tab='feeds';window._pageStack=['feeds']}
  else if(pageId){S.feedMode='pages';S.activePage=pageId;S.activeGroup=null;S.tab='feeds';window._pageStack=['feeds']}
  else{S.feedMode='latest';S.activeGroup=null;S.activePage=null;S.tab='home';window._pageStack=['home']}
  window._postMedia=[];nf.value='';document.querySelectorAll('#post-poll-options [data-poll-option]').forEach(i=>{i.value=''});
  setComposer(false);toast('تم نشر المنشور في آخر الأخبار وعلى ملفك الشخصي');draw();window.scrollTo({top:0,behavior:'smooth'});
 };
 v.querySelectorAll('[data-story]').forEach(x=>x.onclick=()=>openStory(x));
 v.querySelectorAll('[data-story-archive-index]').forEach(button=>button.onclick=()=>{
  const item=(S.storyArchive||[]).slice().reverse().map(id=>(S.myStories||[]).find(story=>String(story.id)===String(id))).filter(Boolean)[Number(button.dataset.storyArchiveIndex)];
  if(item){window._storyStartId=item.id;openStory({dataset:{id:'0',archive:'true'}})}
 });
 v.querySelectorAll('[data-profile-story-highlight]').forEach(button=>button.onclick=()=>{
  const profileId=Number(S.profileViewId)||0,owner=profileId===0?S.me:((S.friendProfiles&&S.friendProfiles[profileId])||{}),pool=profileId===0?S.myStories:(owner.stories||[]);
  const item=(owner.storyHighlights||[]).map(id=>pool.find(story=>String(story.id)===String(id))).filter(Boolean)[Number(button.dataset.profileStoryHighlight)];
  if(item&&profileId===0){window._storyStartId=item.id;openStory({dataset:{id:'0',archive:'true'}})}
  else if(item&&item.img)openPhotoViewer(item.img);
 });
 v.querySelectorAll('[data-ok]').forEach(b=>b.onclick=()=>{const i=Number(b.dataset.ok);const oldReqs=S.reqs.slice(),oldSentReqs=S.sentReqs.slice(),oldFriends=S.friends.slice(),oldNotifs=S.notifs.slice();S.reqs=S.reqs.filter(x=>Number(x)!==i);S.sentReqs=S.sentReqs.filter(x=>Number(x)!==i);if(!S.friends.includes(i))S.friends.push(i);S.notifs.unshift({t:'أصبحت صديقاً مع '+U(i).n,r:0});if(!save()){S.reqs=oldReqs;S.sentReqs=oldSentReqs;S.friends=oldFriends;S.notifs=oldNotifs;draw();toast('تعذر حفظ قبول طلب الصداقة');return}draw();toast('تمت إضافة الصديق')});
 v.querySelectorAll('[data-no]').forEach(b=>b.onclick=()=>{const id=Number(b.dataset.no),oldReqs=S.reqs.slice();S.reqs=S.reqs.filter(x=>Number(x)!==id);if(!save()){S.reqs=oldReqs;draw();toast('تعذر حفظ رفض طلب الصداقة');return}draw();toast('تم رفض طلب الصداقة')});
 v.querySelectorAll('[data-add]').forEach(b=>b.onclick=()=>{const i=+b.dataset.add;if(!S.friends.includes(i)&&!S.sentReqs.includes(i)){S.sentReqs.push(i);S.notifs.unshift({t:'أرسلت طلب صداقة إلى '+U(i).n,r:0});if(!save()){draw();return}toast('تم إرسال طلب الصداقة')}draw()});
 v.querySelectorAll('[data-cancel-request]').forEach(b=>b.onclick=()=>{const id=Number(b.dataset.cancelRequest);S.sentReqs=S.sentReqs.filter(x=>x!==id);if(!save()){draw();return}draw();toast('تم إلغاء طلب الصداقة')});
 v.querySelectorAll('[data-rm]').forEach(b=>b.onclick=async()=>{const id=Number(b.dataset.rm);if(!await appConfirm('هل تريد إزالة '+U(id).n+' من قائمة أصدقائك؟','إزالة',true))return;const previous=S.friends.slice();S.friends=S.friends.filter(x=>x!==id);if(!persistOrRollback(()=>{S.friends=previous},'تعذر حفظ إزالة الصديق.'))return;draw();toast('تمت إزالة الصديق')});
 v.querySelectorAll('[data-msg]').forEach(b=>b.onclick=()=>{if(!S.privacy.allowMessages){toast('الرسائل مغلقة من إعدادات الخصوصية');return}S.chat=+b.dataset.msg;S.chatOpen=true;markChatRead(S.chat);save({rollback:false});go('chat',{openThread:true})});
 v.querySelectorAll('[data-ch]').forEach(b=>b.onclick=()=>{S.chat=+b.dataset.ch;S.chatOpen=true;markChatRead(S.chat);save({rollback:false});draw()});
 v.querySelectorAll('[data-thread-open]').forEach(b=>b.onclick=()=>{const id=Number(b.dataset.threadOpen);if(!Number.isSafeInteger(id)||id<=0)return;S.chat=id;S.chatOpen=true;markChatRead(S.chat);save({rollback:false});draw()});
 const chatBack=$('#v [data-chat-back]');if(chatBack)chatBack.onclick=()=>{S.chatOpen=false;draw()};
 v.querySelectorAll('[data-join]').forEach(b=>b.onclick=()=>{const id=Number(b.dataset.join);S.joinedGroups.includes(id)?S.joinedGroups=S.joinedGroups.filter(x=>x!==id):S.joinedGroups.push(id);save();draw()});
 v.querySelectorAll('[data-follow]').forEach(b=>b.onclick=()=>{const id=Number(b.dataset.follow);S.followedPages.includes(id)?S.followedPages=S.followedPages.filter(x=>x!==id):S.followedPages.push(id);save();draw()});
 v.querySelectorAll('[data-rsvp]').forEach(b=>b.onclick=()=>{const id=Number(b.dataset.rsvp);S.rsvps.includes(id)?S.rsvps=S.rsvps.filter(x=>x!==id):S.rsvps.push(id);save();draw()});
 v.querySelectorAll('[data-review-tag]').forEach(b=>b.onclick=()=>{const p=S.posts.find(x=>String(x.id)===String(b.dataset.reviewTag));if(!p)return;p.tagApproved=true;if(save()){toast('تم قبول الإشارة');draw()}else toast('تعذر حفظ قرار المراجعة')});
 v.querySelectorAll('[data-ignore-tag]').forEach(b=>b.onclick=()=>{const p=S.posts.find(x=>String(x.id)===String(b.dataset.ignoreTag));if(!p)return;p.taggedUsers=(p.taggedUsers||[]).filter(id=>Number(id)!==0);p.tagApproved=false;if(save()){toast('تم رفض الإشارة');draw()}else toast('تعذر حفظ قرار المراجعة')});
 v.querySelectorAll('[data-review-timeline]').forEach(b=>b.onclick=()=>{const p=S.posts.find(x=>String(x.id)===String(b.dataset.reviewTimeline));if(!p)return;p.timelineApproved=true;p.timelineHidden=false;p.tagApproved=true;if(save()){toast('سيظهر المنشور في ملفك');draw()}else toast('تعذر حفظ قرار المراجعة')});
 v.querySelectorAll('[data-hide-timeline]').forEach(b=>b.onclick=()=>{const p=S.posts.find(x=>String(x.id)===String(b.dataset.hideTimeline));if(!p)return;p.timelineHidden=true;if(save()){toast('تم إخفاء المنشور من ملفك');draw()}else toast('تعذر حفظ قرار المراجعة')});
 v.querySelectorAll('[data-msave]').forEach(b=>b.onclick=()=>{const id=String(b.dataset.msave),wasSaved=S.savedMarket.some(value=>String(value)===id),previous=S.savedMarket.slice();S.savedMarket=wasSaved?S.savedMarket.filter(value=>String(value)!==id):S.savedMarket.concat([id]);if(!persistOrRollback(()=>{S.savedMarket=previous},'تعذر حفظ حالة الإعلان.'))return;draw();toast(wasSaved?'أُزيل الإعلان من المحفوظات':'حُفظ الإعلان على هذا الجهاز')});
 v.querySelectorAll('[data-seller]').forEach(b=>b.onclick=()=>{if(!S.privacy.allowMessages){toast('الرسائل مغلقة من إعدادات الخصوصية');return}S.chat=Number(b.dataset.seller)||1;go('chat')});
 v.querySelectorAll('[data-reel-like]').forEach(b=>b.onclick=()=>{const id=String(b.dataset.reelLike),items=window._currentReelItems||[],index=items.findIndex(item=>String(item.id)===id),item=items[index];toggleReelLike(id,item,index,b)});
  v.querySelectorAll('[data-reel-comment-form]').forEach(form=>form.onsubmit=event=>{event.preventDefault();const id=String(form.dataset.reelCommentForm),input=form.querySelector('[data-reel-comment-input]'),value=String(input&&input.value||'').trim();if(!value)return;S.reelComments[id]=Array.isArray(S.reelComments[id])?S.reelComments[id]:[];if(S.reelComments[id].length>=300){toast('وصل هذا المقطع إلى الحد الأقصى للتعليقات (300).');return}const item={id:String(Date.now())+'-'+String(Math.random()).slice(2,7),u:0,t:value.slice(0,500),likes:0,replies:[],createdAt:Date.now()};S.reelComments[id].push(item);if(!save()){S.reelComments[id].pop();toast('تعذر حفظ التعليق محلياً');return}openReelComments(id)});
 v.querySelectorAll('[data-reel-comment]').forEach(b=>b.onclick=async()=>{
  const id=String(b.dataset.reelComment),previous=(S.reelComments[id]||[]).map(comment=>U(comment.u).n+': '+comment.t).join('\n'),t=await appPrompt('تعليقات هذا المقطع:\n'+(previous||'لا توجد تعليقات بعد.')+'\n\nاكتب تعليقاً جديداً:', '',{multiline:true,maxLength:500,title:'تعليق على المقطع'});
  if(t&&t.trim()){S.reelComments[id]=S.reelComments[id]||[];if(S.reelComments[id].length>=300){toast('وصل هذا المقطع إلى الحد الأقصى للتعليقات (300).');return}S.reelComments[id].push({id:String(Date.now()),u:0,t:t.trim().slice(0,500),createdAt:Date.now()});if(save()){toast('حُفظ تعليقك على هذا الجهاز');draw()}else toast('تعذر حفظ التعليق')}
 });
 v.querySelectorAll('[data-reel-share]').forEach(b=>b.onclick=()=>{const id=String(b.dataset.reelShare),item=(window._currentReelItems||[]).find(x=>String(x.id)===id);if(!item){toast('تعذر العثور على المقطع');return}const entry={id:S.nid++,u:0,t:'شاركت مقطعاً: '+String(item.t||'مقطع من الخيام'),i:0,img:item.img||'',imgs:item.img?[item.img]:[],media:item.video?[{type:'video',src:item.video}]:[],rx:{},my:null,c:[],sh:0,ts:'الآن',createdAt:Date.now(),audience:S.privacy.defaultAudience||'عام',sharedReelId:id};S.posts.unshift(entry);if(!save()){S.posts.shift();S.nid--;toast('تعذر مشاركة المقطع؛ مساحة التخزين غير كافية');return}S.feedMode='latest';S.tab='home';window._pageStack=['home'];draw();toast('تمت مشاركة المقطع على صفحتك')});
 const ms=$('#ms');if(ms){const send=()=>{if(!S.privacy.allowMessages){toast('الرسائل مغلقة من إعدادات الخصوصية');return}const i=$('#mi'),t=i&&i.value.trim();if(!t)return;const id=S.chat;(S.chats[id]=S.chats[id]||[]).push({id:String(Date.now()),f:0,t,ts:Date.now()});S.chatTouched[id]=Date.now();if(!save()){S.chats[id].pop();toast('تعذر حفظ الرسالة محلياً');return}draw();toast('حُفظت الرسالة على هذا الجهاز فقط')};ms.onclick=send;const input=$('#mi');if(input)input.onkeydown=e=>{if(e.key==='Enter')send()}}
 const avatarEdit=$('#avatar-photo-edit');if(avatarEdit)avatarEdit.onclick=()=>openPhotoOptions('avatar');
 const addAvatarButton=$('#profile-add-avatar');if(addAvatarButton)addAvatarButton.onclick=()=>openPhotoOptions('avatar');
 const profileMore=$('#profile-more');if(profileMore)profileMore.onclick=()=>{const box=profileMore.closest('.profile-more');if(box)box.classList.toggle('open')};
  const tentCustomize=$('#tent-customize');if(tentCustomize)tentCustomize.onclick=openTentCustomizer;
  const avatarMenuEdit=$('#avatar-photo-edit-menu');if(avatarMenuEdit)avatarMenuEdit.onclick=()=>{const box=avatarMenuEdit.closest('.profile-more');if(box)box.classList.remove('open');openPhotoOptions('avatar')};
  const coverRemove=$('#cover-photo-remove');if(coverRemove)coverRemove.onclick=async()=>{const box=coverRemove.closest('.profile-more');if(box)box.classList.remove('open');if(!S.me.cover){toast('لا توجد صورة غلاف لإزالتها');return}if(await appConfirm('هل تريد إزالة صورة الغلاف الحالية؟','إزالة',true)){const old=S.me.cover;S.me.cover='';if(save()){draw();toast('تمت إزالة صورة الغلاف')}else{S.me.cover=old;toast('تعذر حفظ التغيير')}}};
 const ed=$('#ed');if(ed)ed.onclick=()=>openProfileEditor();
 const editProfileButton=$('#profile-edit-open');if(editProfileButton)editProfileButton.onclick=openProfileEditor;
 const editAboutButton=$('#profile-edit-open-about');if(editAboutButton)editAboutButton.onclick=openProfileEditor;
 const completeProfileButton=$('#profile-complete-open');if(completeProfileButton)completeProfileButton.onclick=openProfileEditor;
 const viewAs=$('#view-profile-public');if(viewAs)viewAs.onclick=()=>{S.previewProfile=true;S.profileViewId=0;draw();};
 const previewExit=$('#profile-preview-exit');if(previewExit)previewExit.onclick=()=>{S.previewProfile=false;draw();};
 v.querySelectorAll('[data-featured-photo]').forEach(button=>button.onclick=()=>{const src=(S.me.featuredPhotos||[])[Number(button.dataset.featuredPhoto)];if(src)openPhotoViewer(src)});
 v.querySelectorAll('[data-profile-photo-index]').forEach(button=>button.onclick=()=>{const src=profilePhotoSources(Number(S.profileViewId)||0)[Number(button.dataset.profilePhotoIndex)];if(src)openPhotoViewer(src)});
 v.querySelectorAll('[data-profile-follow]').forEach(button=>button.onclick=()=>{
  const id=Number(button.dataset.profileFollow),oldFollowing=S.following.slice(),index=S.following.indexOf(id);
  if(index>=0)S.following.splice(index,1);else S.following.push(id);
  if(!persistOrRollback(()=>{S.following=oldFollowing},'تعذر حفظ حالة المتابعة.'))return;
  draw();toast(index>=0?'ألغيت متابعة الحساب':'أصبحت تتابع هذا الحساب');
 });
 v.querySelectorAll('[data-profile-add]').forEach(button=>button.onclick=()=>{
  const id=Number(button.dataset.profileAdd);
  if(!S.sentReqs.includes(id)&&!S.friends.includes(id)){
   const oldRequests=S.sentReqs.slice(),oldNotifications=S.notifs.slice();
   S.sentReqs.push(id);S.notifs.unshift({t:'أرسلت طلب صداقة إلى '+U(id).n,r:0});
   if(!persistOrRollback(()=>{S.sentReqs=oldRequests;S.notifs=oldNotifications},'تعذر حفظ طلب الصداقة.'))return;
   draw();toast('تم إرسال طلب الصداقة');
  }
 });
 v.querySelectorAll('[data-profile-unfriend]').forEach(button=>button.onclick=async()=>{
  const id=Number(button.dataset.profileUnfriend);
  if(await appConfirm('هل تريد إزالة '+U(id).n+' من قائمة أصدقائك؟','إزالة',true)){
   const oldFriends=S.friends.slice();S.friends=S.friends.filter(x=>x!==id);
   if(!persistOrRollback(()=>{S.friends=oldFriends},'تعذر حفظ إزالة الصديق.'))return;
   draw();toast('تمت إزالة الصديق');
  }
 });
 v.querySelectorAll('[data-profile-report]').forEach(button=>button.onclick=async()=>{
  const id=Number(button.dataset.profileReport);
  const reason=await appPrompt('ما سبب الإبلاغ عن هذا الملف؟','محتوى غير مناسب',{multiline:true,maxLength:300,title:'الإبلاغ عن ملف'});
  if(reason){
   const entry={id,reason:reason.slice(0,300),ts:Date.now()};S.reportedProfiles.push(entry);
   if(!persistOrRollback(()=>{S.reportedProfiles=S.reportedProfiles.filter(item=>item!==entry)},'تعذر حفظ البلاغ.'))return;
   toast('تم تسجيل البلاغ محلياً');
  }
 });
 v.querySelectorAll('[data-profile-block]').forEach(button=>button.onclick=async()=>{
  const id=Number(button.dataset.profileBlock);
  if(await appConfirm('هل تريد حظر '+U(id).n+'؟ سيختفي حسابه من الخلاصة على هذا الجهاز.','حظر',true)){
   const oldBlocked=S.blockedUsers.slice(),oldFollowing=S.following.slice(),oldFriends=S.friends.slice(),oldRequests=S.sentReqs.slice();
   if(!S.blockedUsers.includes(id))S.blockedUsers.push(id);
   S.following=S.following.filter(x=>x!==id);S.friends=S.friends.filter(x=>x!==id);S.sentReqs=S.sentReqs.filter(x=>x!==id);
   if(!persistOrRollback(()=>{S.blockedUsers=oldBlocked;S.following=oldFollowing;S.friends=oldFriends;S.sentReqs=oldRequests},'تعذر حفظ الحظر.'))return;
   go('home',{root:true});toast('تم حظر الحساب على هذا الجهاز');
  }
 });
 v.querySelectorAll('[data-unblock-profile]').forEach(button=>button.onclick=()=>{
  const id=Number(button.dataset.unblockProfile),oldBlocked=S.blockedUsers.slice();S.blockedUsers=S.blockedUsers.filter(x=>x!==id);
  if(!persistOrRollback(()=>{S.blockedUsers=oldBlocked},'تعذر حفظ إلغاء الحظر.'))return;
  draw();toast('تم إلغاء الحظر');
 });
 const audience=$('#audience');if(audience)audience.onchange=()=>{S.privacy.defaultAudience=audience.value;if(save())toast('تم حفظ الجمهور الافتراضي');else draw()};
 const storyAudience=$('#story-audience');if(storyAudience)storyAudience.onchange=()=>{S.privacy.storyAudience=storyAudience.value;if(save())toast('تم حفظ خصوصية القصص');else draw()};
 const profileAudience=$('#profile-audience');if(profileAudience)profileAudience.onchange=()=>{
  S.privacy.profileAudience=profileAudience.value;
  S.me.profileVisibility=S.me.profileVisibility||{};
  PROFILE_FIELDS.forEach(field=>{S.me.profileVisibility[field.key]=profileAudience.value});
  if(save())toast('تم تحديث جمهور معلومات الملف؛ يمكنك تخصيص كل معلومة من شاشة التعديل');else draw();
 };
 const friendsAudience=$('#friends-audience');if(friendsAudience)friendsAudience.onchange=()=>{S.privacy.friendsAudience=friendsAudience.value;if(save())toast('تم حفظ خصوصية قائمة الأصدقاء');else draw()};
 const toggle=$('#toggle-messages');if(toggle)toggle.onchange=()=>{S.privacy.allowMessages=toggle.checked;save()};
 const tagReview=$('#tag-review');if(tagReview)tagReview.onchange=()=>{S.privacy.tagReview=tagReview.checked;save();draw()};
 const timelineReview=$('#timeline-review');if(timelineReview)timelineReview.onchange=()=>{S.privacy.timelineReview=timelineReview.checked;save();draw()};
 const marketQ=$('#market-q');const refreshMarketResults=()=>{if(!marketQ)return;const q=marketQ.value.trim().toLocaleLowerCase();let visible=0;v.querySelectorAll('[data-market-item]').forEach(el=>{const selectedMarketCategory=marketCategoryKey(S.marketCategory||'الكل');const categoryMatch=selectedMarketCategory==='الكل'||el.dataset.marketCategory===selectedMarketCategory;const textMatch=!q||el.textContent.toLocaleLowerCase().includes(q);const show=categoryMatch&&textMatch;el.style.display=show?'grid':'none';if(show)visible++});const count=$('#market-result-count'),empty=$('#market-no-results');if(count)count.textContent=String(visible);if(empty){empty.hidden=visible>0;if(visible===0)empty.textContent=q?'لا توجد نتائج تطابق بحثك. جرّب كلمة أخرى أو غيّر التصنيف.':'لا توجد إعلانات في هذا التصنيف حالياً. أضف أول إعلان ليظهر هنا.'}};if(marketQ){marketQ.oninput=()=>{window._marketQ=marketQ.value;refreshMarketResults()};refreshMarketResults()}const clearMarketSearch=$('#market-q-clear');if(clearMarketSearch)clearMarketSearch.onclick=()=>{if(marketQ){marketQ.value='';window._marketQ='';refreshMarketResults();marketQ.focus()}};
 const addInterest=$('#add-interest');if(addInterest)addInterest.onclick=()=>{const input=$('#interest-input'),val=input.value.trim();if(val&&!S.interests.includes(val)){S.interests.push(val);save();draw()}};
 const addNot=$('#add-notinterest');if(addNot)addNot.onclick=()=>{const input=$('#notinterest-input'),val=input.value.trim();if(val&&!S.notInterests.includes(val)){S.notInterests.push(val);save();draw()}};
 v.querySelectorAll('[data-interest-del]').forEach(b=>b.onclick=()=>{S.interests.splice(+b.dataset.interestDel,1);save();draw()});
 v.querySelectorAll('[data-notinterest-del]').forEach(b=>b.onclick=()=>{S.notInterests.splice(+b.dataset.notinterestDel,1);save();draw()});
 const groupBtn=$('#create-group');if(groupBtn)groupBtn.onclick=async()=>{const n=await appPrompt('اسم المجموعة الجديدة:','',{title:'إنشاء مجموعة',maxLength:70,placeholder:'اكتب اسم المجموعة'});if(n&&n.trim()){const id=Date.now();S.myGroups.push({id,n:n.trim().slice(0,70),desc:'مجموعة أنشأتها',members:'1',img:DEMO_PHOTOS.friends});if(!S.joinedGroups.includes(id))S.joinedGroups.push(id);if(save()){toast('تم إنشاء المجموعة والانضمام إليها');draw()}else{S.myGroups.pop();S.joinedGroups=S.joinedGroups.filter(x=>x!==id);toast('تعذر حفظ المجموعة')}}};
 const pageBtn=$('#create-page');if(pageBtn)pageBtn.onclick=async()=>{const n=await appPrompt('اسم الصفحة:','',{title:'إنشاء صفحة',maxLength:70,placeholder:'اكتب اسم الصفحة'});if(n&&n.trim()){const catInput=await appPrompt('تصنيف الصفحة:','خدمات محلية',{title:'تصنيف الصفحة',maxLength:50});if(catInput===null)return;const id=Date.now(),cat=(catInput||'صفحة عامة').trim().slice(0,50)||'صفحة عامة';S.myPages.push({id,n:n.trim().slice(0,70),cat,followers:'1',img:photo(0)});if(!S.followedPages.includes(id))S.followedPages.push(id);if(save()){toast('تم إنشاء الصفحة ومتابعتها');draw()}else{S.myPages.pop();S.followedPages=S.followedPages.filter(x=>x!==id);toast('تعذر حفظ الصفحة')}}};
 const eventBtn=$('#create-event');if(eventBtn)eventBtn.onclick=async()=>{const n=await appPrompt('اسم الفعالية:','',{title:'إنشاء فعالية',maxLength:80,placeholder:'اسم الفعالية'});if(n&&n.trim()){const whereInput=await appPrompt('مكان الفعالية:','نواكشوط',{title:'مكان الفعالية',maxLength:80});if(whereInput===null)return;const whenInput=await appPrompt('موعد الفعالية:','يحدد لاحقاً',{title:'موعد الفعالية',maxLength:80});if(whenInput===null)return;const where=(whereInput||'نواكشوط').trim().slice(0,80),when=(whenInput||'يحدد لاحقاً').trim().slice(0,80);S.myEvents.push({id:Date.now(),n:n.trim().slice(0,80),where,when,img:DEMO_PHOTOS.friends});if(save()){toast('تم حفظ الفعالية على هذا الجهاز');draw()}else{S.myEvents.pop();toast('تعذر حفظ الفعالية')}}};
 const sell=$('#sell-item');if(sell)sell.onclick=openMarketListingForm;const removeMarketListing=async button=>{const id=String(button.dataset.marketDelete),previous=S.myListings.slice();if(!previous.some(item=>String(item.id)===id))return;if(!await appConfirm('هل تريد حذف هذا الإعلان من هاتفك؟','حذف الإعلان',true))return;S.myListings=S.myListings.filter(item=>String(item.id)!==id);if(save({rollback:false})){toast('تم حذف الإعلان');draw()}else{S.myListings=previous;toast('تعذر حذف الإعلان؛ لم يتغير شيء')}};v.querySelectorAll('[data-market-delete]').forEach(button=>button.onclick=()=>removeMarketListing(button));
 const liveStart=$('#live-start'),liveStop=$('#live-stop'),livePreview=$('#live-preview');
 if(liveStart&&livePreview){liveStart.onclick=async()=>{if(!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia){toast('الكاميرا غير متاحة في هذا الإصدار');return}try{window._liveStream=await navigator.mediaDevices.getUserMedia({video:{facingMode:'user'},audio:true});livePreview.srcObject=window._liveStream;livePreview.hidden=false;liveStart.disabled=true;liveStop.disabled=false;toast('هذه معاينة محلية فقط وليست بثاً عاماً')}catch(e){toast('اسمح للخيام باستخدام الكاميرا والميكروفون')}}}
 if(liveStop)liveStop.onclick=stopLivePreview;
 const pickReel=$('#pick-reel'),reelFile=$('#reel-file');if(pickReel&&reelFile){pickReel.onclick=()=>reelFile.click();reelFile.onchange=()=>{const file=reelFile.files&&reelFile.files[0];if(!file)return;if(!file.type.startsWith('video/')){toast('اختر ملف فيديو صالحاً');return}if(file.size>400000){toast('حجم المقطع يجب ألا يتجاوز 400 كيلوبايت للحفظ المحلي');reelFile.value='';return}const reader=new FileReader();reader.onerror=()=>toast('تعذر قراءة الفيديو');reader.onload=()=>{const item={id:'u-'+Date.now(),u:0,t:file.name.slice(0,90),video:String(reader.result),type:'video',createdAt:Date.now()};S.myReels.push(item);if(save()){toast('تم حفظ المقطع على هذا الهاتف');draw()}else{S.myReels.pop();toast('تعذر حفظ المقطع؛ مساحة التخزين غير كافية')}reelFile.value=''};reader.readAsDataURL(file)}}
 const report=$('#report-problem');if(report)report.onclick=async()=>{const t=await appPrompt('اكتب وصف المشكلة:','',{multiline:true,maxLength:1000,title:'الإبلاغ عن مشكلة'});if(t&&t.trim()){const entry={text:t.trim().slice(0,1000),createdAt:Date.now()};S.supportReports.push(entry);if(save())toast('تم حفظ البلاغ على هذا الجهاز');else{S.supportReports.pop();toast('تعذر حفظ البلاغ؛ مساحة التخزين غير كافية')}draw()}};
 const backupExport=$('#backup-export');if(backupExport)backupExport.onclick=exportLocalBackup;
 const backupOpen=$('#backup-import-open'),backupFile=$('#backup-import-file');if(backupOpen&&backupFile){backupOpen.onclick=()=>backupFile.click();backupFile.onchange=()=>{const file=backupFile.files&&backupFile.files[0];if(file)importLocalBackup(file);backupFile.value=''}}
 const logout=$('#logout');if(logout)logout.onclick=()=>{S.tab='home';window._pageStack=['home'];draw();toast('لا توجد جلسة حساب لتسجيل الخروج منها في هذه النسخة')};
}


/* Feature layer: mobile-first search, notifications, market details and share actions. */
function closeFeatureLayer(){
 const active=window._activeOverlayClose;
 if(active&&active._featureLayer){window._activeOverlayClose=null;try{active()}catch(error){}}
 else{const layer=document.getElementById('alkhiyam-feature-layer');if(layer)layer.remove()}
}
function showFeatureLayer(inner,extraClass){
 closeFeatureLayer();
 const layer=document.createElement('div');
 layer.id='alkhiyam-feature-layer';
 layer.className='feature-overlay '+(extraClass||'');
 layer.innerHTML='<div class="feature-backdrop" data-feature-close></div><section class="feature-sheet" role="dialog" aria-modal="true">'+inner+'</section>';
 document.body.append(layer);
 let escapeHandler=null;
 const close=()=>{layer.remove();if(escapeHandler)document.removeEventListener('keydown',escapeHandler);if(window._activeOverlayClose===close)window._activeOverlayClose=null};
 window._activeOverlayClose=close;
 close._featureLayer=true;
 layer.addEventListener('click',event=>{if(event.target.closest('[data-feature-close]'))close()});
 const closeButton=layer.querySelector('[data-feature-close-button]');
 if(closeButton)closeButton.onclick=close;
 escapeHandler=event=>{if(event.key==='Escape')close()};
 document.addEventListener('keydown',escapeHandler);
 return layer;
}
function renderInstantSearch(layer,query){
 const q=String(query||'').trim().toLocaleLowerCase();
 const match=value=>!q||String(value||'').toLocaleLowerCase().includes(q);
 const posts=(S.posts||[]).filter(p=>!S.hiddenPosts.includes(p.id)&&!S.blockedUsers.includes(Number(p.u))&&postMatchesPreferences(p)&&(Number(p.u)===0||canSeeProfileAudience(Number(p.u),p.audience||'عام',false))&&match(p.t)).slice(0,6);
 const people=(FR||[]).filter(p=>!S.blockedUsers.includes(Number(p.id))&&match(p.n)).slice(0,6);
 const products=(MARKET_ITEMS||[]).concat(S.myListings||[]).filter(p=>match(p.n)||match(p.category)||match(p.where)).slice(0,6);
 const section=(title,rows,empty)=>'<section class="instant-search-section"><h3>'+title+'</h3>'+(rows||empty)+'</section>';
 const peopleHtml=people.map(p=>'<button type="button" class="instant-result" data-search-user="'+Number(p.id)+'">'+av(p.id)+'<span><b>'+esc(p.n)+'</b><small>شخص</small></span></button>').join('');
 const postsHtml=posts.map(p=>'<button type="button" class="instant-result" data-search-post="'+esc(p.id)+'">'+(p.img?'<img src="'+esc(safeImageSrc(p.img))+'" alt="">':'<span class="instant-result-icon">✎</span>')+'<span><b>'+esc(String(p.t||'').slice(0,90))+'</b><small>منشور · '+esc(U(p.u).n)+'</small></span></button>').join('');
 const marketHtml=products.map(p=>'<button type="button" class="instant-result" data-search-product="'+esc(p.id)+'">'+(p.img?'<img src="'+esc(safeImageSrc(p.img))+'" alt="">':'<span class="instant-result-icon">▦</span>')+'<span><b>'+esc(p.n)+'</b><small>'+esc(p.price||'السوق')+'</small></span></button>').join('');
 layer.querySelector('.instant-search-results').innerHTML=
  section('الأشخاص',peopleHtml,'<p class="feature-empty">لا توجد أسماء مطابقة.</p>')+
  section('المنشورات',postsHtml,'<p class="feature-empty">لا توجد منشورات مطابقة.</p>')+
  section('السوق',marketHtml,'<p class="feature-empty">لا توجد إعلانات مطابقة.</p>');
}
function openInstantSearch(){
 const layer=showFeatureLayer('<div class="feature-head"><div><b>البحث في الخيام</b><small>الأشخاص والمنشورات وإعلانات السوق</small></div><button type="button" data-feature-close-button aria-label="إغلاق">×</button></div><div class="instant-search-field"><span>⌕</span><input id="instant-search-input" type="search" placeholder="ابحث في الخيام..." autocomplete="off"></div><div class="instant-search-results"></div>','feature-search-overlay');
 const input=layer.querySelector('#instant-search-input');
 renderInstantSearch(layer,'');
 input.addEventListener('input',()=>renderInstantSearch(layer,input.value));
 input.focus();
}
function notificationActorInfo(item){
 const raw=String(item&&item.t||item&&item.message||'إشعار من الخيام').trim();
 const explicitActor=String(item&&item.actor||item&&item.actorName||'').trim();
 let actorId=null;
 for(const key of ['actorId','userId','fromId','uid','from','u']){
  const value=item&&item[key];
  if(value===undefined||value===null||String(value).trim()==='')continue;
  const id=Number(value);
  if(Number.isSafeInteger(id)&&(id===0||FR.some(friend=>Number(friend.id)===id))){actorId=id;break}
 }
 let actor=explicitActor||(actorId!==null?String(U(actorId).n||''):'');
 let action=String(item&&item.action||item&&item.verb||'').trim();
 if(actor&&!action&&raw.startsWith(actor))action=raw.slice(actor.length).trim();
 if(!actor){
  const actorPattern=/^(.{1,64}?)\s+(?=(?:أعجبت|أعجب|أحبّت|أحبت|أحب|علّقت|علقت|علّق|علق|ردّت|ردت|ردّ|رد|شاركت|شارك|تابعت|تابع|بدأت|بدأ|ذكرتك|أشارت إليك|أشار إليك)(?:\s|$))/u;
  const match=raw.match(actorPattern);
  if(match){actor=match[1].trim();action=raw.slice(match[0].length).trim()}
 }
 if(actorId===null){
  if(actor===String(S.me&&S.me.n||''))actorId=0;
  else{const friend=FR.find(person=>String(person.n).trim()===actor);if(friend)actorId=Number(friend.id)}
 }
 if(!action)action=actor&&raw.startsWith(actor)?raw.slice(actor.length).trim():raw;
 return {actor:actor||'إشعار من الخيام',action:action||'لديك نشاط جديد',actorId};
}
function notificationMessageMarkup(item){
 const info=notificationActorInfo(item);
 return '<b class="feature-notification-actor">'+esc(info.actor)+'</b><span class="feature-notification-action">'+esc(info.action)+'</span>';
}
function notificationAvatarMarkup(item,info){
 if(item&&typeof item.avatar==='string'&&item.avatar.trim()){
  return '<span class="notification-page-avatar"><img src="'+esc(safeImageSrc(item.avatar))+'" alt="'+esc(info.actor)+'" loading="lazy"></span>';
 }
 return '<span class="notification-page-avatar">'+(info.actorId!==null?av(info.actorId):'<span class="notification-avatar-fallback">'+esc(ini(info.actor||'?'))+'</span>')+'</span>';
}
function openNotificationsPanel(){go('notifs',{root:true});}
function findMarketItem(id){
 return (MARKET_ITEMS||[]).concat(S.myListings||[]).find(item=>String(item.id)===String(id));
}
function openMarketDetails(id){
 const item=findMarketItem(id);if(!item)return;
 const sellerId=Number(item.seller)||0;
 const seller=sellerId===0?S.me:U(sellerId);
 const photoSrc=safeImageSrc(item.img);
 const saved=(S.savedMarket||[]).some(value=>String(value)===String(item.id));
 const layer=showFeatureLayer(
  '<div class="feature-head"><div><b>تفاصيل الإعلان</b><small>السوق المحلي في الخيام</small></div><button type="button" data-feature-close-button aria-label="إغلاق">×</button></div>'+
  (photoSrc?'<img class="market-detail-image" src="'+esc(photoSrc)+'" alt="'+esc(item.n)+'">':'')+
  '<div class="market-detail-body"><h2>'+esc(item.n||'إعلان')+'</h2><strong class="market-detail-price">'+esc(item.price||'السعر عند التواصل')+'</strong><p class="market-detail-location">⌖ '+esc(item.where||'الموقع غير محدد')+'</p>'+
  '<p class="market-detail-description">'+esc(item.description||'لم يضف البائع وصفاً إضافياً لهذا الإعلان.')+'</p>'+
  '<div class="market-detail-seller">'+av(sellerId)+'<span><b>'+esc(seller.n||'البائع')+'</b><small>ملف البائع</small></span><button type="button" data-market-seller-profile="'+sellerId+'">عرض الملف</button></div>'+
  '<div class="market-detail-actions"><button type="button" class="btn g" data-market-detail-save="'+esc(item.id)+'">'+(saved?'✓ تم الحفظ':'حفظ الإعلان')+'</button>'+(sellerId!==0?'<button type="button" class="btn" data-market-detail-message="'+sellerId+'">مراسلة البائع</button>':'')+'</div></div>',
  'feature-market-overlay'
 );
 layer.dataset.marketId=String(item.id);
}
function openSellerChat(sellerId){
 const id=Number(sellerId)||1;
 if(!S.privacy.allowMessages){toast('الرسائل مغلقة من إعدادات الخصوصية');return}
 S.chat=id;S.chatOpen=true;markChatRead(id);save({rollback:false});
 window._sellerReplyActiveId=id;
 go('chat',{openThread:true});
 window.setTimeout(()=>{const input=document.getElementById('mi');if(input){input.value='السلام عليكم، هل هذا المنتج ما زال متوفراً؟';input.focus();input.setSelectionRange(input.value.length,input.value.length)}},40);
}
function openShareSheet(payload){
 const p=payload||{};
 const friendOptions=(FR||[]).map(f=>'<option value="'+Number(f.id)+'">'+esc(f.n)+'</option>').join('');
 const layer=showFeatureLayer(
  '<div class="feature-head"><div><b>مشاركة</b><small>اختر كيف تريد مشاركة هذا المحتوى</small></div><button type="button" data-feature-close-button aria-label="إغلاق">×</button></div>'+
  '<div class="share-preview">'+esc(String(p.t||'منشور من الخيام').slice(0,220))+'</div>'+
  '<button type="button" class="share-choice" data-share-timeline>◉ <span><b>مشاركة الآن في يومياتي</b><small>نشر نسخة على صفحتك في هذا الجهاز</small></span></button>'+
  '<div class="share-message-form"><label for="share-friend">إرسال في رسالة</label><select id="share-friend">'+friendOptions+'</select><button type="button" class="btn" data-share-message>إرسال</button></div>',
  'feature-share-overlay'
 );
 layer._sharePayload=p;
}
function saveMarketItem(id){
 const was=(S.savedMarket||[]).some(value=>String(value)===String(id));
 const before=(S.savedMarket||[]).slice();
 S.savedMarket=was?S.savedMarket.filter(value=>String(value)!==String(id)):S.savedMarket.concat([String(id)]);
 if(!persistOrRollback(()=>{S.savedMarket=before},'تعذر حفظ الإعلان.'))return false;
 toast(was?'أُزيل الإعلان من المحفوظات':'تم حفظ الإعلان');
 return !was;
}
function countCommentTree(items){const stack=(Array.isArray(items)?items:[]).slice();let total=0,visited=0;while(stack.length&&visited<10000){const item=stack.pop();if(!item||typeof item!=='object')continue;visited++;total++;if(Array.isArray(item.replies))stack.push(...item.replies)}return total}
function socialCommentMarkup(comment,depth=0,parentComment=null){
 const author=String(U(comment.u).n||'مستخدم'),parentName=parentComment?String(U(parentComment.u).n||'مستخدم'):String(comment.replyToName||'');
 const mention=depth>0&&parentName?'<span class="comment-sheet-mention">@'+esc(parentName)+'</span> ':'';
 const likes=Math.max(0,Number(comment.likes)||0),liked=!!comment.likedByMe,digits=value=>String(value).replace(/[0-9]/g,d=>'٠١٢٣٤٥٦٧٨٩'[Number(d)]);
 const emoji=String(comment.likeEmoji||comment.reactionEmoji||'👍').slice(0,8),replyIcon='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 15 4 10l5-5M4 10h9a7 7 0 0 1 7 7v2"/></svg>';
 const nested=Array.isArray(comment.replies)?comment.replies:[],replies=depth<6&&!comment.repliesTruncated?nested.map(item=>socialCommentMarkup(item,depth+1,comment)).join(''):'';
 return '<div class="social-comment-card" style="--comment-depth:'+Math.min(depth,5)+'"><div class="social-comment-avatar">'+av(comment.u,'comment-sheet-avatar')+'</div><div class="social-comment-body">'+
 '<div class="social-comment-heading"><b>'+esc(author)+'</b><span>·</span><time>'+esc(shortCommentAge(comment))+'</time></div><p class="social-comment-text">'+mention+esc(comment.t||'')+'</p>'+
 '<div class="comment-sheet-actions" dir="rtl"><div class="comment-sheet-actions-primary"><button type="button" data-sheet-reply="'+esc(comment.id)+'">رد</button><span class="comment-sheet-total"><b>'+digits(likes)+'</b><span>'+esc(emoji)+'</span></span></div>'+
 '<div class="comment-sheet-actions-secondary"><button type="button" class="comment-sheet-like '+(liked?'on':'')+'" data-sheet-like="'+esc(comment.id)+'" aria-label="تفاعل مع التعليق">'+outlineLikeIcon(16)+'</button><button type="button" class="comment-sheet-quick-reply" data-sheet-reply="'+esc(comment.id)+'" aria-label="رد سريع">'+replyIcon+'</button></div></div>'+
 (replies?'<div class="social-comment-replies">'+replies+'</div>':'')+'</div></div>';
}
function openSocialComments(kind,id,initialReplyId=null){
 const isPost=kind==='post',postItem=isPost?S.posts.find(item=>String(item.id)===String(id)):null;if(isPost&&!postItem)return;
 const reelId=String(id);if(!isPost&&!Array.isArray(S.reelComments[reelId]))S.reelComments[reelId]=[];
 const getList=()=>isPost?(Array.isArray(postItem.c)?postItem.c:(postItem.c=[])):(S.reelComments[reelId]||(S.reelComments[reelId]=[]));
 let replyId=initialReplyId==null?null:String(initialReplyId);
 const layer=showFeatureLayer('<div class="comment-sheet-loading"></div>','social-comments-overlay'),sheet=layer.querySelector('.feature-sheet');if(!sheet)return;
 const render=()=>{
  const comments=getList(),ordered=comments.slice().sort((a,b)=>Number(!!b.pinned)-Number(!!a.pinned)),total=countCommentTree(comments);
  if(!isPost){const card=[...document.querySelectorAll('.reel-card')].find(node=>String(node.dataset.reel)===reelId),counter=card&&card.querySelector('[data-reel-open-comments] .reel-action-count');if(counter)counter.textContent=String(total)}
  const target=replyId?findCommentById(comments,replyId):null;if(replyId&&!target)replyId=null;
  const name=target?String(U(target.u).n||'مستخدم'):'',indicator=target?'<div class="comment-sheet-replying">جارٍ الرد على <b>'+esc(name)+'</b><span> · </span><button type="button" data-sheet-reply-cancel>إلغاء</button></div>':'';
  sheet.innerHTML='<div class="comment-sheet-head"><div><b>التعليقات</b><small>'+String(total).replace(/[0-9]/g,d=>'٠١٢٣٤٥٦٧٨٩'[Number(d)])+' تعليق</small></div><button type="button" data-feature-close-button aria-label="إغلاق">×</button></div>'+
  '<div class="comment-sheet-scroll">'+(ordered.length?ordered.map(item=>socialCommentMarkup(item)).join(''):'<div class="comment-sheet-empty">لا توجد تعليقات بعد. كن أول من يعلّق.</div>')+'</div><div class="comment-sheet-compose">'+indicator+
  '<form class="comment-sheet-form"><div class="comment-sheet-input-wrap">'+av(0,'comment-sheet-compose-avatar')+'<div class="comment-sheet-input-capsule">'+(target?'<span class="comment-sheet-mention-chip">@'+esc(name)+'</span>':'')+'<textarea data-sheet-input rows="1" maxlength="500" placeholder="'+(target?'اكتب ردك...':'اكتب تعليقاً...')+'"></textarea></div></div>'+
  '<div class="comment-sheet-toolbar" dir="ltr"><button type="submit" class="comment-sheet-send">إرسال</button><div class="comment-sheet-tool-group"><span title="كاميرا" aria-label="كاميرا"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h3l1.5-2h7L17 7h3v12H4z"/><circle cx="12" cy="13" r="3.5"/></svg></span><b>GIF</b><span title="إيموجي" aria-label="إيموجي">☺</span></div></div></form></div>';
  layer.querySelectorAll('[data-sheet-reply]').forEach(button=>button.onclick=()=>{replyId=String(button.dataset.sheetReply);render();const field=layer.querySelector('[data-sheet-input]');if(field)field.focus()});
  layer.querySelectorAll('[data-sheet-like]').forEach(button=>button.onclick=()=>{const comment=findCommentById(getList(),button.dataset.sheetLike);if(!comment)return;const old=!!comment.likedByMe,oldLikes=Number(comment.likes)||0;comment.likedByMe=!old;comment.likes=Math.max(0,oldLikes+(comment.likedByMe?1:-1));if(!persistOrRollback(()=>{comment.likedByMe=old;comment.likes=oldLikes},'تعذر حفظ التفاعل مع التعليق.'))return;render()});
  const cancel=layer.querySelector('[data-sheet-reply-cancel]');if(cancel)cancel.onclick=()=>{replyId=null;render();const field=layer.querySelector('[data-sheet-input]');if(field)field.focus()};
  const form=layer.querySelector('.comment-sheet-form');if(form)form.onsubmit=event=>{
   event.preventDefault();const field=layer.querySelector('[data-sheet-input]'),value=String(field&&field.value||'').trim();if(!value)return;
   const parent=replyId?findCommentById(getList(),replyId):null;if(replyId&&!parent){replyId=null;toast('تعذر العثور على التعليق الأصلي.');render();return}
   const current=getList(),limit=isPost?500:300;if(!parent&&current.length>=limit){toast('وصل المنشور إلى الحد الأقصى للتعليقات.');return}
   if(parent&&(parent.replies||[]).length>=100){toast('وصل هذا التعليق إلى الحد الأقصى للردود (100).');return}
   const item={id:String(Date.now())+'-'+String(Math.random()).slice(2,7),u:0,t:value.slice(0,500),likes:0,replies:[],createdAt:Date.now()};
   if(parent){item.replyToId=parent.id;item.replyToName=String(U(parent.u).n||'مستخدم');const previous=Array.isArray(parent.replies)?parent.replies.slice():[];parent.replies=previous.concat([item]);if(!persistOrRollback(()=>{parent.replies=previous},'تعذر حفظ الرد؛ لم يُضف إلى التعليق.'))return}
   else{current.push(item);if(!persistOrRollback(()=>{const index=current.indexOf(item);if(index>=0)current.splice(index,1)},'تعذر حفظ التعليق؛ لم يُضف إلى المنشور.'))return}
   replyId=null;render();const scroller=layer.querySelector('.comment-sheet-scroll');if(scroller)scroller.scrollTop=scroller.scrollHeight;
  };
 };
 render();
}
function openPostComments(id,replyToId=null){openSocialComments('post',id,replyToId)}
function openReelComments(id){openSocialComments('reel',id)}

function syncReelPlaybackButton(video){
 const button=video&&video.closest('.reel-card')?.querySelector('[data-reel-toggle-play]');if(!button)return;
 const playing=!video.paused;button.classList.toggle('on',playing);button.setAttribute('aria-label',playing?'إيقاف المقطع مؤقتاً':'تشغيل المقطع');
 const icon=button.querySelector('span'),label=button.querySelector('small');if(icon)icon.textContent=playing?'Ⅱ':'▶';if(label)label.textContent=playing?'إيقاف':'تشغيل';
}
function toggleReelPlayback(id){
 const card=Array.from(document.querySelectorAll('.reel-card')).find(node=>String(node.dataset.reel)===String(id));const video=card&&card.querySelector('video[data-reel-video]');if(!video)return;
 if(video.paused){video.dataset.userPaused='false';const task=video.play();if(task&&typeof task.catch==='function')task.catch(()=>toast('تعذر تشغيل المقطع؛ حاول لمسه مرة أخرى.'))}
 else{video.dataset.userPaused='true';video.pause()}
 syncReelPlaybackButton(video);
}
function setReelMuted(id,muted){
 const card=Array.from(document.querySelectorAll('.reel-card')).find(node=>String(node.dataset.reel)===String(id));
 if(!card)return;
 const video=card.querySelector('video[data-reel-video]');
 if(video){video.muted=!!muted;video.volume=muted?0:1}
 const button=card.querySelector('[data-reel-mute]');
 if(button){button.classList.toggle('on',!muted);button.setAttribute('aria-label',muted?'تشغيل الصوت':'كتم الصوت');button.querySelector('span').textContent=muted?'◖':'♪';button.querySelector('small').textContent=muted?'الصوت':'كتم'}
}
function installReelPlayback(){
 if(typeof document==='undefined'||typeof document.getElementById!=='function'||typeof document.querySelectorAll!=='function')return;
 const feed=document.getElementById('reels-feed');
 if(!feed)return;
 if(window._reelObserver)window._reelObserver.disconnect();
 const videos=feed.querySelectorAll('video[data-reel-video]');
 if(typeof IntersectionObserver!=='function'){videos.forEach(video=>video.play().catch(()=>{}));return}
 const observer=new IntersectionObserver(entries=>{
  entries.forEach(entry=>{
   const video=entry.target;
   if(entry.isIntersecting&&entry.intersectionRatio>=.72){
    if(video.dataset.userPaused!=='true'){const task=video.play();if(task&&typeof task.catch==='function')task.catch(()=>{})}else video.pause();
   }else{
    try{video.pause()}catch(error){}
   }
  });
 },{root:feed,threshold:[0,.25,.72,1]});
 videos.forEach(video=>{
  observer.observe(video);
  video.addEventListener('play',()=>syncReelPlaybackButton(video));
  video.addEventListener('pause',()=>syncReelPlaybackButton(video));
  video.addEventListener('timeupdate',()=>{
   const line=video.closest('.reel-card')?.querySelector('.reel-progress i');
   if(line&&video.duration>0)line.style.width=(Math.max(0,Math.min(1,video.currentTime/video.duration))*100)+'%';
  });
  video.addEventListener('ended',()=>{
   const card=video.closest('.reel-card'),next=card&&card.nextElementSibling;
   if(next&&next.classList.contains('reel-card'))next.scrollIntoView({behavior:'smooth',block:'start'});
  });
 });
 window._reelObserver=observer;
}
function handleFeatureClick(event){
 const target=event.target;
 const topButton=target.closest('#brandbar button[data-t]');
 if(topButton){
  const tab=topButton.dataset.t;
  if(tab==='search'){event.preventDefault();event.stopImmediatePropagation();openInstantSearch();return}
  if(tab==='notifs'){event.preventDefault();event.stopImmediatePropagation();go('notifs',{root:true});return}
 }
 const close=target.closest('[data-feature-close-button]');
 if(close){event.preventDefault();event.stopImmediatePropagation();closeFeatureLayer();return}
 const marketSeller=target.closest('[data-seller]');
 if(marketSeller){event.preventDefault();event.stopImmediatePropagation();openSellerChat(marketSeller.dataset.seller);return}
 const marketCard=target.closest('[data-market-item]');
 if(marketCard&&!target.closest('button,input,a,select,textarea')){
  event.preventDefault();event.stopImmediatePropagation();openMarketDetails(marketCard.dataset.marketItem);return;
 }
 const detailSave=target.closest('[data-market-detail-save]');
 if(detailSave){event.preventDefault();event.stopImmediatePropagation();const didSave=saveMarketItem(detailSave.dataset.marketDetailSave);detailSave.textContent=didSave?'✓ تم الحفظ':'حفظ الإعلان';return}
 const detailMessage=target.closest('[data-market-detail-message]');
 if(detailMessage){event.preventDefault();event.stopImmediatePropagation();closeFeatureLayer();openSellerChat(detailMessage.dataset.marketDetailMessage);return}
 const profileFromMarket=target.closest('[data-market-seller-profile]');
 if(profileFromMarket){event.preventDefault();event.stopImmediatePropagation();closeFeatureLayer();openUserProfile(profileFromMarket.dataset.marketSellerProfile);return}
 const detailClose=target.closest('[data-feature-close]');
 if(detailClose){event.preventDefault();event.stopImmediatePropagation();closeFeatureLayer();return}
 const reelExit=target.closest('[data-reels-exit]');
 if(reelExit){event.preventDefault();event.stopImmediatePropagation();go('home',{root:true});return}
 const reelComments=target.closest('[data-reel-open-comments]');
 if(reelComments){event.preventDefault();event.stopImmediatePropagation();openReelComments(reelComments.dataset.reelOpenComments);return}
 const reelSave=target.closest('[data-reel-save]');if(reelSave){event.preventDefault();event.stopImmediatePropagation();const id=String(reelSave.dataset.reelSave),was=(S.savedReels||[]).includes(id),old=(S.savedReels||[]).slice(),oldCount=Number(S.reelSaveCounts&&S.reelSaveCounts[id])||0;S.savedReels=was?old.filter(value=>value!==id):old.concat([id]);S.reelSaveCounts=S.reelSaveCounts||{};S.reelSaveCounts[id]=Math.max(0,oldCount+(was?-1:1));if(!persistOrRollback(()=>{S.savedReels=old;S.reelSaveCounts[id]=oldCount},'تعذر حفظ المقطع.'))return;reelSave.classList.toggle('on',!was);reelSave.setAttribute('aria-pressed',String(!was));const n=reelSave.querySelector('.reel-action-count');if(n)n.textContent=String(S.reelSaveCounts[id]);return}
 const reelCaptionMore=target.closest('[data-reel-caption-more]');if(reelCaptionMore){event.preventDefault();event.stopImmediatePropagation();const caption=reelCaptionMore.closest('.reel-card')?.querySelector('.reel-caption');if(caption){const open=caption.classList.toggle('is-expanded');reelCaptionMore.setAttribute('aria-expanded',String(open));reelCaptionMore.textContent=open?'... أقل':'... المزيد'}return}
 const reelPlayback=target.closest('[data-reel-toggle-play]');
 if(reelPlayback){event.preventDefault();event.stopImmediatePropagation();toggleReelPlayback(reelPlayback.dataset.reelTogglePlay);return}
 const reelMute=target.closest('[data-reel-mute]');
 if(reelMute){event.preventDefault();event.stopImmediatePropagation();const id=reelMute.dataset.reelMute;const card=document.querySelector('.reel-card[data-reel="'+CSS.escape(String(id))+'"]');const video=card&&card.querySelector('video[data-reel-video]');if(video)setReelMuted(id,!video.muted);return}
 const reelFollow=target.closest('[data-reel-follow]');
 if(reelFollow){event.preventDefault();event.stopImmediatePropagation();const id=Number(reelFollow.dataset.reelFollow);S.following=Array.isArray(S.following)?S.following:[];const on=S.following.includes(id);S.following=on?S.following.filter(x=>x!==id):S.following.concat([id]);if(save())draw();return}
 const share=target.closest('article.post-card [data-a="sh"]');
 if(share){event.preventDefault();event.stopImmediatePropagation();const p=find(share);if(p)openShareSheet(p);return}
 const reelShare=target.closest('[data-reel-share]');
 if(reelShare){event.preventDefault();event.stopImmediatePropagation();const item=(window._currentReelItems||[]).find(value=>String(value.id)===String(reelShare.dataset.reelShare));if(item)openShareSheet({t:item.t,img:item.img,video:item.video,u:item.u,reelId:String(item.id)});return}
 const shareTimeline=target.closest('[data-share-timeline]');
 if(shareTimeline){
  event.preventDefault();event.stopImmediatePropagation();
  const layer=document.getElementById('alkhiyam-feature-layer'),payload=layer&&layer._sharePayload||{};
  const entry={id:S.nid++,u:0,t:String(payload.t||'').slice(0,2000),i:0,img:payload.img||'',imgs:payload.img?[payload.img]:[],media:payload.video?[{type:'video',src:payload.video}]:[],rx:{},my:null,c:[],sh:0,ts:'الآن',createdAt:Date.now(),audience:S.privacy.defaultAudience||'عام'};
  const reelId=payload.reelId==null?null:String(payload.reelId),oldShares=reelId?(Number(S.reelShareCounts&&S.reelShareCounts[reelId])||0):0;
  if(reelId){S.reelShareCounts=S.reelShareCounts||{};S.reelShareCounts[reelId]=oldShares+1;entry.sharedReelId=reelId}
  S.posts.unshift(entry);
  if(!save()){S.posts.shift();S.nid--;if(reelId)S.reelShareCounts[reelId]=oldShares;toast('تعذر حفظ المشاركة محلياً');return}
  closeFeatureLayer();go('home',{root:true});toast('تمت المشاركة على يومياتك في هذا الهاتف');return;
 }
 const shareMessage=target.closest('[data-share-message]');
 if(shareMessage){
  event.preventDefault();event.stopImmediatePropagation();
  if(!S.privacy.allowMessages){toast('الرسائل مغلقة من إعدادات الخصوصية');return}
  const layer=document.getElementById('alkhiyam-feature-layer'),payload=layer&&layer._sharePayload||{},select=layer&&layer.querySelector('#share-friend');
  const id=Number(select&&select.value)||1;
  S.chats[id]=Array.isArray(S.chats[id])?S.chats[id]:[];
  const message={id:String(Date.now()),f:0,t:'مشاركة من الخيام: '+String(payload.t||'').slice(0,500),ts:Date.now()};
  S.chats[id].push(message);
  if(!save()){S.chats[id].pop();toast('تعذر حفظ الرسالة محلياً');return}
  closeFeatureLayer();S.chat=id;S.chatOpen=true;go('chat',{openThread:true});toast('حُفظت المشاركة في المحادثة على هذا الهاتف');return;
 }
 const searchUser=target.closest('[data-search-user]');
 if(searchUser){event.preventDefault();event.stopImmediatePropagation();const id=Number(searchUser.dataset.searchUser);closeFeatureLayer();openUserProfile(id);return}
 const searchProduct=target.closest('[data-search-product]');
 if(searchProduct){event.preventDefault();event.stopImmediatePropagation();const id=searchProduct.dataset.searchProduct;closeFeatureLayer();openMarketDetails(id);return}
 const searchPost=target.closest('[data-search-post]');
 if(searchPost){event.preventDefault();event.stopImmediatePropagation();const id=searchPost.dataset.searchPost;closeFeatureLayer();go('home',{root:true});window.setTimeout(()=>{const card=Array.from(document.querySelectorAll('article.post-card')).find(node=>String(node.dataset.p)===String(id));if(card)card.scrollIntoView({behavior:'smooth',block:'start'})},160);return}
}
document.addEventListener('click',handleFeatureClick,true);
/* من استهلاك النقرة الناتجة عن الضغط المطوّل حتى لا يُسجَّل إعجاب عرضي */
document.addEventListener('click',event=>{
 if(window._longPressConsumed&&event.target.closest&&event.target.closest('.like-action')){
  window._longPressConsumed=false;event.preventDefault();event.stopImmediatePropagation();
 }
},true);
document.addEventListener('click',event=>{
 if(event.target.closest('#ms')&&window._sellerReplyActiveId){
  const sellerId=Number(window._sellerReplyActiveId);
  window.setTimeout(()=>{
   const messages=S.chats&&S.chats[sellerId];
   const last=Array.isArray(messages)?messages[messages.length-1]:null;
   if(!last||last.f||last.simulatedReply)return;
   last.simulatedReply=true;
   messages.push({id:String(Date.now()),f:1,t:'مرحباً! هذا رد تجريبي من البائع في نسخة الخيام المحلية. يمكنك متابعة المحادثة هنا.',ts:Date.now(),simulated:true});
   if(save()&&S.tab==='chat'&&S.chatOpen&&Number(S.chat)===sellerId)draw();
  },900);
 }
},true);
/* بديل مرئي لأي صورة لا تُحمَّل (يُحافظ على اتساق الواجهة) */
document.addEventListener('error',event=>{
 const t=event.target;
 if(t&&t.tagName==='IMG'&&!t.dataset.fbk&&!t.closest('.av')){t.dataset.fbk='1';t.src='assets/demo/fallback.webp';}
},true);
window.addEventListener('load',()=>{if(S.tab==='reels')installReelPlayback()});

syncAppLanguage();theme();draw();
window.addEventListener('languagechange',()=>{if(S.language==='auto'){syncAppLanguage();draw()}});
const launchScreen=$('#launch-splash');
if(launchScreen){
 let launchDismissed=false;
 const enterApp=()=>{if(launchDismissed)return;launchDismissed=true;launchScreen.classList.add('is-hiding');window.setTimeout(()=>launchScreen.remove(),420)};
 launchScreen.addEventListener('click',enterApp,{passive:true});
 launchScreen.addEventListener('keydown',event=>{if(event.key==='Enter'||event.key===' '){event.preventDefault();enterApp()}});
 window.setTimeout(enterApp,4500);
}
hideNativeSplashNow();
installAppBackHandler();
const legacyComposerAction=$('#fab');if(legacyComposerAction){legacyComposerAction.style.display='none';legacyComposerAction.onclick=()=>setComposer(true)}


})();
