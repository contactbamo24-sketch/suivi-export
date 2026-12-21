/* SDO Export – QR big bags · version de test
   Autonome, hors ligne, données sur l'appareil (localStorage).
   QR générés par qrcode.js (MIT © Kazuhiko Arase). */
(function () {
'use strict';

/* ---------- i18n ---------- */
var I18N = {
  fr: {
    hello:'Bonjour', tagline:'Chaque big bag PET identifié, tracé et prêt à expédier.', tagline_s:'Traçabilité des big bags PET',
    offline:'Hors ligne · données sur cette tablette', who:'Qui êtes-vous ?', pin:'Entrez votre code PIN', pin_sub:'Code personnel à 4 chiffres',
    greet:'Bonjour', sync:'Synchronisé', prod_today:'Produit aujourd\'hui', to_validate_k:'À valider', open_cont_k:'Conteneurs ouverts', see_all:'Tout voir',
    auto:'Auto', manual:'Manuel', shift_post:'Équipe / poste', photos:'Photos', ph_client:'Visible client', ph_int:'Interne', ph_add:'Ajouter', save_draft:'Enregistrer en brouillon',
    loaded:'chargés', bags_left:'big bags restants', loading_title:'Fiche de chargement', scan_bag:'Scanner un big bag', sheet_attached:'Fiche d\'analyse jointe', edit:'Modifier',
    all_ok:'Tous les critères sont respectés', compliant:'CONFORME', noncompliant:'NON CONFORME', material:'Matière',
    set_company_sub:'adresse de l\'usine', set_label:'Modèle d\'étiquette', set_label_sub:'A4 · 1 ou 2 par feuille', set_products:'Produits et couleurs', set_products_sub:'produits, une couleur chacun',
    set_grp_company:'Entreprise', set_grp_team:'Équipe', set_grp_system:'Système', set_users_sub:'Admin, chefs, secrétariat, labo', set_rights:'Droits', set_rights_sub:'Cases à cocher par rôle',
    set_fields:'Champs de la fiche big bag', set_fields_sub:'Affichés, obligatoires, étiquette, QR', set_cont_sub:'22 ou 44 big bags · lot = conteneur', set_lang:'Langues', set_sync:'Synchronisation', set_sync_sub:'Dernière : aujourd\'hui',
    scan_me:'SCAN ME', scan_hint_lbl:'Scan the QR code for product information', product_sheet:'Fiche produit',
    inprog_s:'En cours', opened_at:'ouvert à', published_s:'Publié',
    enter:'Entrer', wrongpin:'Code PIN incorrect', logout:'Déconnexion',
    nav_home:'Accueil', nav_new:'Nouveau big bag', nav_bags:'Big bags', nav_analyses:'Analyses', nav_containers:'Conteneurs', nav_settings:'Paramètres',
    dash:'Tableau de bord', today:'Big bags aujourd\'hui', month:'Ce mois', inprog:'Conteneurs en cours', tovalidate:'Fiches à valider',
    search:'Rechercher un n°, un produit, un conteneur…', recent:'Derniers big bags',
    no_bags:'Aucun big bag pour le moment. Touchez « Nouveau big bag ».',
    newbag:'Nouveau big bag', product:'Produit', weight:'Poids net (kg)', save:'Enregistrer', saveprint:'Enregistrer et imprimer',
    bag_saved:'Big bag enregistré · QR créé', preview:'Aperçu de l\'étiquette', bagno:'Big bag n°', net:'Poids net', date:'Date', autofields:'N°, date et équipe remplis automatiquement',
    status_stock:'En stock', status_reserved:'Réservé conteneur', status_shipped:'Expédié', status_cancelled:'Annulé',
    print:'Imprimer l\'étiquette', open_client:'Voir la page client', cancel_bag:'Annuler ce big bag', cancel_q:'Annuler ce big bag ? Il restera dans l\'historique.',
    detail:'Fiche du big bag', lot:'Lot', container:'Conteneur', operator:'Opérateur', scan_hint:'Scannez ce QR avec un téléphone',
    analyses:'Fiches d\'analyse', new_sheet:'Nouvelle fiche', param:'Paramètre', value:'Valeur', threshold:'Seuil', result:'Résultat',
    conform:'Conforme', nonconform:'Non conforme', global:'Résultat global', validate:'Valider et publier', validated:'Validée · publiée',
    protect:'Protéger par code', code_access:'Code d\'accès', version:'Version', sheet_saved:'Fiche enregistrée',
    iv:'IV (viscosité intrinsèque)', hu:'Humidité', de:'Densité apparente', co:'Contamination (PVC)',
    containers:'Conteneurs', newcont:'Nouveau conteneur', cont_no:'N° de conteneur', capacity:'Capacité', openc:'Ouvrir le conteneur',
    loading_sheet:'Chaque big bag chargé est coché', add_bag:'Ajouter / scanner un big bag', scan_cam:'Scanner (caméra)',
    pick_bag:'Choisir un big bag en stock', nostock:'Aucun big bag en stock à charger.', already_in:'Déjà dans ce conteneur',
    gen_pdf:'Générer le PDF', share:'Partager', close_cont:'Clôturer', closed:'Clôturé', reopen:'Rouvrir',
    close_q:'Clôturer le conteneur ? Les big bags passent en « Expédié ».', total:'Poids total', left:'Reste', complete:'Complet',
    settings:'Paramètres', s_company:'Entreprise', s_products:'Produits', s_users:'Utilisateurs', s_data:'Données',
    company_name:'Nom de l\'entreprise', prefix:'Préfixe des n°', address:'Adresse', pdflang:'Langue de la page client / PDF',
    add_product:'Ajouter un produit', add_user:'Ajouter un utilisateur', role:'Rôle', name:'Nom', shift:'Équipe',
    export_data:'Exporter une sauvegarde', import_data:'Restaurer une sauvegarde', reset:'Réinitialiser (tout effacer)',
    reset_q:'Effacer toutes les données et repartir des exemples ?', saved:'Enregistré', del:'Supprimer', back:'Retour',
    client_verified:'Big bag tracé · données du QR', analysis_sheet:'Fiche d\'analyse', protected_msg:'Cette fiche est protégée. Saisissez le code d\'accès.',
    open:'Ouvrir', download_pdf:'Imprimer / enregistrer en PDF', no_analysis:'Aucune fiche d\'analyse publiée pour ce produit.',
    roles:{admin:'Administrateur', prod:'Chef de production', sec:'Secrétaire', lab:'Chef de laboratoire'},
    install:'Installer l\'application', instock_n:'en stock'
  },
  en: {
    hello:'Welcome', tagline:'Every PET big bag identified, traced and ready to ship.', tagline_s:'PET big bag traceability',
    offline:'Offline · data on this tablet', who:'Who are you?', pin:'Enter your PIN', pin_sub:'Personal 4-digit code',
    greet:'Hello', sync:'Synced', prod_today:'Produced today', to_validate_k:'To validate', open_cont_k:'Open containers', see_all:'See all',
    auto:'Auto', manual:'Manual', shift_post:'Team / shift', photos:'Photos', ph_client:'Client-visible', ph_int:'Internal', ph_add:'Add', save_draft:'Save as draft',
    loaded:'loaded', bags_left:'big bags left', loading_title:'Loading sheet', scan_bag:'Scan a big bag', sheet_attached:'Analysis sheet attached', edit:'Edit',
    all_ok:'All criteria are met', compliant:'COMPLIANT', noncompliant:'NON COMPLIANT', material:'Material',
    set_company_sub:'factory address', set_label:'Label template', set_label_sub:'A4 · 1 or 2 per sheet', set_products:'Products & colours', set_products_sub:'products, one colour each',
    set_grp_company:'Company', set_grp_team:'Team', set_grp_system:'System', set_users_sub:'Admin, managers, office, lab', set_rights:'Rights', set_rights_sub:'Checkboxes per role',
    set_fields:'Big bag sheet fields', set_fields_sub:'Shown, required, label, QR', set_cont_sub:'22 or 44 big bags · lot = container', set_lang:'Languages', set_sync:'Synchronisation', set_sync_sub:'Last: today',
    scan_me:'SCAN ME', scan_hint_lbl:'Scan the QR code for product information', product_sheet:'Product sheet',
    inprog_s:'Open', opened_at:'opened at', published_s:'Published',
    enter:'Sign in', wrongpin:'Wrong PIN', logout:'Sign out',
    nav_home:'Home', nav_new:'New big bag', nav_bags:'Big bags', nav_analyses:'Analyses', nav_containers:'Containers', nav_settings:'Settings',
    dash:'Dashboard', today:'Big bags today', month:'This month', inprog:'Open containers', tovalidate:'Sheets to validate',
    search:'Search a number, product, container…', recent:'Latest big bags',
    no_bags:'No big bag yet. Tap “New big bag”.',
    newbag:'New big bag', product:'Product', weight:'Net weight (kg)', save:'Save', saveprint:'Save and print',
    bag_saved:'Big bag saved · QR created', preview:'Label preview', bagno:'Big bag No.', net:'Net weight', date:'Date', autofields:'Number, date and shift filled automatically',
    status_stock:'In stock', status_reserved:'Reserved', status_shipped:'Shipped', status_cancelled:'Cancelled',
    print:'Print label', open_client:'View client page', cancel_bag:'Cancel this big bag', cancel_q:'Cancel this big bag? It stays in history.',
    detail:'Big bag details', lot:'Lot', container:'Container', operator:'Operator', scan_hint:'Scan this QR with any phone',
    analyses:'Analysis sheets', new_sheet:'New sheet', param:'Parameter', value:'Value', threshold:'Spec', result:'Result',
    conform:'Compliant', nonconform:'Non compliant', global:'Overall result', validate:'Validate and publish', validated:'Validated · published',
    protect:'Protect with code', code_access:'Access code', version:'Version', sheet_saved:'Sheet saved',
    iv:'IV (intrinsic viscosity)', hu:'Moisture', de:'Bulk density', co:'Contamination (PVC)',
    containers:'Containers', newcont:'New container', cont_no:'Container No.', capacity:'Capacity', openc:'Open container',
    loading_sheet:'Each loaded big bag is ticked', add_bag:'Add / scan a big bag', scan_cam:'Scan (camera)',
    pick_bag:'Pick a big bag in stock', nostock:'No big bag in stock to load.', already_in:'Already in this container',
    gen_pdf:'Generate PDF', share:'Share', close_cont:'Close', closed:'Closed', reopen:'Reopen',
    close_q:'Close the container? Big bags become “Shipped”.', total:'Total weight', left:'Left', complete:'Complete',
    settings:'Settings', s_company:'Company', s_products:'Products', s_users:'Users', s_data:'Data',
    company_name:'Company name', prefix:'Number prefix', address:'Address', pdflang:'Client page / PDF language',
    add_product:'Add a product', add_user:'Add a user', role:'Role', name:'Name', shift:'Shift',
    export_data:'Export a backup', import_data:'Restore a backup', reset:'Reset (erase everything)',
    reset_q:'Erase all data and start from the samples?', saved:'Saved', del:'Delete', back:'Back',
    client_verified:'Traced big bag · data from the QR', analysis_sheet:'Analysis sheet', protected_msg:'This sheet is protected. Enter the access code.',
    open:'Open', download_pdf:'Print / save as PDF', no_analysis:'No analysis sheet published for this product.',
    roles:{admin:'Administrator', prod:'Production manager', sec:'Secretary', lab:'Lab manager'},
    install:'Install the app', instock_n:'in stock'
  },
  ar: {
    hello:'مرحبا', tagline:'كل كيس PET معرَّف ومتتبَّع وجاهز للشحن.',
    offline:'يعمل بدون إنترنت · البيانات على الجهاز', who:'من أنت؟', pin:'أدخل الرمز السري',
    enter:'دخول', wrongpin:'رمز غير صحيح', logout:'خروج',
    nav_home:'الرئيسية', nav_new:'كيس جديد', nav_bags:'الأكياس', nav_analyses:'التحاليل', nav_containers:'الحاويات', nav_settings:'الإعدادات',
    dash:'لوحة القيادة', today:'أكياس اليوم', month:'هذا الشهر', inprog:'حاويات قيد العمل', tovalidate:'بطاقات للمصادقة',
    search:'ابحث برقم أو منتج أو حاوية…', recent:'آخر الأكياس',
    no_bags:'لا يوجد كيس بعد. اضغط «كيس جديد».',
    newbag:'كيس جديد', product:'المنتج', weight:'الوزن الصافي (كغ)', save:'حفظ', saveprint:'حفظ وطباعة',
    bag_saved:'تم حفظ الكيس · أُنشئ رمز QR', preview:'معاينة البطاقة', bagno:'رقم الكيس', net:'الوزن الصافي', date:'التاريخ', autofields:'الرقم والتاريخ والفرقة تُملأ تلقائياً',
    status_stock:'في المخزون', status_reserved:'محجوز لحاوية', status_shipped:'مُرسل', status_cancelled:'ملغى',
    print:'طباعة البطاقة', open_client:'صفحة العميل', cancel_bag:'إلغاء هذا الكيس', cancel_q:'إلغاء هذا الكيس؟ سيبقى في السجل.',
    detail:'بطاقة الكيس', lot:'الدفعة', container:'الحاوية', operator:'العامل', scan_hint:'امسح رمز QR بأي هاتف',
    analyses:'بطاقات التحليل', new_sheet:'بطاقة جديدة', param:'المعيار', value:'القيمة', threshold:'الحد', result:'النتيجة',
    conform:'مطابق', nonconform:'غير مطابق', global:'النتيجة العامة', validate:'مصادقة ونشر', validated:'مصادق · منشور',
    protect:'حماية برمز', code_access:'رمز الدخول', version:'الإصدار', sheet_saved:'تم حفظ البطاقة',
    iv:'اللزوجة الذاتية (IV)', hu:'الرطوبة', de:'الكثافة الظاهرية', co:'التلوث (PVC)',
    containers:'الحاويات', newcont:'حاوية جديدة', cont_no:'رقم الحاوية', capacity:'السعة', openc:'فتح الحاوية',
    loading_sheet:'كل كيس محمَّل يُؤشَّر عليه', add_bag:'إضافة / مسح كيس', scan_cam:'مسح (كاميرا)',
    pick_bag:'اختر كيساً من المخزون', nostock:'لا يوجد كيس في المخزون للتحميل.', already_in:'موجود في هذه الحاوية',
    gen_pdf:'إنشاء PDF', share:'مشاركة', close_cont:'إغلاق', closed:'مغلق', reopen:'إعادة فتح',
    close_q:'إغلاق الحاوية؟ تصبح الأكياس «مُرسلة».', total:'الوزن الإجمالي', left:'المتبقي', complete:'مكتمل',
    settings:'الإعدادات', s_company:'الشركة', s_products:'المنتجات', s_users:'المستخدمون', s_data:'البيانات',
    company_name:'اسم الشركة', prefix:'بادئة الأرقام', address:'العنوان', pdflang:'لغة صفحة العميل / PDF',
    add_product:'إضافة منتج', add_user:'إضافة مستخدم', role:'الدور', name:'الاسم', shift:'الفرقة',
    export_data:'تصدير نسخة احتياطية', import_data:'استعادة نسخة', reset:'إعادة ضبط (مسح الكل)',
    reset_q:'مسح كل البيانات والبدء من الأمثلة؟', saved:'تم الحفظ', del:'حذف', back:'رجوع',
    client_verified:'كيس متتبَّع · بيانات من QR', analysis_sheet:'بطاقة التحليل', protected_msg:'هذه البطاقة محمية. أدخل رمز الدخول.',
    open:'فتح', download_pdf:'طباعة / حفظ PDF', no_analysis:'لا توجد بطاقة تحليل منشورة لهذا المنتج.',
    roles:{admin:'المدير', prod:'رئيس الإنتاج', sec:'السكرتير', lab:'رئيس المخبر'},
    install:'تثبيت التطبيق', instock_n:'في المخزون'
  },
  es: {
    hello:'Hola', tagline:'Cada big bag de PET identificado, trazado y listo para enviar.',
    offline:'Funciona sin Internet · datos en el dispositivo', who:'¿Quién es usted?', pin:'Introduzca su PIN',
    enter:'Entrar', wrongpin:'PIN incorrecto', logout:'Salir',
    nav_home:'Inicio', nav_new:'Nuevo big bag', nav_bags:'Big bags', nav_analyses:'Análisis', nav_containers:'Contenedores', nav_settings:'Ajustes',
    dash:'Panel', today:'Big bags hoy', month:'Este mes', inprog:'Contenedores abiertos', tovalidate:'Fichas por validar',
    search:'Buscar número, producto, contenedor…', recent:'Últimos big bags',
    no_bags:'Aún no hay big bag. Toque «Nuevo big bag».',
    newbag:'Nuevo big bag', product:'Producto', weight:'Peso neto (kg)', save:'Guardar', saveprint:'Guardar e imprimir',
    bag_saved:'Big bag guardado · QR creado', preview:'Vista de la etiqueta', bagno:'Big bag N.º', net:'Peso neto', date:'Fecha', autofields:'Número, fecha y turno automáticos',
    status_stock:'En stock', status_reserved:'Reservado', status_shipped:'Enviado', status_cancelled:'Anulado',
    print:'Imprimir etiqueta', open_client:'Ver página de cliente', cancel_bag:'Anular este big bag', cancel_q:'¿Anular este big bag? Queda en el historial.',
    detail:'Ficha del big bag', lot:'Lote', container:'Contenedor', operator:'Operario', scan_hint:'Escanee este QR con un teléfono',
    analyses:'Fichas de análisis', new_sheet:'Nueva ficha', param:'Parámetro', value:'Valor', threshold:'Límite', result:'Resultado',
    conform:'Conforme', nonconform:'No conforme', global:'Resultado global', validate:'Validar y publicar', validated:'Validada · publicada',
    protect:'Proteger con código', code_access:'Código de acceso', version:'Versión', sheet_saved:'Ficha guardada',
    iv:'IV (viscosidad intrínseca)', hu:'Humedad', de:'Densidad aparente', co:'Contaminación (PVC)',
    containers:'Contenedores', newcont:'Nuevo contenedor', cont_no:'N.º de contenedor', capacity:'Capacidad', openc:'Abrir contenedor',
    loading_sheet:'Cada big bag cargado se marca', add_bag:'Añadir / escanear un big bag', scan_cam:'Escanear (cámara)',
    pick_bag:'Elegir un big bag en stock', nostock:'No hay big bag en stock para cargar.', already_in:'Ya está en este contenedor',
    gen_pdf:'Generar PDF', share:'Compartir', close_cont:'Cerrar', closed:'Cerrado', reopen:'Reabrir',
    close_q:'¿Cerrar el contenedor? Los big bags pasan a «Enviado».', total:'Peso total', left:'Faltan', complete:'Completo',
    settings:'Ajustes', s_company:'Empresa', s_products:'Productos', s_users:'Usuarios', s_data:'Datos',
    company_name:'Nombre de la empresa', prefix:'Prefijo de números', address:'Dirección', pdflang:'Idioma página cliente / PDF',
    add_product:'Añadir producto', add_user:'Añadir usuario', role:'Rol', name:'Nombre', shift:'Turno',
    export_data:'Exportar copia', import_data:'Restaurar copia', reset:'Restablecer (borrar todo)',
    reset_q:'¿Borrar todos los datos y empezar desde los ejemplos?', saved:'Guardado', del:'Eliminar', back:'Volver',
    client_verified:'Big bag trazado · datos del QR', analysis_sheet:'Ficha de análisis', protected_msg:'Esta ficha está protegida. Introduzca el código.',
    open:'Abrir', download_pdf:'Imprimir / guardar PDF', no_analysis:'No hay ficha de análisis publicada para este producto.',
    roles:{admin:'Administrador', prod:'Jefe de producción', sec:'Secretario', lab:'Jefe de laboratorio'},
    install:'Instalar la aplicación', instock_n:'en stock'
  },
  tr: {
    hello:'Merhaba', tagline:'Her PET big bag tanımlı, izlenebilir ve sevkiyata hazır.',
    offline:'İnternetsiz çalışır · veriler cihazda', who:'Siz kimsiniz?', pin:'PIN kodunuzu girin',
    enter:'Giriş', wrongpin:'Yanlış PIN', logout:'Çıkış',
    nav_home:'Ana sayfa', nav_new:'Yeni big bag', nav_bags:'Big bag\'ler', nav_analyses:'Analizler', nav_containers:'Konteynerler', nav_settings:'Ayarlar',
    dash:'Panel', today:'Bugünkü big bag', month:'Bu ay', inprog:'Açık konteynerler', tovalidate:'Onay bekleyen föyler',
    search:'Numara, ürün, konteyner ara…', recent:'Son big bag\'ler',
    no_bags:'Henüz big bag yok. “Yeni big bag”e dokunun.',
    newbag:'Yeni big bag', product:'Ürün', weight:'Net ağırlık (kg)', save:'Kaydet', saveprint:'Kaydet ve yazdır',
    bag_saved:'Big bag kaydedildi · QR oluşturuldu', preview:'Etiket önizleme', bagno:'Big bag No.', net:'Net ağırlık', date:'Tarih', autofields:'Numara, tarih ve vardiya otomatik',
    status_stock:'Stokta', status_reserved:'Ayrılmış', status_shipped:'Sevk edildi', status_cancelled:'İptal',
    print:'Etiketi yazdır', open_client:'Müşteri sayfası', cancel_bag:'Bu big bag\'i iptal et', cancel_q:'Bu big bag iptal edilsin mi? Geçmişte kalır.',
    detail:'Big bag kartı', lot:'Parti', container:'Konteyner', operator:'Operatör', scan_hint:'Bu QR\'ı bir telefonla okutun',
    analyses:'Analiz föyleri', new_sheet:'Yeni föy', param:'Parametre', value:'Değer', threshold:'Limit', result:'Sonuç',
    conform:'Uygun', nonconform:'Uygun değil', global:'Genel sonuç', validate:'Onayla ve yayınla', validated:'Onaylı · yayınlandı',
    protect:'Kodla koru', code_access:'Erişim kodu', version:'Sürüm', sheet_saved:'Föy kaydedildi',
    iv:'IV (içsel viskozite)', hu:'Nem', de:'Yığın yoğunluğu', co:'Kirlilik (PVC)',
    containers:'Konteynerler', newcont:'Yeni konteyner', cont_no:'Konteyner No.', capacity:'Kapasite', openc:'Konteyner aç',
    loading_sheet:'Yüklenen her big bag işaretlenir', add_bag:'Big bag ekle / okut', scan_cam:'Okut (kamera)',
    pick_bag:'Stoktan big bag seç', nostock:'Yüklenecek stokta big bag yok.', already_in:'Bu konteynerde zaten var',
    gen_pdf:'PDF oluştur', share:'Paylaş', close_cont:'Kapat', closed:'Kapalı', reopen:'Yeniden aç',
    close_q:'Konteyner kapatılsın mı? Big bag\'ler “Sevk edildi” olur.', total:'Toplam ağırlık', left:'Kalan', complete:'Tamam',
    settings:'Ayarlar', s_company:'Şirket', s_products:'Ürünler', s_users:'Kullanıcılar', s_data:'Veri',
    company_name:'Şirket adı', prefix:'Numara ön eki', address:'Adres', pdflang:'Müşteri sayfası / PDF dili',
    add_product:'Ürün ekle', add_user:'Kullanıcı ekle', role:'Rol', name:'Ad', shift:'Vardiya',
    export_data:'Yedek dışa aktar', import_data:'Yedek geri yükle', reset:'Sıfırla (her şeyi sil)',
    reset_q:'Tüm veriler silinip örneklerden mi başlansın?', saved:'Kaydedildi', del:'Sil', back:'Geri',
    client_verified:'İzlenebilir big bag · QR verisi', analysis_sheet:'Analiz föyü', protected_msg:'Bu föy korumalı. Erişim kodunu girin.',
    open:'Aç', download_pdf:'Yazdır / PDF kaydet', no_analysis:'Bu ürün için yayınlanmış analiz föyü yok.',
    roles:{admin:'Yönetici', prod:'Üretim şefi', sec:'Sekreter', lab:'Laboratuvar şefi'},
    install:'Uygulamayı yükle', instock_n:'stokta'
  }
};
var I18N_X = {
  fr:{ manual_no:'N° saisi à la main', dup_no:'Ce numéro existe déjà', no_needed:'Saisissez le n° du big bag', photo_added:'Photo ajoutée', photo_del:'Retirer', analysis_pdf:'Fiche d\'analyse', signed_as:'Connecté :' },
  en:{ manual_no:'Number typed by hand', dup_no:'This number already exists', no_needed:'Type the big bag number', photo_added:'Photo added', photo_del:'Remove', analysis_pdf:'Analysis sheet', signed_as:'Signed in:' },
  ar:{ manual_no:'رقم يدوي', dup_no:'هذا الرقم موجود مسبقا', no_needed:'أدخل رقم الكيس', photo_added:'تمت إضافة الصورة', photo_del:'حذف', analysis_pdf:'بطاقة التحليل', signed_as:'متصل:' },
  es:{ manual_no:'Número manual', dup_no:'Este número ya existe', no_needed:'Escriba el número del big bag', photo_added:'Foto añadida', photo_del:'Quitar', analysis_pdf:'Ficha de análisis', signed_as:'Conectado:' },
  tr:{ manual_no:'Elle girilen no', dup_no:'Bu numara zaten var', no_needed:'Big bag numarasını girin', photo_added:'Fotoğraf eklendi', photo_del:'Kaldır', analysis_pdf:'Analiz föyü', signed_as:'Giriş:' }
};
var I18N_Y = {
  fr:{ lbl_per_sheet:'Étiquettes par feuille A4', lbl_one:'1 grande étiquette', lbl_two:'2 étiquettes (économie)', lbl_second:'2ᵉ étiquette de la feuille', lbl_same:'Le même big bag (2 faces)', lbl_none:'Aucune (moitié vide)', lbl_batch:'Étiquettes à imprimer', lbl_batch_sub:'big bags pas encore imprimés · 2 par feuille', lbl_mark:'Marquer comme imprimées', lbl_cut:'Couper ici', more:'Afficher plus', admin_only:'Réservé à l\'administrateur', filter_bags:'Chercher un n° ou un produit', others:'autres : tapez pour chercher', printed:'Imprimée' },
  en:{ lbl_per_sheet:'Labels per A4 sheet', lbl_one:'1 large label', lbl_two:'2 labels (save paper)', lbl_second:'2nd label on the sheet', lbl_same:'Same big bag (2 sides)', lbl_none:'None (half blank)', lbl_batch:'Labels to print', lbl_batch_sub:'big bags not printed yet · 2 per sheet', lbl_mark:'Mark as printed', lbl_cut:'Cut here', more:'Show more', admin_only:'Administrator only', filter_bags:'Search a number or product', others:'more: type to search', printed:'Printed' },
  ar:{ lbl_per_sheet:'عدد البطاقات في ورقة A4', lbl_one:'بطاقة كبيرة واحدة', lbl_two:'بطاقتان (توفير)', lbl_second:'البطاقة الثانية', lbl_same:'نفس الكيس (وجهان)', lbl_none:'لا شيء', lbl_batch:'بطاقات للطباعة', lbl_batch_sub:'أكياس لم تُطبع بعد · 2 في الورقة', lbl_mark:'تحديد كمطبوعة', lbl_cut:'قص هنا', more:'عرض المزيد', admin_only:'للمسؤول فقط', filter_bags:'ابحث عن رقم أو منتج', others:'أخرى: اكتب للبحث', printed:'مطبوعة' },
  es:{ lbl_per_sheet:'Etiquetas por hoja A4', lbl_one:'1 etiqueta grande', lbl_two:'2 etiquetas (ahorro)', lbl_second:'2ª etiqueta de la hoja', lbl_same:'El mismo big bag (2 caras)', lbl_none:'Ninguna', lbl_batch:'Etiquetas por imprimir', lbl_batch_sub:'big bags sin imprimir · 2 por hoja', lbl_mark:'Marcar como impresas', lbl_cut:'Cortar aquí', more:'Ver más', admin_only:'Solo administrador', filter_bags:'Buscar un n.º o producto', others:'más: escriba para buscar', printed:'Impresa' },
  tr:{ lbl_per_sheet:'A4 sayfa başına etiket', lbl_one:'1 büyük etiket', lbl_two:'2 etiket (tasarruf)', lbl_second:'Sayfadaki 2. etiket', lbl_same:'Aynı big bag (2 yüz)', lbl_none:'Yok', lbl_batch:'Yazdırılacak etiketler', lbl_batch_sub:'henüz yazdırılmamış big bag · sayfada 2', lbl_mark:'Yazdırıldı olarak işaretle', lbl_cut:'Buradan kesin', more:'Daha fazla', admin_only:'Yalnızca yönetici', filter_bags:'No veya ürün ara', others:'diğer: aramak için yazın', printed:'Yazdırıldı' }
};
var I18N_Z={
 fr:{ lbl_which:'Étiquettes de cette feuille', lbl_pos:'Position sur la feuille', lbl_top:'Haut', lbl_bot:'Bas (feuille déjà entamée)', sel_mode:'Sélectionner pour imprimer', sel_print:'Imprimer la sélection', sel_cancel:'Annuler', next_s:'suivant', prev_s:'précédent' },
 en:{ lbl_which:'Labels on this sheet', lbl_pos:'Position on the sheet', lbl_top:'Top', lbl_bot:'Bottom (sheet already used)', sel_mode:'Select to print', sel_print:'Print selection', sel_cancel:'Cancel', next_s:'next', prev_s:'previous' },
 ar:{ lbl_which:'بطاقات هذه الورقة', lbl_pos:'المكان في الورقة', lbl_top:'أعلى', lbl_bot:'أسفل', sel_mode:'تحديد للطباعة', sel_print:'طباعة المحدد', sel_cancel:'إلغاء', next_s:'التالي', prev_s:'السابق' },
 es:{ lbl_which:'Etiquetas de esta hoja', lbl_pos:'Posición en la hoja', lbl_top:'Arriba', lbl_bot:'Abajo (hoja ya usada)', sel_mode:'Seleccionar para imprimir', sel_print:'Imprimir selección', sel_cancel:'Cancelar', next_s:'siguiente', prev_s:'anterior' },
 tr:{ lbl_which:'Bu sayfadaki etiketler', lbl_pos:'Sayfadaki konum', lbl_top:'Üst', lbl_bot:'Alt (kullanılmış sayfa)', sel_mode:'Yazdırmak için seç', sel_print:'Seçimi yazdır', sel_cancel:'İptal', next_s:'sonraki', prev_s:'önceki' }
};
Object.keys(I18N_Z).forEach(function(l){ Object.keys(I18N_Z[l]).forEach(function(k){ I18N[l][k]=I18N_Z[l][k]; }); });
Object.keys(I18N_Y).forEach(function(l){ Object.keys(I18N_Y[l]).forEach(function(k){ I18N[l][k]=I18N_Y[l][k]; }); });
Object.keys(I18N_X).forEach(function(l){ Object.keys(I18N_X[l]).forEach(function(k){ I18N[l][k]=I18N_X[l][k]; }); });
var RTL = { ar: true };

/* ---------- state ---------- */
var LS_DB = 'sdo_qr_db_v1', LS_LANG = 'sdo_qr_lang', LS_SESS = 'sdo_qr_sess';
var db, lang, session = null, deferredInstall = null;
function t(k){ return (I18N[lang] && I18N[lang][k] != null) ? I18N[lang][k] : I18N.fr[k]; }
function roleName(r){ var o = (I18N[lang]||I18N.fr).roles; return o[r] || r; }

function seed(){
  var TD = today(); var YR = new Date().getFullYear();
  return {
    settings:{ company:'SARL SDO Export', prefix:'BB', address:'Factory address · Algeria', pdfLang:'en' },
    products:[
      {id:'p1', name:'PET flakes clair', color:'#5CE1E6'},
      {id:'p2', name:'PET bleu clair', color:'#3DA5FF'},
      {id:'p3', name:'PET couleur', color:'#FF7A1A'},
      {id:'p4', name:'PET mix', color:'#9B5CFF'},
      {id:'p5', name:'Fines PET', color:'#8A94A6'}
    ],
    users:[
      {id:'u1', role:'admin', name:'Admin', pin:'1111', shift:''},
      {id:'u2', role:'prod', name:'Chef prod. matin', pin:'2222', shift:'Matin'},
      {id:'u3', role:'prod', name:'Chef prod. nuit', pin:'3333', shift:'Nuit'},
      {id:'u4', role:'sec', name:'Secrétariat', pin:'4444', shift:''},
      {id:'u5', role:'lab', name:'Laboratoire', pin:'5555', shift:''}
    ],
    counters:{ bag:1248, cont:7 },
    bags:[
      {id:'b1', no:'BB-'+YR+'-01248', productId:'p2', weightKg:1120, date:TD, time:fmtDate(TD)+' 08:42', operator:'Équipe B', status:'stock', containerId:null},
      {id:'b2', no:'BB-'+YR+'-01247', productId:'p3', weightKg:1085, date:TD, time:fmtDate(TD)+' 08:15', operator:'Équipe B', status:'stock', containerId:null},
      {id:'b3', no:'BB-'+YR+'-01240', productId:'p2', weightKg:1100, date:TD, time:fmtDate(TD)+' 07:40', operator:'Équipe B', status:'reserved', containerId:'c1'},
      {id:'b4', no:'BB-'+YR+'-01239', productId:'p2', weightKg:1080, date:TD, time:fmtDate(TD)+' 07:36', operator:'Équipe B', status:'reserved', containerId:'c1'},
      {id:'b5', no:'BB-'+YR+'-01238', productId:'p1', weightKg:1150, date:TD, time:fmtDate(TD)+' 07:32', operator:'Équipe B', status:'reserved', containerId:'c1'}
    ],
    containers:[
      {id:'c1', no:'C-07', lot:'L-'+YR+'-117', size:22, bagIds:['b3','b4','b5'], status:'open', openedBy:'Équipe B', openedAt:fmtDate(TD)+' 07:30'}
    ],
    analyses:[
      {id:'a1', productId:'p2', version:2, date:YR+'-11-03', values:{iv:'0.78', hu:'0.6', de:'0.32', co:'35'}, protectedBy:'4827', published:true},
      {id:'a2', productId:'p3', version:1, date:YR+'-12-10', values:{iv:'0.75', hu:'0.7', de:'0.30', co:'48'}, protectedBy:'', published:false}
    ]
  };
}
/* Stockage : base IndexedDB de l'appareil (grande capacité), repli localStorage si indisponible */
var IDB=null, IDB_NAME='sdo_qr', IDB_STORE='kv';
function idbOpen(){
  return new Promise(function(res){
    try {
      if(!window.indexedDB) return res(null);
      var rq=indexedDB.open(IDB_NAME,1);
      rq.onupgradeneeded=function(){ rq.result.createObjectStore(IDB_STORE); };
      rq.onsuccess=function(){ res(rq.result); };
      rq.onerror=function(){ res(null); };
      rq.onblocked=function(){ res(null); };
    } catch(e){ res(null); }
  });
}
function idbGet(k){ return new Promise(function(res){ try{ var rq=IDB.transaction(IDB_STORE,'readonly').objectStore(IDB_STORE).get(k); rq.onsuccess=function(){ res(rq.result); }; rq.onerror=function(){ res(undefined); }; }catch(e){ res(undefined); } }); }
function idbPut(k,v){ return new Promise(function(res,rej){ try{ var tx=IDB.transaction(IDB_STORE,'readwrite'); tx.objectStore(IDB_STORE).put(v,k); tx.oncomplete=function(){ res(); }; tx.onerror=function(){ rej(tx.error); }; tx.onabort=function(){ rej(tx.error); }; }catch(e){ rej(e); } }); }
function load(){
  lang = localStorage.getItem(LS_LANG) || 'fr';
  try { session = JSON.parse(sessionStorage.getItem(LS_SESS)); } catch(e){ session = null; }
  try { if(navigator.storage && navigator.storage.persist) navigator.storage.persist(); } catch(e){}
  return idbOpen().then(function(h){
    IDB=h;
    return IDB ? idbGet('db') : undefined;
  }).then(function(v){
    var old=null; try { old = JSON.parse(localStorage.getItem(LS_DB)); } catch(e){ old = null; }
    if (v && v.settings) { db = v; }
    else if (old && old.settings) { db = old; }       // ancienne version : on reprend les données
    else { db = seed(); }
    return saveNow().then(function(){ if(IDB && old) { try{ localStorage.removeItem(LS_DB); }catch(e){} } });
  });
}
var _saveQ=Promise.resolve();
function saveNow(){
  _bidx=null;
  if (!IDB){ try { localStorage.setItem(LS_DB, JSON.stringify(db)); } catch(e){ toast('Mémoire pleine : faites une sauvegarde'); } return Promise.resolve(); }
  var snap=db;
  _saveQ=_saveQ.then(function(){ return idbPut('db', snap); }).catch(function(){
    try { localStorage.setItem(LS_DB, JSON.stringify(snap)); } catch(e){ toast('Erreur d\'enregistrement : faites une sauvegarde'); }
  });
  return _saveQ;
}
function save(){ saveNow(); }
var _bidx=null;
function bagById(id){
  if (!_bidx || _bidx.n!==db.bags.length || _bidx.a!==db.bags){ var m={}; for(var i=0;i<db.bags.length;i++) m[db.bags[i].id]=db.bags[i]; _bidx={m:m,n:db.bags.length,a:db.bags}; }
  return _bidx.m[id];
}
function isAdmin(){ return !!(session && session.role==='admin'); }
function setLang(l){ lang = l; localStorage.setItem(LS_LANG, l); applyDir(); render(); }
function applyDir(){
  document.documentElement.lang = lang;
  document.body.classList.toggle('rtl', !!RTL[lang]);
  document.body.style.fontFamily = RTL[lang] ? "'IBM Plex Sans Arabic',Inter,sans-serif" : '';
}

/* ---------- helpers ---------- */
function esc(s){ return String(s==null?'':s).replace(/[&<>"']/g, function(c){ return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]; }); }
function uid(p){ return (p||'id') + Math.random().toString(36).slice(2,9); }
function fmtKg(n){ var x = Number(n)||0; return (lang==='en'?x.toLocaleString('en-US'):x.toLocaleString('fr-FR')) + ' kg'; }
function fmtNum(n){ var x = Number(n)||0; return lang==='en'?x.toLocaleString('en-US'):x.toLocaleString('fr-FR'); }
function today(){ return new Date().toISOString().slice(0,10); }
function fmtDate(iso){ if(!iso) return ''; var p = iso.split('-'); return p[2]+'/'+p[1]+'/'+p[0]; }
function nowStamp(){ var d=new Date(); return fmtDate(today())+' '+String(d.getHours()).padStart(2,'0')+':'+String(d.getMinutes()).padStart(2,'0'); }
function product(id){ return db.products.filter(function(p){return p.id===id;})[0] || {name:'—', color:'#ccc'}; }
function publishedAnalysis(productId){ var a=db.analyses.filter(function(x){return x.productId===productId && x.published;}); return a.sort(function(x,y){return y.version-x.version;})[0]||null; }
function toast(msg){
  var o = document.getElementById('overlay');
  o.querySelectorAll('.toast').forEach(function(x){ x.remove(); });
  var el = document.createElement('div'); el.className='toast'; el.textContent=msg; o.appendChild(el);
  setTimeout(function(){ el.style.transition='opacity .3s'; el.style.opacity='0'; setTimeout(function(){ el.remove(); }, 300); }, 2200);
}
function modal(html){
  var o = document.getElementById('overlay');
  o.innerHTML = '<div class="modal-bg" id="mbg"><div class="modal">'+html+'</div></div>';
  document.getElementById('mbg').addEventListener('click', function(e){ if(e.target.id==='mbg') closeModal(); });
}
function closeModal(){ document.getElementById('overlay').innerHTML=''; }
// Fenêtre de confirmation interne (remplace confirm() du navigateur, qui affichait l'adresse du site) – 21/12
function askBox(msg, onYes, danger){
  var L={fr:['Annuler','Confirmer'],en:['Cancel','Confirm'],ar:['إلغاء','تأكيد'],es:['Cancelar','Confirmar'],tr:['Vazgeç','Onayla']}[lang]||['Annuler','Confirmer'];
  modal('<div class="askbox"><div class="askic'+(danger?' dg':'')+'">!</div><p id="askMsg"></p><div class="askbtns"><button class="btn sec" id="askNo">'+L[0]+'</button><button class="btn'+(danger?' danger':'')+'" id="askYes">'+L[1]+'</button></div></div>');
  document.getElementById('askMsg').textContent=msg;
  document.getElementById('askNo').onclick=closeModal;
  document.getElementById('askYes').onclick=function(){ closeModal(); onYes(); };
}

/* analysis thresholds (test defaults) */
var TH = { iv:{min:0.72,max:0.84,unit:'dl/g',txt:'0,72 – 0,84'}, hu:{max:1.0,unit:'%',txt:'≤ 1,0'}, de:{min:0.25,max:0.40,unit:'g/cm³',txt:'0,25 – 0,40'}, co:{max:100,unit:'ppm',txt:'≤ 100'} };
function evalParam(k, v){ var n=parseFloat(String(v).replace(',','.')); var th=TH[k]; if(isNaN(n)) return false; if(th.min!=null && n<th.min) return false; if(th.max!=null && n>th.max) return false; return true; }
function analysisConform(a){ return ['iv','hu','de','co'].every(function(k){ return evalParam(k, a.values[k]); }); }

/* ---------- QR ---------- */
function qrSvg(text, px){
  try {
    var q = qrcode(0, 'M'); q.addData(text); q.make();
    var n = q.getModuleCount(), cell = Math.max(1, Math.floor(px/(n))), size = cell*n;
    var d = '';
    for (var r=0;r<n;r++) for (var c=0;c<n;c++) if (q.isDark(r,c)) d += 'M'+(c*cell)+' '+(r*cell)+'h'+cell+'v'+cell+'h-'+cell+'z';
    return '<svg class="qrsvg" width="'+size+'" height="'+size+'" viewBox="0 0 '+size+' '+size+'" shape-rendering="crispEdges" xmlns="http://www.w3.org/2000/svg"><rect width="'+size+'" height="'+size+'" fill="#fff"/><path d="'+d+'" fill="#14123B"/></svg>';
  } catch(e){ return '<div style="padding:12px;color:#E11D48">QR?</div>'; }
}
var PUBLIC_URL = 'https://contactbamo24-sketch.github.io/suivi-export/';
function bagLink(bag){
  var p = product(bag.productId);
  var a = publishedAnalysis(bag.productId);
  var payload = { c: db.settings.company, n: bag.no, p: p.name, w: bag.weightKg, d: bag.date, col: p.color, addr: db.settings.address };
  if (a) payload.a = { v: a.version, dt: a.date, val: a.values, pr: a.protectedBy || '' };
  var data = encodeURIComponent(JSON.stringify(payload));
  var b = btoa(unescape(data));
  var base = (db.settings.publicUrl||'').trim() || (/^https?:$/.test(location.protocol) ? location.origin + location.pathname : PUBLIC_URL);
  return base + '#/c?d=' + b;
}

/* ---------- icons ---------- */
var IC = {
  home:'<path d="M3 10.5L12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',
  bag:'<rect x="4" y="4" width="16" height="16" rx="3"/><path d="M12 8v8M8 12h8"/>',
  list:'<path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/>',
  flask:'<path d="M9 3h6M10 3v6L4.5 18.5A1.7 1.7 0 0 0 6 21h12a1.7 1.7 0 0 0 1.5-2.5L14 9V3"/><path d="M7 15h10"/>',
  box:'<rect x="2" y="6" width="20" height="13" rx="1.5"/><path d="M6 9v7M10 9v7M14 9v7M18 9v7"/>',
  gear:'<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M4.2 4.2l2.1 2.1M17.7 17.7l2.1 2.1M2 12h3M19 12h3M4.2 19.8l2.1-2.1M17.7 6.3l2.1-2.1"/>',
  out:'<path d="M15 4h4a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1h-4M10 17l-5-5 5-5M5 12h11"/>',
  plus:'<path d="M12 5v14M5 12h14"/>', scan:'<path d="M4 8V5a1 1 0 0 1 1-1h3M16 4h3a1 1 0 0 1 1 1v3M20 16v3a1 1 0 0 1-1 1h-3M8 20H5a1 1 0 0 1-1-1v-3M7 12h10"/>',
  truck:'<path d="M3 6h11v10H3zM14 9h4l3 3v4h-7z"/><circle cx="7" cy="18" r="1.6"/><circle cx="17.5" cy="18" r="1.6"/>',
  tag:'<path d="M3 11.5V4a1 1 0 0 1 1-1h7.5L21 12.5 12.5 21z"/><circle cx="7.5" cy="7.5" r="1.3"/>',
  search:'<circle cx="11" cy="11" r="7"/><path d="M20 20l-3.2-3.2"/>',
  check:'<path d="M20 6L9 17l-5-5"/>', back:'<path d="M15 5l-7 7 7 7"/>', chev:'<path d="M9 6l6 6-6 6"/>',
  cam:'<path d="M3 8a2 2 0 0 1 2-2h2l1.5-2h7L17 6h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><circle cx="12" cy="12.5" r="3.2"/>',
  people:'<circle cx="9" cy="8" r="3"/><path d="M3 20c0-3.3 2.7-5 6-5s6 1.7 6 5"/><path d="M16 11a3 3 0 0 0 0-6M21 20c0-2.4-1.3-4-3.5-4.6"/>',
  shield:'<path d="M12 3l8 3v6c0 4.5-3.4 8.3-8 9-4.6-.7-8-4.5-8-9V6z"/><path d="M9 12l2 2 4-4"/>',
  globe:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"/>',
  refresh:'<path d="M21 12a9 9 0 1 1-2.6-6.3M21 4v4h-4"/>',
  cal:'<rect x="3" y="4.5" width="18" height="16" rx="2.5"/><path d="M3 9h18M8 3v4M16 3v4"/>',
  scale:'<path d="M12 3v18M7 7h10M6 7l-3 7a3 3 0 0 0 6 0zM18 7l-3 7a3 3 0 0 0 6 0z"/>',
  sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4 12H2M22 12h-2M5 5l1.4 1.4M17.6 17.6L19 19M19 5l-1.4 1.4M6.4 17.6L5 19"/>',
  print:'<path d="M6 9V3h12v6M6 18H4a1 1 0 0 1-1-1v-5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v5a1 1 0 0 1-1 1h-2"/><rect x="7" y="14" width="10" height="7" rx="1"/>'
};
function svg(name, cls){ return '<svg '+(cls?'class="'+cls+'" ':'')+'viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+IC[name]+'</svg>'; }
function mark(px){ return '<svg width="'+px+'" height="'+px+'" viewBox="0 0 48 48" aria-hidden="true"><defs><linearGradient id="mg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#6C3BFF"/><stop offset="0.55" stop-color="#2F6BFF"/><stop offset="1" stop-color="#00C2FF"/></linearGradient></defs><rect width="48" height="48" rx="13" fill="url(#mg)"/><path d="M13.5 27A11 11 0 0 1 32 16.5" fill="none" stroke="#fff" stroke-width="3.6" stroke-linecap="round"/><path d="M27 15.5l5.2 1 .6-5.3" fill="none" stroke="#fff" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"/><path d="M34.5 21A11 11 0 0 1 16 31.5" fill="none" stroke="#00E0C6" stroke-width="3.6" stroke-linecap="round"/><path d="M21 32.5l-5.2-1-.6 5.3" fill="none" stroke="#00E0C6" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"/><circle cx="24" cy="24" r="3.2" fill="#fff"/></svg>'; }
function logoText(sz){ return '<span class="name" style="font-size:'+sz+'px">SDO <span class="x">EXPORT</span></span>'; }

/* ---------- router ---------- */
function go(hash){ location.hash = hash; }
function parseHash(){
  var h = location.hash.replace(/^#/, '') || '/';
  var qi = h.indexOf('?'); var path = qi<0?h:h.slice(0,qi); var qs = qi<0?'':h.slice(qi+1);
  var params = {}; qs.split('&').forEach(function(kv){ if(!kv) return; var i=kv.indexOf('='); params[kv.slice(0,i)]=decodeURIComponent(kv.slice(i+1)); });
  return { parts: path.split('/').filter(Boolean), params: params };
}
window.addEventListener('hashchange', render);

/* ---------- render ---------- */
var app;
function render(){
  app = document.getElementById('app');
  var r = parseHash();
  // public client route — no session needed
  if (r.parts[0] === 'c') { app.className='app'; return renderClient(r.params.d); }
  if (mxLocked || mxForce) { return renderLock(); }
  if (!session) { return renderLogin(); }
  var page = r.parts[0] || 'dashboard';
  if (page === 'print') return renderLabel(r.parts[1]);
  app.className = 'app';
  var body = '';
  if (page === 'dashboard') body = pageDashboard();
  else if (page === 'new') body = pageNew();
  else if (page === 'bags') body = pageBags();
  else if (page === 'bag') body = pageBag(r.parts[1]);
  else if (page === 'analyses') body = pageAnalyses();
  else if (page === 'analysis') body = pageAnalysis(r.parts[1]);
  else if (page === 'containers') body = pageContainers();
  else if (page === 'container') body = pageContainer(r.parts[1]);
  else if (page === 'settings') body = pageSettings(r.params.tab);
  else body = pageDashboard();
  app.innerHTML = '<div class="main">'+body+'</div>'+tabbar(page);
  bindCommon();
}

function tabItems(){ return [
  ['dashboard','nav_home','home'], ['bags','nav_bags','box'],
  ['analyses','nav_analyses','flask'], ['containers','nav_containers','truck'], ['settings','nav_settings','sun']
]; }
function tabbar(active){
  return '<div class="tabbar">'+tabItems().map(function(n){
    var on = (active===n[0] || (active==='bag'&&n[0]==='bags') || (active==='new'&&n[0]==='bags') || (active==='container'&&n[0]==='containers') || (active==='analysis'&&n[0]==='analyses'));
    return '<a href="#/'+n[0]+'" class="'+(on?'on':'')+'">'+svg(n[2])+'<span>'+t(n[1])+'</span></a>';
  }).join('')+'</div>';
}
function statusChip(s){
  var m={stock:['ok','status_stock'],reserved:['res','status_reserved'],shipped:['exp','status_shipped'],cancelled:['can','status_cancelled']};
  var x=m[s]||m.stock; return '<span class="chip '+x[0]+'">'+t(x[1])+'</span>';
}

/* ----- login ----- */
var LANG_ORDER=['fr','en','es','tr','ar'];
function langLabel(l){ return l==='ar' ? 'عربي' : l.toUpperCase(); }
function renderLogin(){
  app.className='app';
  if (renderLogin._pin==null) renderLogin._pin='';
  var langbtns = LANG_ORDER.map(function(l){ return '<button class="'+(l===lang?'on':'')+'" data-lang="'+l+'">'+langLabel(l)+'</button>'; }).join('');
  var dots='';for(var i=0;i<4;i++) dots+='<span class="'+(i<renderLogin._pin.length?'f':'')+'"></span>';
  var keys=['1','2','3','4','5','6','7','8','9','del','0','ok'];
  var pad=keys.map(function(k){
    if(k==='del') return '<button class="del" data-k="del" aria-label="del">'+svg('back')+'</button>';
    if(k==='ok') return '<button class="ok" data-k="ok">OK</button>';
    return '<button data-k="'+k+'">'+k+'</button>';
  }).join('');
  app.innerHTML =
  '<div class="login">'+
    '<span class="bub b1"></span><span class="bub b2"></span><span class="bub b3"></span>'+
    '<div class="lmid">'+
      '<div class="logo-card">'+mark(44)+'</div>'+
      '<div class="btitle">SDO Export</div>'+
      '<div class="bsub">'+t('tagline_s')+'</div>'+
      '<div class="langs">'+langbtns+'</div>'+
      '<div class="pincard">'+
        '<h2>'+t('pin')+'</h2><div class="ph">'+t('pin_sub')+'</div>'+
        '<div class="pin-dots">'+dots+'</div>'+
        '<div class="keypad">'+pad+'</div>'+
        '<div class="lerr" id="loginErr"></div>'+
      '</div>'+
      '<div class="offline">'+svg('refresh').replace('stroke-width="2"','stroke-width="2" width="15" height="15"')+' '+t('offline')+'</div>'+
    '</div>'+
  '</div>';
  var lc=app.querySelector('.logo-card'); if(lc){ lc.onclick=function(){ var n=Date.now(); renderLogin._taps=(renderLogin._taps||[]).filter(function(x){return n-x<4000;}); renderLogin._taps.push(n); if(renderLogin._taps.length>=7){ renderLogin._taps=[]; mxForce=true; render(); } }; }
  app.querySelectorAll('[data-lang]').forEach(function(b){ b.onclick=function(){ setLang(b.getAttribute('data-lang')); }; });
  app.querySelectorAll('[data-k]').forEach(function(b){ b.onclick=function(){
    var k=b.getAttribute('data-k');
    if(k==='del') renderLogin._pin=renderLogin._pin.slice(0,-1);
    else if(k==='ok'){ if(renderLogin._pin.length===4) tryLogin(); return; }
    else if(renderLogin._pin.length<4) renderLogin._pin+=k;
    if(renderLogin._pin.length===4){ tryLogin(); } else renderLogin();
  }; });
}
function tryLogin(){
  var u = db.users.filter(function(x){return x.pin === renderLogin._pin;})[0];
  if (u){
    session = { id:u.id, name:u.name, role:u.role, shift:u.shift };
    sessionStorage.setItem(LS_SESS, JSON.stringify(session));
    renderLogin._pin=''; go('/dashboard');
  } else {
    renderLogin._pin=''; renderLogin();
    var e=document.getElementById('loginErr'); if(e) e.textContent=t('wrongpin');
  }
}

/* ----- dashboard ----- */
function longDate(){
  var loc = {fr:'fr-FR',en:'en-US',ar:'ar',es:'es-ES',tr:'tr-TR'}[lang]||'fr-FR';
  try { return new Date().toLocaleDateString(loc,{weekday:'long',day:'numeric',month:'long',year:'numeric'}); }
  catch(e){ return fmtDate(today()); }
}
function fmtT(kg){ var tn=(Number(kg)||0)/1000; return (lang==='en'?tn.toLocaleString('en-US',{maximumFractionDigits:1}):tn.toLocaleString('fr-FR',{maximumFractionDigits:1}))+' t'; }
function tile(cls, icon, n, label){ return '<div class="tile '+cls+'"><div class="ic">'+svg(icon)+'</div><div class="n">'+esc(n)+'</div><div class="l">'+esc(label)+'</div></div>'; }
function pageDashboard(){
  var bags = db.bags;
  var td = today();
  var todayBags = bags.filter(function(b){return b.date===td && b.status!=='cancelled';});
  var todayKg = todayBags.reduce(function(a,b){return a+Number(b.weightKg||0);},0);
  var openC = db.containers.filter(function(c){return c.status!=='closed';}).length;
  var toVal = db.analyses.filter(function(a){return !a.published;}).length;
  var recent = bags.slice().reverse().slice(0,6);
  var rows = recent.length ? recent.map(bagRow).join('') : '<div style="color:var(--muted);text-align:center;padding:24px 18px;font-size:14px">'+t('no_bags')+'</div>';
  return ''+
  '<div class="hero"><div class="htop"><div><h1>'+t('greet')+(session.name?', '+esc(session.name):'')+'</h1><div class="hsub">'+esc(longDate())+'</div></div><span style="display:flex;gap:8px;align-items:center"><span class="pill-sync">'+t('sync')+'</span><button class="hlogout" data-act="logout" aria-label="'+t('logout')+'" title="'+t('logout')+'">'+svg('out')+'</button></span></div></div>'+
  '<div class="search">'+svg('search')+'<input id="dsearch" placeholder="'+t('search')+'" readonly></div>'+
  '<div class="tiles">'+
    tile('t1','box', todayBags.length, t('today'))+
    tile('t2','tag', fmtT(todayKg), t('prod_today'))+
    tile('t3','flask', toVal, t('to_validate_k'))+
    tile('t4','truck', openC, t('open_cont_k'))+
  '</div>'+
  '<div class="pad" style="display:flex;gap:10px;margin-top:8px"><a href="#/new" class="btn">'+svg('plus')+' '+t('newbag')+'</a><a href="#/containers" class="btn-sq" aria-label="scan">'+svg('scan')+'</a></div>'+
  '<div class="lh"><b>'+t('recent')+'</b><a href="#/bags">'+t('see_all')+'</a></div>'+
  rows;
}
function bagResult(b){
  var a = publishedAnalysis(b.productId);
  if (b.status==='cancelled') return statusChip(b.status);
  if (a){ return analysisConform(a) ? '<span class="chip ok">'+t('published_s')+'</span>' : '<span class="chip can">'+t('nonconform')+'</span>'; }
  return '<span class="chip warn">'+t('to_validate_k')+'</span>';
}
function bagRow(b){
  var p = product(b.productId);
  var sub = esc(p.name)+' · '+fmtKg(b.weightKg)+(b.time?' · '+esc((b.time.split(' ')[1]||'')):'');
  return '<div class="row-card" data-href="#/bag/'+b.id+'"><span class="accent" style="background:'+p.color+'"></span>'+
    '<div class="rc-main"><div class="rc-no">'+esc(b.no)+'</div><div class="rc-sub">'+sub+'</div></div>'+
    bagResult(b)+'</div>';
}
function hero(title, sub, opts){ opts=opts||{};
  return '<div class="hero'+(opts.dark?' dark':'')+'"><div class="htop"><div style="display:flex;align-items:center;gap:12px">'+
    (opts.back?'<a class="back" href="'+opts.back+'">'+svg('back')+'</a>':'')+
    '<div><h1>'+esc(title)+'</h1>'+(sub?'<div class="hsub">'+esc(sub)+'</div>':'')+'</div></div>'+
    (opts.right||'')+'</div></div>';
}
function head(title, sub, right){ return '<div class="page-h"><div><h1>'+esc(title)+'</h1>'+(sub?'<div class="d">'+esc(sub)+'</div>':'')+'</div>'+(right||'')+'</div>'; }

/* ----- new big bag ----- */
function nextBagNo(){ return db.settings.prefix+'-'+new Date().getFullYear()+'-'+String(db.counters.bag+1).padStart(5,'0'); }
function pageNew(){
  if (!pageNew._p) pageNew._p = db.products[1] ? db.products[1].id : db.products[0].id;
  if (pageNew._w==null) pageNew._w='';
  var prods = db.products.map(function(p){ var on=p.id===pageNew._p;
    return '<button data-p="'+p.id+'" class="'+(on?'on':'')+'">'+(on?svg('check').replace('viewBox','width="15" height="15" viewBox'):'<span class="dot" style="background:'+p.color+'"></span>')+esc(p.name)+'</button>'; }).join('');
  var poste = (session.shift?session.shift:'')+(session.shift?' ':'')+(session.name&&session.name.indexOf('Poste')<0&&session.shift?'':'');
  var sub = (session.name?esc(session.name):'')+(session.shift?' · '+esc(session.shift):'')+' · '+nowStamp();
  return hero(t('newbag'), sub, {back:'#/dashboard'})+
  '<div class="sub">'+
    '<div class="card" style="display:flex;align-items:center;justify-content:space-between;gap:12px;margin-bottom:14px">'+
      '<div><div class="wl" style="font-size:11px;font-weight:700;letter-spacing:.08em;color:var(--muted)">'+t('bagno').toUpperCase()+'</div>'+
      (pageNew._manual
        ? '<input id="nno" value="'+esc(pageNew._no||'')+'" placeholder="'+esc(nextBagNo())+'" style="margin-top:4px;height:42px;border-radius:12px;border:1.5px solid var(--violet);padding:0 10px;width:100%;max-width:230px;font-family:Space Grotesk,sans-serif;font-weight:700;font-size:18px">'
        : '<div style="font-family:Space Grotesk,sans-serif;font-weight:700;font-size:22px">'+esc(nextBagNo())+'</div>')+'</div>'+
      '<div class="seg" style="width:150px;flex-shrink:0"><button class="'+(pageNew._manual?'':'on')+'" type="button" data-numode="auto">'+t('auto')+'</button><button class="'+(pageNew._manual?'on':'')+'" type="button" data-numode="manual">'+t('manual')+'</button></div>'+
    '</div>'+
    '<div class="sec-label" style="margin-left:0;margin-top:4px">'+t('product').toUpperCase()+'</div>'+
    '<div class="prodchips" style="margin-bottom:14px">'+prods+'</div>'+
    '<div class="wcard" style="margin-bottom:14px"><div><div class="wl">'+t('net').toUpperCase()+'</div>'+
      '<input id="nw" inputmode="decimal" value="'+esc(pageNew._w)+'" placeholder="1050" style="border:none;background:transparent;width:160px;padding:0;height:auto;font-family:Space Grotesk,sans-serif;font-weight:700;font-size:34px;color:var(--violet)"><span class="wv"><span class="u"> kg</span></span></div>'+
      '<div class="wbadge">'+svg('scale')+'</div></div>'+
    '<div style="display:flex;gap:10px;margin-bottom:14px">'+
      '<div class="field" style="flex:1;margin:0"><label>'+t('date')+'</label><div style="height:50px;border:1.5px solid var(--line);border-radius:14px;display:flex;align-items:center;padding:0 14px;font-weight:600">'+fmtDate(today())+'</div></div>'+
      '<div class="field" style="flex:1;margin:0"><label>'+t('shift_post')+'</label><div style="height:50px;border:1.5px solid var(--line);border-radius:14px;display:flex;align-items:center;padding:0 14px;font-weight:600;overflow:hidden;white-space:nowrap;text-overflow:ellipsis">'+esc(session.shift||session.name||'—')+'</div></div>'+
    '</div>'+
    '<div class="sec-label" style="margin-left:0">'+t('photos').toUpperCase()+'</div>'+
    photoThumbs(pageNew._photos, true)+
    '<div class="photos" style="margin-bottom:18px">'+
      '<button class="phototile p-client" type="button" data-photo="c">'+svg('cam')+'<span class="tag">'+t('ph_client')+'</span></button>'+
      '<button class="phototile p-int" type="button" data-photo="i">'+svg('cam')+'<span class="tag">'+t('ph_int')+'</span></button>'+
      '<button class="phototile p-add" type="button" data-photo="i">'+svg('plus')+'<span class="tag">'+t('ph_add')+'</span></button>'+
    '</div>'+
    '<input type="file" id="photoIn" accept="image/*" capture="environment" style="display:none">'+
    '<button class="btn" id="savePrint" style="margin-bottom:10px">'+svg('print')+' '+t('saveprint')+'</button>'+
    '<button class="btn sec" id="saveBag">'+t('save_draft')+'</button>'+
  '</div>';
}
function photoThumbs(list, editable){
  if (!list || !list.length) return '';
  return '<div class="pthumbs">'+list.map(function(ph,i){
    return '<div class="pthumb"><img src="'+ph.src+'" alt=""><span class="pv '+(ph.v==='c'?'c':'i')+'">'+(ph.v==='c'?t('ph_client'):t('ph_int'))+'</span>'+
      (editable?'<button type="button" class="pdel" data-delphoto="'+i+'" aria-label="'+t('photo_del')+'">×</button>':'')+'</div>';
  }).join('')+'</div>';
}
function readPhoto(file, cb){
  var rd=new FileReader();
  rd.onload=function(){ var img=new Image(); img.onload=function(){
      var m=480, sc=Math.min(1, m/Math.max(img.width,img.height)); var cv=document.createElement('canvas');
      cv.width=Math.round(img.width*sc); cv.height=Math.round(img.height*sc); cv.getContext('2d').drawImage(img,0,0,cv.width,cv.height);
      cb(cv.toDataURL('image/jpeg',0.72)); };
    img.onerror=function(){ toast('Photo ?'); }; img.src=rd.result; };
  rd.readAsDataURL(file);
}
function doSaveBag(print){
  var w = parseFloat(String(pageNew._w).replace(',','.').replace(/\s/g,''));
  if (!w || w<=0){ toast(t('weight')+' ?'); return; }
  var no;
  if (pageNew._manual){
    no = String(pageNew._no||'').trim();
    if (!no){ toast(t('no_needed')); var ni=document.getElementById('nno'); if(ni) ni.focus(); return; }
    if (db.bags.some(function(b){ return b.no.toLowerCase()===no.toLowerCase(); })){ toast(t('dup_no')); return; }
  } else {
    db.counters.bag++;
    no = db.settings.prefix+'-'+new Date().getFullYear()+'-'+String(db.counters.bag).padStart(5,'0');
  }
  var bag = { id:uid('b'), no:no,
    productId:pageNew._p, weightKg:Math.round(w), date:today(), time:nowStamp(), operator:session.name, status:'stock', containerId:null, photos:(pageNew._photos||[]).slice() };
  db.bags.push(bag);
  try { save(); } catch(e){ db.bags.pop(); if(!pageNew._manual) db.counters.bag--; toast('Mémoire pleine : retirez des photos'); return; }
  pageNew._w=''; pageNew._no=''; pageNew._photos=[]; toast(t('bag_saved'));
  if (print) go('/print/'+bag.id); else go('/bag/'+bag.id);
}

/* ----- bags list ----- */
function pageBags(){
  if (pageBags._q==null) pageBags._q='';
  var q = pageBags._q.toLowerCase();
  var list = db.bags.slice().reverse().filter(function(b){
    if(!q) return true; var p=product(b.productId);
    return (b.no+' '+p.name).toLowerCase().indexOf(q)>=0;
  });
  if (!pageBags._n) pageBags._n=50;
  var selm=!!pageBags._selMode, sel=pageBags._sel||[];
  var rowf = selm ? function(b){ var p=product(b.productId), on=sel.indexOf(b.id)>=0;
      return '<div class="row-card selrow'+(on?' on':'')+'" data-sel="'+b.id+'"><span class="selbox">'+(on?svg('check'):'')+'</span><div class="rc-main"><div class="rc-no">'+esc(b.no)+'</div><div class="rc-sub">'+esc(p.name)+' · '+fmtKg(b.weightKg)+'</div></div>'+(b.printed?'<span class="chip ok">'+t('printed')+'</span>':'')+'</div>'; } : bagRow;
  var rows = list.slice(0,pageBags._n).map(rowf).join('') || '<div style="color:var(--muted);text-align:center;padding:24px 18px;font-size:14px">'+t('no_bags')+'</div>';
  if (list.length>pageBags._n) rows+='<div class="pad" style="margin:4px 0 10px"><button class="btn sec" data-act="moreBags">'+t('more')+' ('+(list.length-pageBags._n)+')</button></div>';
  var np=db.bags.filter(function(b){ return !b.printed && b.status!=='cancelled' && b.status!=='shipped'; }).length;
  return hero(t('nav_bags'), list.length+' big bags', {})+
  '<div class="search" style="margin-top:-26px"><span>'+svg('search')+'</span><input id="bq" placeholder="'+t('search')+'" value="'+esc(pageBags._q)+'"></div>'+
  (selm ? '<div class="pad selbar"><button class="btn" data-act="selPrint"'+(sel.length?'':' disabled')+'>'+svg('print')+' '+t('sel_print')+' ('+sel.length+')</button><button class="btn sec" data-act="selCancel" style="flex:0 0 32%">'+t('sel_cancel')+'</button></div>'
        : '<div class="pad" style="margin-top:12px;display:flex;gap:10px">'+(np?'<a class="btn sec" href="#/print/batch">'+svg('print')+' '+t('lbl_batch')+' ('+np+')</a>':'')+'<button class="btn sec" data-act="selMode">'+svg('check')+' '+t('sel_mode')+'</button></div>')+
  '<div style="height:12px"></div>'+rows;
}

/* ----- bag detail ----- */
function pageBag(id){
  var b = bagById(id);
  if (!b) return head(t('detail'))+'<div class="card">—</div>';
  var p = product(b.productId);
  var link = bagLink(b);
  var cont = b.containerId ? (db.containers.filter(function(c){return c.id===b.containerId;})[0]||{}) : null;
  return hero(t('detail'), b.no, {back:'#/bags'})+
  '<div class="sub">'+
    '<div class="card" style="text-align:center;margin-bottom:14px">'+
      '<div style="display:flex;justify-content:center">'+qrSvg(link, 220)+'</div>'+
      '<div style="font-size:13px;color:var(--muted);margin-top:10px">'+t('scan_hint')+'</div>'+
    '</div>'+
    '<div class="card">'+
      row(t('bagno'), '<b>'+esc(b.no)+'</b>')+ row(t('product'), '<span style="display:inline-flex;gap:8px;align-items:center"><span style="width:10px;height:10px;border-radius:3px;background:'+p.color+'"></span>'+esc(p.name)+'</span>')+
      row(t('net'), fmtKg(b.weightKg))+ row(t('date'), esc(b.time||fmtDate(b.date)))+ row(t('operator'), esc(b.operator))+
      row(t('container'), cont?esc(cont.no)+(cont.lot?' · '+t('lot')+' '+esc(cont.lot):''):'—')+ row(t('result'), bagResult(b))+
    '</div>'+
    (b.photos&&b.photos.length?'<div class="card" style="margin-top:14px"><div class="sec-label" style="margin:0 0 8px">'+t('photos').toUpperCase()+'</div>'+photoThumbs(b.photos,false)+'</div>':'')+
    '<div style="display:flex;flex-direction:column;gap:10px;margin-top:14px">'+
      '<a class="btn" href="#/print/'+b.id+'">'+svg('print')+' '+t('print')+'</a>'+
      '<a class="btn sec" href="'+esc(link)+'" target="_blank" rel="noopener">'+t('open_client')+'</a>'+
      (b.status!=='cancelled'?'<button class="btn ghost" data-act="cancelBag" data-id="'+b.id+'" style="color:var(--bad)">'+t('cancel_bag')+'</button>':'')+
    '</div>'+
  '</div>';
}
function row(k,v){ return '<div style="display:flex;justify-content:space-between;gap:12px;padding:9px 0;border-bottom:1px solid #EEF2F4"><span style="color:var(--muted);font-size:14px">'+esc(k)+'</span><span style="font-size:14px;text-align:end">'+v+'</span></div>'; }

/* ----- analyses ----- */
function pageAnalyses(){
  var cards = db.products.map(function(p){
    var a = db.analyses.filter(function(x){return x.productId===p.id;}).sort(function(x,y){return y.version-x.version;})[0];
    var st = !a ? '<span class="chip warn">'+t('tovalidate')+'</span>' : (a.published ? '<span class="chip ok">'+t('validated')+'</span>' : '<span class="chip warn">'+t('tovalidate')+'</span>');
    return '<div class="row-card" data-href="#/analysis/'+p.id+'"><span class="accent" style="background:'+p.color+'"></span>'+
      '<div class="rc-main"><div class="rc-no" style="font-size:15px">'+esc(p.name)+'</div><div class="rc-sub">'+(a?t('version')+' '+a.version+' · '+fmtDate(a.date):'—')+'</div></div>'+st+'</div>';
  }).join('');
  return hero(t('analyses'),null,{})+'<div style="height:14px"></div>'+cards;
}
var MET={iv:{c:'var(--violet)',bg:'#6C3BFF'},hu:{c:'#1f4fd6',bg:'#2F6BFF'},de:{c:'#067a50',bg:'#0BA36B'},co:{c:'#C2560A',bg:'#FF8A1A'}};
function metricFill(k,v){ var n=parseFloat(String(v).replace(',','.')); var th=TH[k]; if(isNaN(n)) return 0;
  var lo=th.min!=null?th.min:0, hi=th.max!=null?th.max:(th.min!=null?th.min*1.6:1); var f=(n-lo)/(hi-lo); return Math.max(.08,Math.min(1,f)); }
function pageAnalysis(productId){
  var p = product(productId);
  var a = db.analyses.filter(function(x){return x.productId===productId;}).sort(function(x,y){return y.version-x.version;})[0];
  if (!a && pageAnalysis._a && pageAnalysis._a._new && pageAnalysis._a.productId===productId) a = pageAnalysis._a;
  if (!a){ a = { id:uid('a'), productId:productId, version:1, date:today(), values:{iv:'',hu:'',de:'',co:''}, protectedBy:'', published:false, _new:true }; }
  pageAnalysis._a = a;
  var allok = analysisConform(a);
  var cards = ['iv','hu','de','co'].map(function(k){
    var val=a.values[k]; var has=val!==''; var ok=has&&evalParam(k,val); var m=MET[k];
    var col = !has?'#B8C6CE':(ok?m.c:'var(--bad)');
    return '<div class="metric"><div class="mtop"><span class="mn">'+t(k)+'</span>'+
      '<span class="mv" style="color:'+col+'"><input data-k="'+k+'" inputmode="decimal" value="'+esc(val)+'" placeholder="—" style="border:none;background:transparent;width:72px;text-align:end;font:inherit;color:'+col+'">'+
      '<span style="font-size:13px;color:var(--muted);font-weight:600"> '+TH[k].unit+'</span></span></div>'+
      '<div class="bar"><i style="width:'+Math.round(metricFill(k,val)*100)+'%;background:'+(has?(ok?m.bg:'#FF4D6D'):'#D7D5EA')+'"></i></div>'+
      '<div class="mb"><span>'+t('threshold')+' '+TH[k].txt+' '+TH[k].unit+'</span><span class="'+(ok?'okt':(has?'badt':''))+'">'+(has?(ok?'OK':t('nonconform')):'—')+'</span></div></div>';
  }).join('');
  return hero(t('analysis_sheet'), p.name+' · '+t('version')+' '+a.version, {back:'#/analyses'})+
  '<div class="sub">'+
    '<div class="banner '+(allok?'ok':'bad')+'"><div class="bc">'+svg(allok?'check':'flask')+'</div><div><div class="bt">'+(allok?t('compliant'):t('noncompliant'))+'</div><div class="bs">'+(allok?t('all_ok'):t('nonconform'))+'</div></div></div>'+
    cards+
    '<div style="font-size:12px;color:var(--muted);margin:6px 2px 14px">Valeurs d\'exemple · à remplacer par les seuils de SDO Export.</div>'+
    '<div class="card" style="margin-bottom:14px">'+
      '<label style="display:flex;align-items:center;gap:8px;font-size:14px;font-weight:600"><input type="checkbox" id="prot" '+(a.protectedBy?'checked':'')+'> '+t('protect')+'</label>'+
      '<input id="protcode" placeholder="'+t('code_access')+'" value="'+esc(a.protectedBy||'')+'" style="height:46px;border-radius:12px;border:1.5px solid var(--line);padding:0 12px;width:100%;margin-top:10px">'+
    '</div>'+
    '<div style="display:flex;gap:10px"><button class="btn sec" id="saveSheet" style="flex:0 0 42%">'+svg('print')+' PDF</button><button class="btn" id="pubSheet">'+svg('check')+' '+(a.published?t('validated'):t('validate'))+'</button></div>'+
  '</div>';
}

/* ----- containers ----- */
function pageContainers(){
  var list = db.containers.slice().reverse();
  var rows = list.map(function(c){
    var tot = c.bagIds.reduce(function(s,id){ var b=bagById(id); return s+(b?Number(b.weightKg):0); },0);
    var chip = c.status==='closed'?'<span class="chip exp">'+t('closed')+'</span>':'<span class="pill-live">'+t('inprog_s')+'</span>';
    return '<div class="row-card" data-href="#/container/'+c.id+'"><div class="ai" style="width:40px;height:40px;border-radius:12px;background:var(--grad-dark);display:flex;align-items:center;justify-content:center;color:#fff;flex-shrink:0">'+svg('truck')+'</div>'+
      '<div class="rc-main"><div class="rc-no">'+esc(c.no)+'</div><div class="rc-sub">'+(c.lot?t('lot')+' '+esc(c.lot)+' · ':'')+c.bagIds.length+'/'+c.size+' · '+fmtKg(tot)+'</div></div>'+chip+'</div>';
  }).join('') || '<div style="color:var(--muted);text-align:center;padding:24px 18px;font-size:14px">—</div>';
  return hero(t('containers'),null,{})+'<div style="height:14px"></div>'+rows+
  '<div class="pad" style="margin-top:6px"><button class="btn" data-act="newCont">'+svg('plus')+' '+t('newcont')+'</button></div>';
}
function newContainer(){
  modal('<h2 style="margin:0 0 14px">'+t('newcont')+'</h2>'+
    '<div class="field"><label>'+t('cont_no')+'</label><input id="cno" placeholder="MSKU 000000-0"></div>'+
    '<div class="field"><label>'+t('lot')+'</label><input id="clot" placeholder="L-'+new Date().getFullYear()+'-01"></div>'+
    '<div class="field"><label>'+t('capacity')+'</label><div class="seg" id="cseg"><button class="on" data-s="22">22</button><button data-s="44">44</button></div></div>'+
    '<div style="display:flex;gap:10px;margin-top:8px"><button class="btn sec" data-close="1">'+t('back')+'</button><button class="btn" id="createCont">'+t('openc')+'</button></div>');
  var size=22;
  document.querySelectorAll('#cseg button').forEach(function(b){ b.onclick=function(){ document.querySelectorAll('#cseg button').forEach(function(x){x.classList.remove('on');}); b.classList.add('on'); size=+b.getAttribute('data-s'); }; });
  document.getElementById('createCont').onclick=function(){
    var no=document.getElementById('cno').value.trim()||('CONT-'+(db.counters.cont));
    db.counters.cont++;
    var c={ id:uid('c'), no:no, lot:document.getElementById('clot').value.trim(), size:size, bagIds:[], status:'open', openedBy:session.name, openedAt:nowStamp() };
    db.containers.push(c); save(); closeModal(); go('/container/'+c.id);
  };
}
function pageContainer(id){
  var c = db.containers.filter(function(x){return x.id===id;})[0];
  if (!c) return head(t('containers'))+'<div class="card">—</div>';
  var bags = c.bagIds.map(function(bid){ return bagById(bid); }).filter(Boolean);
  var tot = bags.reduce(function(s,b){return s+Number(b.weightKg);},0);
  var wide = c.size>22;
  var closed = c.status==='closed';
  var left = c.size - bags.length;
  var pct = Math.round(bags.length/c.size*100);
  var cells='';
  for (var j=0;j<c.size;j++){ var bb=bags[j];
    cells += bb ? '<div class="cell on"><span class="ck">'+svg('check').replace('viewBox','width="13" height="13" stroke-width="3" viewBox')+'</span><span class="nm">'+(j+1)+'</span></div>'
                : '<div class="cell"><span class="nm">'+(j+1)+'</span></div>';
  }
  var an = publishedAnalysis(bags.length?bags[0].productId:(db.products[0]&&db.products[0].id));
  var anP = an?product(an.productId):null;
  return hero(t('container')+' '+c.no, (c.lot?t('lot')+' '+esc(c.lot)+' · ':'')+(closed?t('closed'):t('opened_at'))+' '+esc((c.openedAt||'').split(' ')[1]||''), {back:'#/containers', dark:true, right:'<span class="'+(closed?'':'pill-live')+'" '+(closed?'style="background:#ECEBF7;color:#4A1FD6;border-radius:99px;padding:6px 13px;font-size:12px;font-weight:700"':'')+'>'+(closed?t('closed'):t('inprog_s'))+'</span>'})+
  '<div class="sub">'+
    '<div class="seg" style="margin-bottom:14px"><button class="'+(c.size===22?'on':'')+'" data-size="22" data-cid="'+c.id+'">22 big bags</button><button class="'+(c.size===44?'on':'')+'" data-size="44" data-cid="'+c.id+'">44 big bags</button></div>'+
    '<div class="progwrap" style="margin-bottom:16px"><div class="pt"><div><span class="big">'+bags.length+'</span><span style="color:var(--muted);font-weight:600"> / '+c.size+' '+t('loaded')+'</span></div><span class="pct">'+pct+' %</span></div>'+
      '<div class="pbar"><i style="width:'+pct+'%"></i></div>'+
      '<div class="psub">'+fmtT(tot)+' · '+left+' '+t('bags_left')+'</div></div>'+
    '<div class="sec-label" style="margin-left:0">'+t('loading_title').toUpperCase()+'</div>'+
    '<div class="cells '+(wide?'w':'')+'" style="margin-bottom:16px">'+cells+'</div>'+
    (an?'<div class="attach" style="margin-bottom:16px"><div class="ai">'+svg('flask')+'</div><div style="flex:1"><b style="font-size:14px;display:block">'+t('sheet_attached')+'</b><span style="font-size:12px;color:var(--muted)">'+esc(anP.name)+' · '+(an.date?an.date.slice(0,4):'')+' · '+(analysisConform(an)?t('conform'):t('nonconform'))+'</span></div><a href="#/analysis/'+an.productId+'" class="btn ghost sm">'+t('edit')+'</a></div>':'')+
    (closed?'':'<button class="btn" data-act="pickBag" data-id="'+c.id+'" style="margin-bottom:12px">'+svg('scan')+' '+t('scan_bag')+'</button>')+
    '<div style="display:flex;gap:10px">'+
      '<button class="btn sec" data-act="contShare" data-id="'+c.id+'" style="flex:1">'+t('share')+'</button>'+
      (closed?'<button class="btn dark" data-act="reopenCont" data-id="'+c.id+'" style="flex:1">'+t('reopen')+'</button>':'<button class="btn dark" data-act="closeCont" data-id="'+c.id+'" style="flex:1">'+svg('check')+' '+t('close_cont')+'</button>')+
    '</div>'+
    '<div style="margin-top:10px"><button class="btn ghost" data-act="contPdf" data-id="'+c.id+'">'+svg('print')+' '+t('gen_pdf')+'</button></div>'+
  '</div>';
}
function pickBag(cid){
  var c = db.containers.filter(function(x){return x.id===cid;})[0];
  var allStock = db.bags.filter(function(b){return b.status==='stock';});
  var pq=(pickBag._q||'').toLowerCase();
  var stock = pq ? allStock.filter(function(b){ return (b.no+' '+product(b.productId).name).toLowerCase().indexOf(pq)>=0; }) : allStock;
  var extra = stock.length>40 ? stock.length-40 : 0; stock = stock.slice(0,40);
  var cam = (window.BarcodeDetector) ? '<button class="btn sec block" id="camBtn" style="margin-bottom:12px">'+svg('scan').replace('viewBox','width="18" height="18" viewBox')+' '+t('scan_cam')+'</button>' : '';
  var list = stock.length ? stock.map(function(b){ var p=product(b.productId);
    return '<button data-add="'+b.id+'" style="display:flex;align-items:center;gap:10px;width:100%;margin-bottom:8px;padding:12px;background:#fff;border:1.5px solid var(--line);border-radius:14px;text-align:start"><span style="width:10px;height:10px;border-radius:3px;background:'+p.color+';flex-shrink:0"></span><span style="flex:1"><b>'+esc(b.no)+'</b><br><span style="font-size:12px;color:var(--muted)">'+esc(p.name)+' · '+fmtKg(b.weightKg)+'</span></span></button>';
  }).join('')+(extra?'<div style="color:var(--muted);font-size:13px;text-align:center;padding:6px">+ '+extra+' '+t('others')+'</div>':'') : '<div style="color:var(--muted);padding:16px;text-align:center">'+t('nostock')+'</div>';
  modal('<h2 style="margin:0 0 6px">'+t('add_bag')+'</h2><div style="font-size:13px;color:var(--muted);margin-bottom:12px">'+t('pick_bag')+'</div><div id="camWrap"></div>'+cam+(allStock.length>8?'<input id="pq" value="'+esc(pickBag._q||'')+'" placeholder="'+t('filter_bags')+'" style="height:46px;border-radius:12px;border:1.5px solid var(--line);padding:0 12px;width:100%;margin-bottom:10px">':'')+'<div style="max-height:50vh;overflow:auto">'+list+'</div><div style="margin-top:12px"><button class="btn sec block" data-close="1">'+t('back')+'</button></div>');
  document.querySelectorAll('[data-add]').forEach(function(btn){ btn.onclick=function(){ addBagToContainer(cid, btn.getAttribute('data-add')); }; });
  var pqi=document.getElementById('pq'); if(pqi){ if(pickBag._q){ pqi.focus(); pqi.setSelectionRange(pqi.value.length,pqi.value.length); } pqi.oninput=function(){ pickBag._q=pqi.value; clearTimeout(pickBag._tm); pickBag._tm=setTimeout(function(){ pickBag(cid); }, 180); }; }
  var cb=document.getElementById('camBtn'); if(cb) cb.onclick=function(){ startCamera(cid); };
}
function addBagToContainer(cid, bid){
  var c = db.containers.filter(function(x){return x.id===cid;})[0];
  var b = bagById(bid);
  if (!c||!b) return;
  if (c.bagIds.indexOf(bid)>=0){ toast(t('already_in')); return; }
  if (c.bagIds.length>=c.size){ toast(t('complete')); return; }
  if (b.status==='shipped'){ toast(t('status_shipped')+' !'); return; }
  c.bagIds.push(bid); b.status='reserved'; b.containerId=c.id; save();
  if (c.bagIds.length>=c.size) closeModal();
  render(); if(c.bagIds.length<c.size){ pickBag(cid); }
}
function startCamera(cid){
  var w=document.getElementById('camWrap');
  w.innerHTML='<div class="scan-box" style="height:200px;margin-bottom:10px"><video id="vid" autoplay playsinline muted></video></div>';
  navigator.mediaDevices.getUserMedia({video:{facingMode:'environment'}}).then(function(stream){
    var v=document.getElementById('vid'); if(!v){ stream.getTracks().forEach(function(t){t.stop();}); return; }
    v.srcObject=stream; var det=new window.BarcodeDetector({formats:['qr_code']}); var run=true;
    function tick(){ if(!run||!document.getElementById('vid')){ stream.getTracks().forEach(function(t){t.stop();}); return; }
      det.detect(v).then(function(codes){ if(codes&&codes[0]){ var raw=codes[0].rawValue; var bag=bagFromRaw(raw);
        if(bag){ run=false; stream.getTracks().forEach(function(t){t.stop();}); addBagToContainer(cid, bag.id); return; } }
        requestAnimationFrame(tick);
      }).catch(function(){ requestAnimationFrame(tick); });
    } tick();
  }).catch(function(){ toast('Caméra ?'); });
}
function bagFromRaw(raw){
  // try match a bag by its number encoded in link
  try { var h=raw.indexOf('d='); if(h>=0){ var d=raw.slice(h+2); var j=JSON.parse(decodeURIComponent(escape(atob(d)))); var no=j.n; return db.bags.filter(function(b){return b.no===no;})[0]; } } catch(e){}
  return db.bags.filter(function(b){return raw.indexOf(b.no)>=0;})[0];
}
function containerPdf(cid){ go('/print/c'+cid); }

/* ----- settings ----- */
function sRow(href,icon,bg,title,sub){ return '<a href="'+href+'"><span class="si" style="background:'+bg+'">'+svg(icon)+'</span><span class="st"><b>'+esc(title)+'</b><span>'+esc(sub)+'</span></span><span class="chev">'+svg('chev')+'</span></a>'; }
function settingsMenu(){
  var s=db.settings;
  if (!isAdmin()) return hero(t('settings'), roleName(session.role)+' · '+s.company)+
  '<div class="sec-label">'+t('set_grp_system').toUpperCase()+'</div>'+
  '<div class="smenu">'+
    sRow('#/settings?tab=lang','globe','linear-gradient(135deg,#00C2FF,#00E0C6)',t('set_lang'),'FR · EN · العربية · ES · TR')+
    sRow('#/settings?tab=data','refresh','linear-gradient(135deg,#FFD23F,#A6E22E)',t('export_data'),t('set_sync_sub')+' '+nowStamp().split(' ')[1])+
  '</div>'+
  '<div style="font-size:12.5px;color:var(--muted);text-align:center;margin:14px 20px 0">'+svg('shield').replace('viewBox','width="14" height="14" style="vertical-align:-2px" viewBox')+' '+t('admin_only')+' : '+t('s_company')+', '+t('set_products')+', '+t('s_users')+'</div>'+
  '<div class="pad" style="margin-top:16px"><button class="btn ghost" data-act="logout" style="color:var(--bad);border:1.5px solid #FFD0D9;background:#fff">'+svg('out')+' '+t('logout')+' · '+esc(session.name||'')+'</button></div>'+
  '<div style="height:12px"></div>';
  return hero(t('settings'), roleName(session.role)+' · '+s.company)+
  '<div class="sec-label">'+t('set_grp_company').toUpperCase()+'</div>'+
  '<div class="smenu">'+
    sRow('#/settings?tab=company','cal','linear-gradient(135deg,#6C3BFF,#2F6BFF)',t('s_company'),s.company+' · '+t('set_company_sub'))+
    sRow('#/settings?tab=label','tag','linear-gradient(135deg,#FF2E93,#8B3BFF)',t('set_label'),t('set_label_sub'))+
    sRow('#/settings?tab=products','box','linear-gradient(135deg,#19C37D,#A6E22E)',t('set_products'),db.products.length+' '+t('set_products_sub'))+
  '</div>'+
  '<div class="sec-label">'+t('set_grp_team').toUpperCase()+'</div>'+
  '<div class="smenu">'+
    sRow('#/settings?tab=users','people','linear-gradient(135deg,#00C896,#00C2FF)',t('s_users'),t('set_users_sub'))+
    sRow('#/settings?tab=rights','shield','linear-gradient(135deg,#FF4D6D,#FF2E93)',t('set_rights'),t('set_rights_sub'))+
    sRow('#/settings?tab=fields','list','linear-gradient(135deg,#FF8A1A,#FFC53D)',t('set_fields'),t('set_fields_sub'))+
  '</div>'+
  '<div class="sec-label">'+t('set_grp_system').toUpperCase()+'</div>'+
  '<div class="smenu">'+
    sRow('#/settings?tab=containers','truck','linear-gradient(135deg,#2F6BFF,#00C2FF)',t('containers'),t('set_cont_sub'))+
    sRow('#/settings?tab=lang','globe','linear-gradient(135deg,#00C2FF,#00E0C6)',t('set_lang'),'FR · EN · العربية · ES · TR')+
    sRow('#/settings?tab=data','refresh','linear-gradient(135deg,#FFD23F,#A6E22E)',t('set_sync'),t('set_sync_sub')+' '+nowStamp().split(' ')[1])+
  '</div>'+
  '<div class="pad" style="margin-top:16px"><button class="btn ghost" data-act="logout" style="color:var(--bad);border:1.5px solid #FFD0D9;background:#fff">'+svg('out')+' '+t('logout')+' · '+esc(session.name||'')+'</button></div>'+
  '<div style="height:12px"></div>';
}
function pageSettings(tab){
  if (!tab || tab==='menu' || tab==='company_menu') return settingsMenu();
  if (!isAdmin() && tab!=='lang' && tab!=='data') return settingsMenu();
  var s=db.settings, body='', title=t('settings');
  if (tab==='company'){ title=t('s_company');
    body='<div class="field"><label>'+t('company_name')+'</label><input id="scompany" value="'+esc(s.company)+'"></div>'+
      '<div style="display:flex;gap:12px"><div class="field" style="flex:1"><label>'+t('prefix')+'</label><input id="sprefix" value="'+esc(s.prefix)+'"></div>'+
      '<div class="field" style="flex:1"><label>'+t('pdflang')+'</label><select id="spdf"><option value="en"'+(s.pdfLang==='en'?' selected':'')+'>English</option><option value="fr"'+(s.pdfLang==='fr'?' selected':'')+'>Français</option><option value="ar"'+(s.pdfLang==='ar'?' selected':'')+'>العربية</option><option value="es"'+(s.pdfLang==='es'?' selected':'')+'>Español</option><option value="tr"'+(s.pdfLang==='tr'?' selected':'')+'>Türkçe</option></select></div></div>'+
      '<div class="field"><label>'+t('address')+'</label><input id="saddr" value="'+esc(s.address||'')+'" placeholder="[Adresse]"></div>'+
      '<div class="field"><label>Adresse Internet de la page client (lien des QR)</label><input id="spub" value="'+esc(s.publicUrl||'')+'" placeholder="'+esc(/^https?:$/.test(location.protocol)?location.origin+location.pathname:PUBLIC_URL)+'"></div>'+
      '<button class="btn" id="saveCompany">'+t('save')+'</button>';
  } else if (tab==='products'){ title=t('set_products');
    body=db.products.map(function(p){ return '<div style="display:flex;align-items:center;gap:12px;padding:10px 0;border-bottom:1px solid var(--line)"><span style="background:'+p.color+';width:34px;height:34px;border-radius:10px"></span><b style="flex:1">'+esc(p.name)+'</b><button class="btn ghost sm" data-act="delProduct" data-id="'+p.id+'" style="color:var(--bad)">'+t('del')+'</button></div>'; }).join('')+
      '<button class="btn sec" data-act="addProduct" style="margin-top:12px">'+svg('plus')+' '+t('add_product')+'</button>';
  } else if (tab==='users'){ title=t('s_users');
    body=db.users.map(function(u){ return '<div style="display:flex;align-items:center;gap:12px;padding:10px 0;border-bottom:1px solid var(--line)"><span class="si" style="width:36px;height:36px;border-radius:11px;background:#ECEBF7;color:var(--violet);display:flex;align-items:center;justify-content:center;font-weight:700">'+esc((u.name||'?').charAt(0))+'</span><div style="flex:1"><b style="display:block;font-size:14px">'+esc(roleName(u.role))+'</b><span style="font-size:12px;color:var(--muted)">'+esc(u.name)+(u.shift?' · '+esc(u.shift):'')+' · PIN '+esc(u.pin)+'</span></div>'+'<button class="btn ghost sm" data-act="editPin" data-id="'+u.id+'">PIN</button>'+(u.role==='admin'?'':'<button class="btn ghost sm" data-act="delUser" data-id="'+u.id+'" style="color:var(--bad)">'+t('del')+'</button>')+'</div>'; }).join('')+
      '<button class="btn sec" data-act="addUser" style="margin-top:12px">'+svg('plus')+' '+t('add_user')+'</button>';
  } else if (tab==='label'){ title=t('set_label');
    var per=s.perSheet||2;
    body='<div class="field"><label>'+t('lbl_per_sheet')+'</label><div class="seg" id="perseg"><button class="'+(per===1?'on':'')+'" data-per="1" type="button">'+t('lbl_one')+'</button><button class="'+(per===2?'on':'')+'" data-per="2" type="button">'+t('lbl_two')+'</button></div></div>'+
      '<div style="font-size:13px;color:var(--muted);line-height:1.5">A4 · 210 × 297 mm. '+(per===2?'2 × (210 × 148 mm), trait de coupe au milieu.':'1 étiquette pleine page.')+'</div>';
  } else if (tab==='lang'){ title=t('set_lang');
    body='<div style="display:flex;flex-direction:column;gap:8px">'+LANG_ORDER.map(function(l){ var nm={fr:'Français',en:'English',ar:'العربية',es:'Español',tr:'Türkçe'}[l]; return '<button data-setlang="'+l+'" style="border:1.5px solid '+(l===lang?'var(--violet)':'var(--line)')+';display:flex;align-items:center;gap:12px;padding:10px 12px;background:#fff;border-radius:14px;width:100%;text-align:start"><span class="si" style="width:40px;height:40px;border-radius:12px;background:var(--grad);color:#fff;display:inline-flex;align-items:center;justify-content:center;font-weight:700;font-size:13px">'+langLabel(l)+'</span><b style="flex:1">'+nm+'</b>'+(l===lang?svg('check').replace('viewBox','stroke="var(--violet)" width="20" height="20" viewBox'):'')+'</button>'; }).join('')+'</div>';
  } else if (tab==='data' && !isAdmin()){ title=t('export_data');
    body='<button class="btn" data-act="exportData">'+t('export_data')+'</button>';
  } else if (tab==='data'){ title=t('set_sync');
    body='<button class="btn sec" data-act="exportData" style="margin-bottom:10px">'+t('export_data')+'</button>'+
      '<label class="btn sec" style="margin-bottom:10px"><input type="file" id="impFile" accept="application/json" style="display:none">'+t('import_data')+'</label>'+
      '<button class="btn sec" data-act="emptyData" style="margin-bottom:10px">Démarrer à vide (installation chez un client)</button>'+
      '<button class="btn ghost" data-act="resetData" style="color:var(--bad)">'+t('reset')+'</button>';
  } else {
    var info={label:t('set_label_sub'),rights:t('set_rights_sub'),fields:t('set_fields_sub'),containers:t('set_cont_sub')}[tab]||'';
    title={label:t('set_label'),rights:t('set_rights'),fields:t('set_fields'),containers:t('containers')}[tab]||t('settings');
    body='<div style="color:var(--muted);font-size:14px;line-height:1.6">'+esc(info)+'<br><br>'+(lang==='fr'?'Cette rubrique sera entièrement paramétrable dans la version finale.':'This section will be fully configurable in the final version.')+'</div>';
  }
  return hero(title, null, {back:'#/settings'})+'<div class="sub"><div class="card">'+body+'</div></div>';
}

/* ----- print label ----- */
function labelHtml(b, big){
  var p=product(b.productId), link=bagLink(b), s=db.settings, en=I18N.en;
  return '<div class="lbl'+(big?' big':'')+'">'+
    '<div class="lblhead">'+mark(big?44:30)+'<div style="min-width:0"><div class="lt">'+esc((s.company||'SDO Export').toUpperCase())+'</div><div class="ls">Recycled PET · '+esc(s.address||'Factory address, Algeria')+'</div></div></div>'+
    '<div class="lblband" style="background:linear-gradient(120deg,'+p.color+',#2F6BFF)"><span class="bn">'+esc(p.name.toUpperCase())+'</span><span class="mat">PET</span></div>'+
    '<div class="lblrow"><div class="lblinfo">'+
      '<div class="ii"><div class="lk">BIG BAG N°</div><div class="bbno">'+esc(b.no)+'</div></div>'+
      '<div class="ii"><div class="lk">NET WEIGHT</div><div class="bbw">'+fmtNum(b.weightKg)+' kg</div></div>'+
      '<div class="ii"><div class="lk">DATE</div><div class="bbd">'+fmtDate(b.date)+'</div></div>'+
    '</div><div class="qrbox">'+qrSvg(link, big?380:230)+'<div class="scan">'+en.scan_me+'</div></div></div>'+
    '<div class="lblfoot">'+svg('scan')+' '+en.scan_hint_lbl+'</div>'+
  '</div>';
}
function sheetsHtml(bags, per, bottom){
  var out='', i;
  if (per===2 && bags.length===1 && bottom){ return '<div class="a4 two"><div class="half"></div><div class="cut"><span>✂ '+t('lbl_cut')+'</span></div><div class="half">'+labelHtml(bags[0],false)+'</div></div>'; }
  if (per===1){ for(i=0;i<bags.length;i++) out+='<div class="a4 one">'+labelHtml(bags[i],true)+'</div>'; return out; }
  for(i=0;i<bags.length;i+=2){
    out+='<div class="a4 two"><div class="half">'+labelHtml(bags[i],false)+'</div><div class="cut"><span>✂ '+t('lbl_cut')+'</span></div><div class="half">'+(bags[i+1]?labelHtml(bags[i+1],false):'')+'</div></div>';
  }
  return out;
}
function fitSheets(){
  if(!app) return; var w=app.querySelector('.sheets'); if(!w) return;
  var avail=w.parentNode.clientWidth, px=210*96/25.4, k=Math.min(1,avail/px);
  w.style.setProperty('--k', k);
  w.style.height=(w.querySelectorAll('.a4').length*(297*96/25.4+16)*k)+'px';
}
window.addEventListener('resize', function(){ fitSheets(); });
function markPrinted(list){ list.forEach(function(b){ if(b) b.printed=true; }); save(); }
function renderLabel(id){
  app.className='app';
  if (id && id.charAt(0)==='c' && id!=='batch'){ return renderContainerPdf(id.slice(1)); }
  if (id && id.charAt(0)==='a'){ return renderAnalysisPdf(id.slice(1)); }
  var s=db.settings, per=s.perSheet||2, bags, bar='', back;
  if (id==='sel'){
    bags=(pageBags._sel||[]).map(bagById).filter(Boolean).sort(function(x,y){ return db.bags.indexOf(x)-db.bags.indexOf(y); });
    back='#/bags';
    bar='<div class="lblopts"><b>'+bags.length+'</b> big bags · '+(per===2?Math.ceil(bags.length/2):bags.length)+' A4</div>';
  } else if (id==='batch'){
    bags=db.bags.filter(function(b){ return !b.printed && b.status!=='cancelled' && b.status!=='shipped'; });
    back='#/bags';
    bar='<div class="lblopts"><b>'+bags.length+'</b> '+t('lbl_batch_sub').replace('2 par feuille', per===2?'2 par feuille':'1 par feuille')+'</div>';
    if(!bags.length){ app.innerHTML='<div class="sheetwrap"><div class="noprint-bar"><a class="btn sec sm" href="#/bags">'+t('back')+'</a></div><div class="card" style="text-align:center;color:var(--muted)">✓ 0</div></div>'; return; }
  } else {
    var b=bagById(id);
    if (!b){ app.innerHTML='<div class="main">—</div>'; return; }
    back='#/bag/'+b.id; bags=[b];
    if (per===2){
      var live=function(x){ return x.status!=='cancelled' && x.status!=='shipped'; };
      if (renderLabel._for!==b.id){ renderLabel._for=b.id; renderLabel._pos='top'; renderLabel._use={a:true,b:true};
        var idx=db.bags.indexOf(b), pick=null, k;
        for(k=idx-1;k>=0;k--){ if(live(db.bags[k]) && !db.bags[k].printed){ pick=db.bags[k]; break; } }   // big bag précédent en attente
        if(!pick) for(k=idx+1;k<db.bags.length;k++){ if(live(db.bags[k])){ pick=db.bags[k]; break; } }      // sinon le suivant
        if(!pick) for(k=idx-1;k>=0;k--){ if(live(db.bags[k])){ pick=db.bags[k]; break; } }                  // sinon le précédent
        renderLabel._second = pick ? pick.id : 'none'; }
      var sec=renderLabel._second, other=(sec!=='none'&&sec!=='same')?bagById(sec):null;
      var pair = other ? (db.bags.indexOf(other)<db.bags.indexOf(b) ? [other,b] : [b,other]) : (sec==='same'?[b,b]:[b]);
      var use=renderLabel._use;
      var cand=db.bags.filter(function(x){ return x.id!==b.id && live(x); }).slice(-40).reverse();
      bar='<div class="lblopts"><label>'+t('lbl_which')+'</label>'+
        pair.map(function(x,n){ var key=n===0?'a':'b'; return '<label class="lchk"><input type="checkbox" data-use="'+key+'"'+(use[key]?' checked':'')+'> <b>'+esc(x.no)+'</b> · '+esc(product(x.productId).name)+' · '+fmtKg(x.weightKg)+(x.printed?' <span class="chip ok" style="font-size:10px">'+t('printed')+'</span>':'')+'</label>'; }).join('')+
        '<label style="margin-top:10px">'+t('lbl_second')+'</label><select id="lsec">'+
        cand.map(function(x){ var r=db.bags.indexOf(x)>db.bags.indexOf(b)?t('next_s'):t('prev_s'); return '<option value="'+x.id+'"'+(sec===x.id?' selected':'')+'>'+esc(x.no)+' · '+esc(product(x.productId).name)+' ('+r+(x.printed?', '+t('printed'):'')+')</option>'; }).join('')+
        '<option value="none"'+(sec==='none'?' selected':'')+'>'+t('lbl_none')+'</option>'+
        '<option value="same"'+(sec==='same'?' selected':'')+'>'+t('lbl_same')+'</option></select>';
      bags=pair.filter(function(x,n){ return use[n===0?'a':'b']; });
      if (bags.length===1) bar+='<label style="margin-top:10px">'+t('lbl_pos')+'</label><div class="seg" id="lpos"><button type="button" data-pos="top" class="'+(renderLabel._pos!=='bot'?'on':'')+'">'+t('lbl_top')+'</button><button type="button" data-pos="bot" class="'+(renderLabel._pos==='bot'?'on':'')+'">'+t('lbl_bot')+'</button></div>';
      bar+='</div>';
      if (!bags.length) bags=[];
    }
  }
  app.innerHTML =
  '<div class="sheetwrap">'+
  '<div class="noprint-bar"><a class="btn sec sm" href="'+back+'">'+t('back')+'</a><button class="btn sm" id="doPrint">'+svg('print')+' '+t('print')+'</button></div>'+
  '<div class="noprint">'+bar+'</div>'+
  (bags.length?'<div class="sheetsbox"><div class="sheets">'+sheetsHtml(bags, per, renderLabel._pos==='bot' && id!=='batch' && id!=='sel')+'</div></div>':'<div class="card" style="text-align:center;color:var(--muted)">0</div>')+'</div>';
  fitSheets();
  var ls=document.getElementById('lsec'); if(ls) ls.onchange=function(){ renderLabel._second=ls.value; renderLabel._use={a:true,b:true}; render(); };
  app.querySelectorAll('[data-use]').forEach(function(c){ c.onchange=function(){ renderLabel._use[c.getAttribute('data-use')]=c.checked; render(); }; });
  app.querySelectorAll('[data-pos]').forEach(function(x){ x.onclick=function(){ renderLabel._pos=x.getAttribute('data-pos'); render(); }; });
  document.getElementById('doPrint').onclick=function(){ if(!bags.length) return; markPrinted(bags); window.print(); };
}
function renderContainerPdf(cid){
  var c = db.containers.filter(function(x){return x.id===cid;})[0];
  if (!c){ app.innerHTML='<div class="main">—</div>'; return; }
  var bags=c.bagIds.map(function(id){return bagById(id);}).filter(Boolean);
  var tot=bags.reduce(function(s,b){return s+Number(b.weightKg);},0); var s=db.settings;
  var rows=bags.map(function(b,i){ var p=product(b.productId); return '<tr><td class="num">'+(i+1)+'</td><td class="num">'+esc(b.no)+'</td><td>'+esc(p.name)+'</td><td class="num" style="text-align:end">'+fmtNum(b.weightKg)+' kg</td></tr>'; }).join('');
  app.innerHTML='<div style="max-width:760px;margin:0 auto;padding:20px"><div class="noprint" style="display:flex;gap:10px;justify-content:space-between;margin-bottom:14px"><a class="btn sec sm" href="#/container/'+c.id+'">'+t('back')+'</a><button class="btn sm" data-print="1">'+t('print')+'</button></div>'+
    '<div class="label-sheet" style="background:#fff;border-radius:16px;box-shadow:0 10px 30px rgba(11,31,51,.12);padding:36px">'+
    '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:20px"><div style="display:flex;gap:12px;align-items:center">'+mark(48)+'<div>'+logoText(22)+'</div></div><div style="text-align:end"><div style="font-weight:700;font-size:18px">'+esc(c.no)+'</div><div style="font-size:13px;color:var(--muted)">'+t('lot')+' '+esc(c.lot||'—')+'</div></div></div>'+
    '<table><thead><tr><th>#</th><th>'+t('bagno')+'</th><th>'+t('product')+'</th><th style="text-align:end">'+t('net')+'</th></tr></thead><tbody>'+rows+'</tbody></table>'+
    '<div style="display:flex;justify-content:space-between;margin-top:16px;font-size:16px;font-weight:700;border-top:2px solid #14123B;padding-top:12px"><span>'+bags.length+' big bags</span><span>'+t('total')+' : '+fmtNum(tot)+' kg</span></div>'+
    '</div></div>';
}

function renderAnalysisPdf(pid){
  var p=product(pid);
  var a=db.analyses.filter(function(x){return x.productId===pid;}).sort(function(x,y){return y.version-x.version;})[0];
  if (!a){ app.innerHTML='<div class="main">—</div>'; return; }
  var ok=analysisConform(a), s=db.settings;
  var rows=['iv','hu','de','co'].map(function(k){ var v=a.values[k], has=v!=='' && v!=null, good=has&&evalParam(k,v);
    return '<tr><td>'+esc(t(k))+'</td><td class="num" style="text-align:end">'+(has?esc(v):'—')+' '+TH[k].unit+'</td><td class="num" style="text-align:end">'+TH[k].txt+' '+TH[k].unit+'</td><td style="text-align:end;font-weight:700;color:'+(good?'#067a50':'#E11D48')+'">'+(has?(good?'OK':t('nonconform')):'—')+'</td></tr>'; }).join('');
  app.innerHTML='<div style="max-width:760px;margin:0 auto;padding:20px"><div class="noprint" style="display:flex;gap:10px;justify-content:space-between;margin-bottom:14px"><a class="btn sec sm" href="#/analysis/'+pid+'">'+t('back')+'</a><button class="btn sm" data-print="1">'+svg('print')+' '+t('download_pdf')+'</button></div>'+
    '<div class="label-sheet" style="background:#fff;border-radius:16px;box-shadow:0 10px 30px rgba(11,31,51,.12);padding:36px">'+
    '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:20px"><div style="display:flex;gap:12px;align-items:center">'+mark(48)+'<div>'+logoText(22)+'<div style="font-size:12px;color:var(--muted)">'+esc(s.address||'Recycled PET')+'</div></div></div><div style="text-align:end"><div style="font-weight:700;font-size:18px">'+esc(t('analysis_pdf'))+'</div><div style="font-size:13px;color:var(--muted)">'+esc(p.name)+' · '+t('version')+' '+a.version+' · '+fmtDate(a.date)+'</div></div></div>'+
    '<div class="banner '+(ok?'ok':'bad')+'" style="margin-bottom:16px"><div class="bc">'+svg(ok?'check':'flask')+'</div><div><div class="bt">'+(ok?t('compliant'):t('noncompliant'))+'</div><div class="bs">'+esc(p.name)+'</div></div></div>'+
    '<table><thead><tr><th>'+t('param')+'</th><th style="text-align:end">'+t('result')+'</th><th style="text-align:end">'+t('threshold')+'</th><th style="text-align:end"></th></tr></thead><tbody>'+rows+'</tbody></table>'+
    '</div></div>';
}

/* ----- client (public) ----- */
function renderClient(d){
  var data=null;
  try { data = JSON.parse(decodeURIComponent(escape(atob(d)))); } catch(e){}
  if (!data){ app.innerHTML='<div style="padding:40px;text-align:center;color:var(--muted)">QR ?</div>'; return; }
  if (!renderClient._lang) renderClient._lang = lang;
  var L = renderClient._lang; var dict = I18N[L]||I18N.fr; var rtl=!!RTL[L];
  function tt(k){ return dict[k]||I18N.fr[k]; }
  var langbtns = LANG_ORDER.map(function(l){ return '<button class="'+(l===L?'on':'')+'" data-cl="'+l+'">'+langLabel(l)+'</button>'; }).join('');
  var a = data.a;
  var unlocked = !a || !a.pr || renderClient._ok;
  var MC={iv:'pt-iv',hu:'pt-hu',de:'pt-de',co:'pt-co'};
  var analysisBody;
  if (!a){ analysisBody='<div style="color:var(--muted);padding:12px 0;text-align:center">'+tt('no_analysis')+'</div>'; }
  else if (!unlocked){
    analysisBody='<div class="cunlockbox"><div style="width:52px;height:52px;border-radius:50%;background:var(--okbg);color:var(--violet);display:flex;align-items:center;justify-content:center;margin:0 auto 10px"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg></div>'+
      '<div style="font-size:14px;color:var(--muted);margin-bottom:10px">'+tt('protected_msg')+'</div>'+
      '<input id="ccode" inputmode="numeric" placeholder="••••"><button class="btn" id="cunlock">'+tt('open')+'</button></div>';
  } else {
    var ok = analysisConformSnapshot(a.val);
    var tiles=['iv','hu','de','co'].map(function(k){ var good=evalParam(k, a.val[k]);
      return '<div class="ptile '+(good?MC[k]:'pt-bad')+'"><div class="k">'+tt(k)+'</div><div class="v" dir="ltr">'+esc(a.val[k])+'<span class="u"> '+TH[k].unit+'</span></div></div>';
    }).join('');
    analysisBody='<div class="banner '+(ok?'ok':'bad')+'" style="margin-bottom:12px"><div class="bc">'+svg(ok?'check':'flask')+'</div><div><div class="bt">'+(ok?tt('compliant'):tt('noncompliant'))+'</div><div class="bs">'+tt('analysis_sheet')+' '+(a.dt?(''+a.dt).slice(0,4):'')+'</div></div></div>'+
      '<div class="ptiles">'+tiles+'</div>'+
      '<button class="btn" style="margin-top:14px" data-print="1">'+svg('print')+' '+tt('download_pdf')+'</button>';
  }
  var BACKAPP={fr:'← Retour à l\'application',en:'← Back to the app',ar:'→ العودة إلى التطبيق',es:'← Volver a la aplicación',tr:'← Uygulamaya dön'};
  var staffBar = session ? '<a href="#/dashboard" class="staffbar">'+(BACKAPP[L]||BACKAPP.fr)+'</a>' : '';
  app.innerHTML='<div class="client"'+(rtl?' dir="rtl"':'')+' style="font-family:'+(rtl?"'IBM Plex Sans Arabic',Inter,sans-serif":'inherit')+'">'+staffBar+
    '<div class="chero"><div class="logo-card">'+mark(34)+'</div><h1>'+esc(data.c||'SDO Export')+'</h1><div class="csub">Recycled PET · '+tt('product_sheet')+'</div>'+
      '<div class="langs" dir="ltr">'+langbtns+'</div></div>'+
    '<div class="cwrap"><div class="ccard">'+
      '<div class="ppill"><span class="dot" style="background:'+(data.col||'#2F6BFF')+'"></span>'+esc(data.p)+'</div>'+
      '<div class="cno" dir="ltr">'+esc(data.n)+'</div>'+
      '<div class="cfields" dir="ltr"><div class="cf"><div class="k">'+tt('net').toUpperCase()+'</div><div class="v">'+fmtKgL(data.w,L)+'</div></div>'+
        '<div class="cf"><div class="k">'+tt('date').toUpperCase()+'</div><div class="v">'+fmtDate(data.d)+'</div></div>'+
        '<div class="cf"><div class="k">'+tt('material').toUpperCase()+'</div><div class="v">PET</div></div></div>'+
      '<div style="height:16px"></div>'+analysisBody+
      '<div class="cfoot"><b>'+esc(data.c)+'</b><span>'+esc(data.addr||'Factory address · Algeria')+'</span></div>'+
    '</div></div></div>';
  app.querySelectorAll('[data-cl]').forEach(function(b){ b.onclick=function(){ renderClient._lang=b.getAttribute('data-cl'); renderClient(d); }; });
  var cu=document.getElementById('cunlock'); if(cu) cu.onclick=function(){ var v=document.getElementById('ccode').value.trim(); if(v===String(a.pr)){ renderClient._ok=true; renderClient(d); } else { toast(tt('wrongpin')); } };
}
function analysisConformSnapshot(val){ return ['iv','hu','de','co'].every(function(k){ return evalParam(k, val[k]); }); }
function fmtKgL(n,L){ var x=Number(n)||0; return (L==='en'?x.toLocaleString('en-US'):x.toLocaleString('fr-FR'))+' kg'; }

/* ---------- common bindings ---------- */
function bindCommon(){
  app.querySelectorAll('[data-href]').forEach(function(el){ el.onclick=function(){ go(el.getAttribute('data-href').replace(/^#/,'')); }; });
  var la;
  // dashboard search → bags
  var ds=document.getElementById('dsearch'); if(ds){ ds.onclick=function(){ go('/bags'); }; }
  // language picker (settings)
  app.querySelectorAll('[data-setlang]').forEach(function(b){ b.onclick=function(){ setLang(b.getAttribute('data-setlang')); }; });
  // container capacity switch
  app.querySelectorAll('[data-size]').forEach(function(b){ b.onclick=function(){ var cid=b.getAttribute('data-cid'); var sz=+b.getAttribute('data-size'); var c=db.containers.filter(function(x){return x.id===cid;})[0]; if(!c||c.status==='closed') return; if(c.bagIds.length>sz){ toast(t('complete')); return; } c.size=sz; save(); render(); }; });
  // logout
  app.querySelectorAll('[data-act="logout"]').forEach(function(b){ b.onclick=function(){ session=null; sessionStorage.removeItem(LS_SESS); go('/login'); render(); }; });
  // new bag
  var nw=document.getElementById('nw'); if(nw){ nw.oninput=function(){ pageNew._w=nw.value; }; }
  app.querySelectorAll('[data-p]').forEach(function(b){ b.onclick=function(){ pageNew._p=b.getAttribute('data-p'); render(); var x=document.getElementById('nw'); if(x) x.focus(); }; });
  var sb=document.getElementById('saveBag'); if(sb) sb.onclick=function(){ doSaveBag(false); };
  app.querySelectorAll('[data-numode]').forEach(function(b){ b.onclick=function(){ pageNew._manual = b.getAttribute('data-numode')==='manual'; render(); var x=document.getElementById('nno'); if(x) x.focus(); }; });
  var nno=document.getElementById('nno'); if(nno){ nno.oninput=function(){ pageNew._no=nno.value; }; }
  var pin=document.getElementById('photoIn');
  app.querySelectorAll('[data-photo]').forEach(function(b){ b.onclick=function(){ if(!pin) return; pin.setAttribute('data-v', b.getAttribute('data-photo')); pin.value=''; pin.click(); }; });
  if (pin) pin.onchange=function(){ var f=pin.files&&pin.files[0]; if(!f) return; var v=pin.getAttribute('data-v')||'i';
    readPhoto(f, function(src){ pageNew._photos=(pageNew._photos||[]).concat([{v:v,src:src}]); render(); toast(t('photo_added')); }); };
  app.querySelectorAll('[data-delphoto]').forEach(function(b){ b.onclick=function(){ pageNew._photos.splice(+b.getAttribute('data-delphoto'),1); render(); }; });
  var sp=document.getElementById('savePrint'); if(sp) sp.onclick=function(){ doSaveBag(true); };
  // bags search
  var bq=document.getElementById('bq'); if(bq){ bq.oninput=function(){ pageBags._q=bq.value; pageBags._n=50; clearTimeout(pageBags._tm); pageBags._tm=setTimeout(function(){ render(); var x=document.getElementById('bq'); if(x){ x.focus(); x.setSelectionRange(x.value.length,x.value.length); } }, 180); }; }
  app.querySelectorAll('[data-act="selMode"]').forEach(function(b){ b.onclick=function(){ pageBags._selMode=true; pageBags._sel=[]; render(); }; });
  app.querySelectorAll('[data-act="selCancel"]').forEach(function(b){ b.onclick=function(){ pageBags._selMode=false; pageBags._sel=[]; render(); }; });
  app.querySelectorAll('[data-act="selPrint"]').forEach(function(b){ b.onclick=function(){ if(!(pageBags._sel||[]).length) return; go('/print/sel'); }; });
  app.querySelectorAll('[data-sel]').forEach(function(r){ r.onclick=function(){ var id=r.getAttribute('data-sel'), a=pageBags._sel||(pageBags._sel=[]), i=a.indexOf(id); if(i>=0) a.splice(i,1); else a.push(id); var y=window.scrollY; render(); window.scrollTo(0,y); }; });
  app.querySelectorAll('[data-act="moreBags"]').forEach(function(b){ b.onclick=function(){ var y=window.scrollY; pageBags._n+=100; render(); window.scrollTo(0,y); }; });
  // cancel bag
  app.querySelectorAll('[data-act="cancelBag"]').forEach(function(b){ b.onclick=function(){ askBox(t('cancel_q'), function(){ var bag=bagById(b.getAttribute('data-id')); bag.status='cancelled'; save(); render(); }, true); }; });
  // analyses
  app.querySelectorAll('#saveSheet,#pubSheet').forEach(function(){});
  var ss=document.getElementById('saveSheet'); if(ss) ss.onclick=function(){ saveSheet(false); };
  var ps=document.getElementById('pubSheet'); if(ps) ps.onclick=function(){ saveSheet(true); };
  app.querySelectorAll('[data-k]').forEach(function(){});
  var aInputs=app.querySelectorAll('[data-k]');
  // analysis value live
  if (pageAnalysis._a && parseHash().parts[0]==='analysis'){ app.querySelectorAll('.metric [data-k]').forEach(function(inp){ inp.oninput=function(){ pageAnalysis._a.values[inp.getAttribute('data-k')]=inp.value.trim(); refreshMetric(inp); }; }); }
  // containers
  app.querySelectorAll('[data-act="newCont"]').forEach(function(b){ b.onclick=newContainer; });
  app.querySelectorAll('[data-act="pickBag"]').forEach(function(b){ b.onclick=function(){ pickBag(b.getAttribute('data-id')); }; });
  app.querySelectorAll('[data-act="closeCont"]').forEach(function(b){ b.onclick=function(){ var id=b.getAttribute('data-id'); askBox(t('close_q'), function(){ var c=db.containers.filter(function(x){return x.id===id;})[0]; c.status='closed'; c.closedBy=session.name; c.closedAt=nowStamp(); c.bagIds.forEach(function(bid){ var bb=bagById(bid); if(bb) bb.status='shipped'; }); save(); render(); }); }; });
  app.querySelectorAll('[data-act="reopenCont"]').forEach(function(b){ b.onclick=function(){ var c=db.containers.filter(function(x){return x.id===b.getAttribute('data-id');})[0]; c.status='open'; c.bagIds.forEach(function(bid){ var bb=bagById(bid); if(bb) bb.status='reserved'; }); save(); render(); }; });
  app.querySelectorAll('[data-act="contPdf"]').forEach(function(b){ b.onclick=function(){ containerPdf(b.getAttribute('data-id')); }; });
  app.querySelectorAll('[data-act="contShare"]').forEach(function(b){ b.onclick=function(){ shareContainer(b.getAttribute('data-id')); }; });
  // settings
  var sc=document.getElementById('saveCompany'); if(sc) sc.onclick=function(){ db.settings.company=document.getElementById('scompany').value; db.settings.prefix=document.getElementById('sprefix').value; db.settings.pdfLang=document.getElementById('spdf').value; db.settings.address=document.getElementById('saddr').value; var spu=document.getElementById('spub'); if(spu) db.settings.publicUrl=spu.value.trim(); save(); toast(t('saved')); };
  app.querySelectorAll('[data-act="addProduct"]').forEach(function(b){ b.onclick=addProduct; });
  app.querySelectorAll('[data-act="delProduct"]').forEach(function(b){ b.onclick=function(){ db.products=db.products.filter(function(p){return p.id!==b.getAttribute('data-id');}); save(); render(); }; });
  app.querySelectorAll('[data-act="addUser"]').forEach(function(b){ b.onclick=addUser; });
  app.querySelectorAll('[data-act="editPin"]').forEach(function(b){ b.onclick=function(){ var u=db.users.filter(function(x){return x.id===b.getAttribute('data-id');})[0]; if(!u) return;
    modal('<h2 style="margin:0 0 6px">PIN · '+esc(u.name)+'</h2><div class="field"><label>Nouveau code PIN (4 chiffres)</label><input id="npin" inputmode="numeric" maxlength="4" placeholder="0000"></div><div class="lerr" id="npinErr" style="color:var(--bad);min-height:18px"></div><div style="display:flex;gap:10px"><button class="btn sec" data-close="1">'+t('back')+'</button><button class="btn" id="savePin">'+t('save')+'</button></div>');
    document.getElementById('savePin').onclick=function(){ var v=document.getElementById('npin').value.trim(), er=document.getElementById('npinErr');
      if(!/^\d{4}$/.test(v)){ er.textContent='4 chiffres'; return; }
      if(db.users.some(function(x){return x.id!==u.id && x.pin===v;})){ er.textContent='Ce PIN est déjà utilisé'; return; }
      u.pin=v; save(); closeModal(); toast(t('saved')); render(); }; }; });
  app.querySelectorAll('[data-act="delUser"]').forEach(function(b){ b.onclick=function(){ db.users=db.users.filter(function(u){return u.id!==b.getAttribute('data-id');}); save(); render(); }; });
  app.querySelectorAll('[data-act="exportData"]').forEach(function(b){ b.onclick=exportData; });
  app.querySelectorAll('[data-per]').forEach(function(b){ b.onclick=function(){ db.settings.perSheet=+b.getAttribute('data-per'); save(); render(); }; });
  app.querySelectorAll('[data-act="resetData"]').forEach(function(b){ b.onclick=function(){ askBox(t('reset_q'), function(){ db=seed(); save(); go('/dashboard'); render(); }, true); }; });
  app.querySelectorAll('[data-act="emptyData"]').forEach(function(b){ b.onclick=function(){ askBox('Effacer tous les big bags, conteneurs et analyses d\'exemple, et démarrer avec une appli vide ? Les produits, utilisateurs et paramètres sont gardés.', function(){ db.bags=[]; db.containers=[]; db.analyses=[]; db.counters={bag:0,cont:1}; save(); toast(t('saved')); go('/dashboard'); render(); }, true); }; });
  var imp=document.getElementById('impFile'); if(imp) imp.onchange=function(e){ var f=e.target.files[0]; if(!f) return; var rd=new FileReader(); rd.onload=function(){ try{ var nd=JSON.parse(rd.result); if(!nd || !nd.settings || !Array.isArray(nd.bags) || !Array.isArray(nd.products) || !Array.isArray(nd.users)) throw new Error('bad'); askBox('Remplacer toutes les données de cette tablette par cette sauvegarde ?', function(){ db=nd; save(); toast(t('saved')); render(); }, true); }catch(x){ toast('Fichier de sauvegarde invalide'); } }; rd.readAsText(f); };
}
function refreshMetric(inp){
  var k=inp.getAttribute('data-k'), val=inp.value.trim(), has=val!=='', ok=has&&evalParam(k,val), m=MET[k];
  var col=!has?'#B8C6CE':(ok?m.c:'var(--bad)');
  var box=inp.closest('.metric'); inp.style.color=col; var mv=box.querySelector('.mv'); if(mv) mv.style.color=col;
  var bar=box.querySelector('.bar i'); if(bar){ bar.style.width=Math.round(metricFill(k,val)*100)+'%'; bar.style.background=has?(ok?m.bg:'#FF4D6D'):'#D7D5EA'; }
  var st=box.querySelector('.mb span:last-child'); if(st){ st.className=ok?'okt':(has?'badt':''); st.textContent=has?(ok?'OK':t('nonconform')):'—'; }
  var allok=analysisConform(pageAnalysis._a), bn=app.querySelector('.banner');
  if(bn){ bn.className='banner '+(allok?'ok':'bad'); var bc=bn.querySelector('.bc'); if(bc) bc.innerHTML=svg(allok?'check':'flask'); var bt=bn.querySelector('.bt'); if(bt) bt.textContent=allok?t('compliant'):t('noncompliant'); var bs=bn.querySelector('.bs'); if(bs) bs.textContent=allok?t('all_ok'):t('nonconform'); }
}
function saveSheet(publish){
  var a=pageAnalysis._a;
  a.protectedBy = document.getElementById('prot').checked ? (document.getElementById('protcode').value.trim()||'0000') : '';
  if (publish){ a.published=true; if(!a._new){ a.version = a.version; } a.date=today(); }
  if (a._new){ delete a._new; db.analyses.push(a); }
  save(); toast(publish?t('validated'):t('sheet_saved'));
  if (publish) go('/analyses'); else go('/print/a'+a.productId);
}
function addProduct(){
  modal('<h2 style="margin:0 0 14px">'+t('add_product')+'</h2><div class="field"><label>'+t('name')+'</label><input id="pn"></div><div class="field"><label>'+t('product')+'</label><input id="pc" type="color" value="#4BA9E0" style="height:48px"></div><div style="display:flex;gap:10px"><button class="btn sec" data-close="1">'+t('back')+'</button><button class="btn" id="addP">'+t('save')+'</button></div>');
  document.getElementById('addP').onclick=function(){ var n=document.getElementById('pn').value.trim(); if(!n) return; db.products.push({id:uid('p'),name:n,color:document.getElementById('pc').value}); save(); closeModal(); render(); };
}
function addUser(){
  modal('<h2 style="margin:0 0 14px">'+t('add_user')+'</h2><div class="field"><label>'+t('name')+'</label><input id="un"></div>'+
    '<div class="field"><label>'+t('role')+'</label><select id="ur"><option value="prod">'+roleName('prod')+'</option><option value="sec">'+roleName('sec')+'</option><option value="lab">'+roleName('lab')+'</option><option value="admin">'+roleName('admin')+'</option></select></div>'+
    '<div class="field"><label>'+t('shift')+'</label><input id="us" placeholder="Matin / Nuit"></div>'+
    '<div class="field"><label>PIN</label><input id="up" inputmode="numeric" maxlength="4" placeholder="0000"></div>'+
    '<div style="display:flex;gap:10px"><button class="btn sec" data-close="1">'+t('back')+'</button><button class="btn" id="addU">'+t('save')+'</button></div>');
  document.getElementById('addU').onclick=function(){ var n=document.getElementById('un').value.trim(); var p=document.getElementById('up').value.trim(); if(!n||p.length!==4) return; db.users.push({id:uid('u'),name:n,role:document.getElementById('ur').value,shift:document.getElementById('us').value.trim(),pin:p}); save(); closeModal(); render(); };
}
function exportData(){
  var blob=new Blob([JSON.stringify(db,null,2)],{type:'application/json'});
  var a=document.createElement('a'); a.href=URL.createObjectURL(blob); a.download='sdo-sauvegarde-'+today()+'.json'; a.click();
}
function shareContainer(cid){
  var c=db.containers.filter(function(x){return x.id===cid;})[0];
  var bags=c.bagIds.map(function(id){return bagById(id);}).filter(Boolean);
  var tot=bags.reduce(function(s,b){return s+Number(b.weightKg);},0);
  var txt=db.settings.company+'\n'+t('container')+' '+c.no+(c.lot?' · '+t('lot')+' '+c.lot:'')+'\n'+bags.length+' big bags · '+fmtNum(tot)+' kg';
  if (navigator.share){ navigator.share({title:c.no, text:txt}).catch(function(){}); }
  else { navigator.clipboard && navigator.clipboard.writeText(txt); toast('✓'); }
}


/* ---------- verrou d'entretien (licence par tablette) ----------
   La licence (code tablette + date de fin) est signée avec une clé privée.
   Cette clé privée n'existe dans l'appli que chiffrée par le mot de passe de maintenance.
   Sans ce mot de passe, impossible de fabriquer une licence valide. */
var MX_PUB = {"kty": "EC", "crv": "P-256", "x": "ikykuYXrDQpCuhKKC-YPY8KxrUokYjH_72xc8Nto8nQ", "y": "y4aNiiRlg_ARf4AlbpnyFTUafk-4rj2JKLeiRQEIG3A"};
var MX_ENC0 = {"s": "oMQb3KF+DNih2p3o+RKYXQ==", "i": "mNvIyoYckiqbehB4", "c": "7KXfUiFgvZzuWjXF0MAbijsR2JXxJwrnm0KwHww/7mTPACb20yUeT4m9FqAC1FH99dw4cy2QL9p9Hde7d0V/yzzz/8513ldfCgR1HVjkgMQ5vC3wercsmKz/qTTkpJK5jwcvZoXBj5ovd5Y5U+vkEeRVvhCnDB9uUnJ2K+5Tt5LQgQTvJ3ma1QDkpDYLDNv5k36lqAf+7ckk8g=="};
var MX_KL='sdo_k1', MX_KD='sdo_k2', MX_KT='sdo_k3', MX_KE='sdo_k4', MX_KT2='sdo_ux', MX_KF='sdo_k5';
var MX_IT = 310000;
var mxLocked = true, mxReady = false, mxForce = false, mxPanel = null, mxBusy = false;
var SUB = (window.crypto && window.crypto.subtle) || null;
function b64e(buf){ var s='', a=new Uint8Array(buf); for(var i=0;i<a.length;i++) s+=String.fromCharCode(a[i]); return btoa(s); }
function b64d(str){ var s=atob(str), a=new Uint8Array(s.length); for(var i=0;i<s.length;i++) a[i]=s.charCodeAt(i); return a; }
function mxDevice(){
  var d=localStorage.getItem(MX_KD);
  if(!d){ var A='ABCDEFGHJKLMNPQRSTUVWXYZ23456789', r=crypto.getRandomValues(new Uint8Array(8)); d=''; for(var i=0;i<8;i++) d+=A[r[i]%A.length]; localStorage.setItem(MX_KD,d); }
  return d;
}
function mxLic(){ try{ return JSON.parse(localStorage.getItem(MX_KL)); }catch(e){ return null; } }
function mxMsg(l){ return 'SDO-LIC|'+l.d+'|'+l.u+'|'+l.n; }
function mxSeen(){ return Math.max(Number(localStorage.getItem(MX_KT))||0, Number(localStorage.getItem(MX_KT2))||0); }
function mxTouch(){ var n=Date.now(); if(n>mxSeen()){ localStorage.setItem(MX_KT,String(n)); localStorage.setItem(MX_KT2,String(n)); } }
function mxVerify(){
  var l=mxLic();
  if(!SUB || !l || !l.s) return Promise.resolve(false);
  return SUB.importKey('jwk', MX_PUB, {name:'ECDSA',namedCurve:'P-256'}, false, ['verify'])
    .then(function(k){ return SUB.verify({name:'ECDSA',hash:'SHA-256'}, k, b64d(l.s), new TextEncoder().encode(mxMsg(l))); })
    .then(function(ok){
      if(!ok) return false;
      var now=Date.now(), seen=Math.max(mxSeen(), Number(l.n)||0);
      if(l.d!==mxDevice()) return false;           // licence copiée d'une autre tablette
      if(now>=Number(l.u)) return false;            // licence expirée
      if(now < seen - 36*3600*1000) return false;   // horloge reculée
      return true;
    }).catch(function(){ return false; });
}
function mxCheck(){
  return mxVerify().then(function(ok){
    var changed = (!mxReady) || (mxLocked===ok);
    mxReady=true; if(ok) mxTouch(); mxLocked=!ok;
    if(changed && parseHash().parts[0]!=='c') render();
    return ok;
  });
}
function mxKeyFrom(pw, enc, usage){
  return SUB.importKey('raw', new TextEncoder().encode(pw), 'PBKDF2', false, ['deriveKey'])
    .then(function(b){ return SUB.deriveKey({name:'PBKDF2', salt:b64d(enc.s), iterations:MX_IT, hash:'SHA-256'}, b, {name:'AES-GCM',length:256}, false, usage); });
}
function mxTryOpen(pw, enc){
  return mxKeyFrom(pw, enc, ['decrypt'])
    .then(function(k){ return SUB.decrypt({name:'AES-GCM', iv:b64d(enc.i)}, k, b64d(enc.c)); })
    .then(function(pk8){ return SUB.importKey('pkcs8', pk8, {name:'ECDSA',namedCurve:'P-256'}, false, ['sign']).then(function(priv){
      // contrôle : la clé ouverte correspond bien à la clé publique de l'appli
      var probe=new TextEncoder().encode('SDO-PROBE');
      return SUB.sign({name:'ECDSA',hash:'SHA-256'}, priv, probe).then(function(sig){
        return SUB.importKey('jwk', MX_PUB, {name:'ECDSA',namedCurve:'P-256'}, false, ['verify']).then(function(pub){ return SUB.verify({name:'ECDSA',hash:'SHA-256'}, pub, sig, probe); });
      }).then(function(ok){ if(!ok) throw new Error('k'); return {priv:priv, pk8:pk8}; });
    }); });
}
function mxOpen(pw){
  var own=null; try{ own=JSON.parse(localStorage.getItem(MX_KE)); }catch(e){}
  var first = (own && own.c) ? mxTryOpen(pw, own) : Promise.reject();
  return first.catch(function(){ return mxTryOpen(pw, MX_ENC0); });  // le mot de passe principal reste toujours valable
}
function mxFails(){ try{ return JSON.parse(localStorage.getItem(MX_KF))||{n:0,w:0}; }catch(e){ return {n:0,w:0}; } }
function fmtDT(ms){ var d=new Date(ms); return fmtDate(d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0'))+' '+String(d.getHours()).padStart(2,'0')+':'+String(d.getMinutes()).padStart(2,'0'); }

function renderLock(){
  closeModal(); app.className='app';
  if(!mxReady){ app.innerHTML='<div class="mx-lock"></div>'; return; }
  if(mxPanel) return renderMxPanel();
  var dev=mxDevice(), ref='MX-'+new Date().getFullYear()+'-'+dev.slice(0,4);
  app.innerHTML='<div class="mx-lock"><form class="mx-box mx-long" id="mxF" autocomplete="off">'+
    '<div class="mx-ico">!</div>'+
    '<div class="mx-h">MAINTENANCE LOGICIEL OBLIGATOIRE</div>'+
    '<div class="mx-sub">Système suspendu · Licence d\'exploitation expirée</div>'+
    '<div class="mx-txt">'+
      '<p>La période de service de ce logiciel est arrivée à échéance. Conformément au contrat de licence, son utilisation est suspendue jusqu\'à la réalisation de la maintenance annuelle obligatoire.</p>'+
      '<p><b>Pour rétablir le fonctionnement :</b></p>'+
      '<ol><li>Ne pas réinitialiser la tablette, ne pas désinstaller l\'application et ne pas effacer ses données : toutes les données de production seraient définitivement perdues.</li>'+
      '<li>Contacter le fournisseur agréé du logiciel et lui communiquer le code appareil et la référence ci-dessous.</li>'+
      '<li>Remettre la tablette au fournisseur agréé : la maintenance, la vérification de l\'intégrité du système et la revalidation de la licence sont réalisées exclusivement par lui.</li></ol>'+
    '</div>'+
    '<div class="mx-ids"><div><span>Code appareil</span><b>'+esc(dev)+'</b></div><div><span>Référence</span><b>'+esc(ref)+'</b></div></div>'+
    '<div class="mx-warn">Toute tentative de modification, de copie ou de contournement est enregistrée et constitue une violation du contrat de licence.</div>'+
    '<div class="mx-en">MANDATORY SOFTWARE MAINTENANCE — The service period of this software has expired and its use is suspended. Do not reset the tablet or delete the app data. Contact your authorised supplier with the device code above. Any attempt to modify or bypass this software is logged.</div>'+
    '<label class="mx-t" for="mxP">Code de service fournisseur / Supplier service code</label>'+
    '<input id="mxP" type="password" autocomplete="new-password" autocapitalize="off" spellcheck="false">'+
  '</form></div>';
  var f=document.getElementById('mxF'), p=document.getElementById('mxP');
  setTimeout(function(){ p.focus(); }, 50);
  f.onsubmit=function(e){
    e.preventDefault(); if(mxBusy) return;
    var v=p.value; p.value='';
    if(!v){ if(mxForce){ mxForce=false; render(); } return; }
    var fl=mxFails(); if(Date.now()<fl.w){ mxShake(); return; }
    if(!SUB){ mxShake(); return; }
    mxBusy=true; p.disabled=true; f.classList.add('wait');
    mxOpen(v).then(function(k){
      mxBusy=false; localStorage.removeItem(MX_KF); mxPanel=k; render();
    }).catch(function(){
      mxBusy=false; p.disabled=false; f.classList.remove('wait');
      fl.n++; if(fl.n>=5) fl.w=Date.now()+30000*Math.pow(2,Math.min(fl.n-5,8));
      localStorage.setItem(MX_KF, JSON.stringify(fl)); mxShake(); p.focus();
    });
  };
}
function mxShake(){ var b=document.querySelector('.mx-box'); if(!b) return; b.classList.remove('shake'); void b.offsetWidth; b.classList.add('shake'); }

function renderMxPanel(){
  var l=mxLic(), dev=mxDevice(), now=Date.now();
  var cur = !l ? 'aucune licence' : (mxLocked ? 'expirée ou non valable' : 'valable jusqu\'au '+fmtDT(Number(l.u)));
  var opts=[['2m','2 minutes (test)'],['1','1 mois'],['3','3 mois'],['6','6 mois'],['12','1 an'],['24','2 ans'],['date','Jusqu\'à une date précise']];
  app.innerHTML='<div class="mx-lock"><div class="mx-panel">'+
    '<h2>Maintenance du logiciel</h2>'+
    '<div class="mx-row"><span>Code de cette tablette</span><b>'+esc(dev)+'</b></div>'+
    '<div class="mx-row"><span>Licence actuelle</span><b>'+esc(cur)+'</b></div>'+
    '<div class="mx-row"><span>Date et heure de la tablette</span><b>'+esc(fmtDT(now))+'</b></div>'+
    '<p class="mx-note">Vérifiez que la date et l\'heure de la tablette sont justes avant de valider.</p>'+
    '<label>Prolonger pour</label><select id="mxD">'+opts.map(function(o){ return '<option value="'+o[0]+'"'+(o[0]==='12'?' selected':'')+'>'+o[1]+'</option>'; }).join('')+'</select>'+
    '<div id="mxDateW" style="display:none"><label>Date de fin</label><input id="mxDate" type="date"></div>'+
    '<label>Nouveau mot de passe de maintenance (facultatif)</label><input id="mxN1" type="password" autocomplete="new-password" placeholder="8 caractères minimum">'+
    '<input id="mxN2" type="password" autocomplete="new-password" placeholder="Répéter le nouveau mot de passe">'+
    '<div class="mx-err" id="mxErr"></div>'+
    '<div class="mx-btns"><button class="mx-b2" id="mxCancel" type="button">Annuler</button><button class="mx-b1" id="mxOk" type="button">Valider et relancer</button></div>'+
  '</div></div>';
  var sel=document.getElementById('mxD');
  sel.onchange=function(){ document.getElementById('mxDateW').style.display = sel.value==='date'?'block':'none'; };
  document.getElementById('mxCancel').onclick=function(){ mxPanel=null; mxForce=false; render(); };
  document.getElementById('mxOk').onclick=mxSave;
}
function mxSave(){
  var err=document.getElementById('mxErr'); err.textContent='';
  var v=document.getElementById('mxD').value, now=Date.now(), until;
  if(v==='2m') until=now+2*60*1000;
  else if(v==='date'){ var dv=document.getElementById('mxDate').value; if(!dv){ err.textContent='Choisissez une date.'; return; } until=new Date(dv+'T23:59:59').getTime(); }
  else { var d=new Date(now); d.setMonth(d.getMonth()+Number(v)); until=d.getTime(); }
  if(!(until>now)){ err.textContent='La date de fin doit être dans le futur.'; return; }
  var n1=document.getElementById('mxN1').value, n2=document.getElementById('mxN2').value;
  if(n1||n2){ if(n1.length<8){ err.textContent='Le nouveau mot de passe doit avoir au moins 8 caractères.'; return; } if(n1!==n2){ err.textContent='Les deux mots de passe ne sont pas identiques.'; return; } }
  var l={d:mxDevice(), u:until, n:now};
  var btn=document.getElementById('mxOk'); btn.disabled=true;
  SUB.sign({name:'ECDSA',hash:'SHA-256'}, mxPanel.priv, new TextEncoder().encode(mxMsg(l))).then(function(sig){
    l.s=b64e(sig);
    localStorage.setItem(MX_KL, JSON.stringify(l));
    localStorage.setItem(MX_KT, String(now)); localStorage.setItem(MX_KT2, String(now));
    if(!n1) return;
    var enc={s:b64e(crypto.getRandomValues(new Uint8Array(16))), i:b64e(crypto.getRandomValues(new Uint8Array(12)))};
    return mxKeyFrom(n1, enc, ['encrypt']).then(function(k){ return SUB.encrypt({name:'AES-GCM', iv:b64d(enc.i)}, k, mxPanel.pk8); })
      .then(function(ct){ enc.c=b64e(ct); localStorage.setItem(MX_KE, JSON.stringify(enc)); });
  }).then(function(){
    mxPanel=null; mxForce=false; mxReady=false; return mxCheck();
  }).then(function(){ toast('Licence enregistrée jusqu\'au '+fmtDT(until)); go('/'); render(); })
    .catch(function(){ btn.disabled=false; err.textContent='Erreur, réessayez.'; });
}

/* ---------- install prompt + boot ---------- */
window.addEventListener('beforeinstallprompt', function(e){ e.preventDefault(); deferredInstall=e; });
if ('serviceWorker' in navigator){ window.addEventListener('load', function(){ navigator.serviceWorker.register('sw.js').catch(function(){}); }); }
/* Clavier tablette : « Aller à / Entrée » ferme le clavier ; barre du bas cachée pendant la saisie (21/12) */
document.addEventListener('keydown', function(e){
  if (e.key!=='Enter' && e.keyCode!==13) return;
  var el=e.target; if(!el || el.tagName!=='INPUT') return;
  if (el.closest && el.closest('form')) return;   // formulaires (code de service) : comportement normal
  e.preventDefault(); el.blur();
});
function kbState(){
  var a=document.activeElement, typing=!!(a && (a.tagName==='TEXTAREA' || a.tagName==='SELECT' || (a.tagName==='INPUT' && !/^(checkbox|radio|button|submit|file|color)$/i.test(a.type))));
  var vv=window.visualViewport, small = vv ? (vv.height < window.innerHeight*0.8) : false;
  var touch=!!(window.matchMedia && window.matchMedia('(pointer:coarse)').matches);
  document.body.classList.toggle('kb', touch && (typing || small));
}
document.addEventListener('focusin', kbState);
document.addEventListener('focusout', function(){ setTimeout(kbState, 60); });
if (window.visualViewport) window.visualViewport.addEventListener('resize', kbState);
document.addEventListener('click', function(e){
  var c = e.target.closest ? e.target.closest('[data-close]') : null;
  if (c){ closeModal(); return; }
  var p = e.target.closest ? e.target.closest('[data-print]') : null;
  if (p){ window.print(); }
});
load().then(function(){ applyDir(); render(); mxCheck(); setInterval(mxCheck, 5000); });
document.addEventListener('visibilitychange', function(){ if(!document.hidden) mxCheck(); });

})();
