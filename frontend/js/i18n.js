/* ═══════════════════════════════════════════════════════════
   i18n.js  –  Multi-language support for Muses' Academy
   Languages: EN · ZH · TR · RU · TK · AR · ES · FR · DE
═══════════════════════════════════════════════════════════ */

const I18N_KEY = 'muses_lang';

const LANGS = [
  { code: 'en', name: 'English',   flag: '🇺🇸' },
  { code: 'zh', name: '中文',       flag: '🇨🇳' },
  { code: 'tr', name: 'Türkçe',    flag: '🇹🇷' },
  { code: 'ru', name: 'Русский',   flag: '🇷🇺' },
  { code: 'tk', name: 'Türkmen',   flag: '🇹🇲' },
  { code: 'ar', name: 'العربية',   flag: '🇸🇦' },
  { code: 'es', name: 'Español',   flag: '🇪🇸' },
  { code: 'fr', name: 'Français',  flag: '🇫🇷' },
  { code: 'de', name: 'Deutsch',   flag: '🇩🇪' },
];

const TRANSLATIONS = {

  en: {
    'nav.home': 'Home', 'nav.explore': 'Explore', 'nav.profile': 'Profile',
    'nav.createPost': 'Create Post', 'nav.createShort': 'Create',
    'nav.signOut': 'Sign Out', 'nav.notifications': 'Notifications', 'nav.saved': 'Saved',
    'nav.searchShort': 'Search',
    'feed.title': 'Your Feed', 'feed.forYou': 'For You', 'feed.following': 'Following',
    'feed.trending': 'Trending Categories', 'feed.whoToFollow': 'Who to Follow',
    'feed.noPosts': 'No posts yet',
    'feed.beFirst': 'Be the first to share your art!',
    'feed.followToSee': 'Follow some artists to see their work here.',
    'filter.all': 'All',
    'search.title': 'Explore',
    'search.placeholder': 'Search by title, content, or category…',
    'search.noResultsFor': 'No results for',
    'search.tryDifferent': 'Try different keywords or browse categories below.',
    'search.noCategoryPosts': 'No posts in this category yet',
    'search.beFirstPost': 'Be the first to post here!',
    'search.tips': 'Search Tips', 'search.topCategories': 'Top Categories',
    'search.tip1': '🎨 Search by art style', 'search.tip2': '📸 Find photographers by name',
    'search.tip3': '🎵 Discover music compositions', 'search.tip4': '✍️ Browse poetry collections',
    'search.tip5': '🖥️ Explore digital artworks',
    'search.emptyTitle': 'Search for artists and artworks',
    'search.emptyDesc': 'Type a keyword above to discover posts across all categories in Muses\' Academy.',
    'search.results': 'results', 'search.resultsFor': 'for',
    'search.resultsLabel': '{n} results',
    'post.like': 'Likes', 'post.save': 'Save', 'post.saved': 'Saved',
    'post.postSaved': 'Post saved!', 'post.postUnsaved': 'Post unsaved',
    'post.share': 'Share', 'post.views': 'Views', 'post.edit': 'Edit', 'post.delete': 'Delete',
    'post.comments': 'Comments', 'post.noComments': 'No comments yet – be the first!',
    'post.addComment': 'Write a comment…', 'post.addReply': 'Write a reply…',
    'post.reply': 'Reply', 'post.cancel': 'Cancel',
    'post.follow': 'Follow', 'post.following': 'Following', 'post.relatedPosts': 'Related Posts',
    'create.title': 'Create Post', 'create.subtitle': 'Share your creative work with the Academy',
    'create.titlePlaceholder': 'Your story begins with a title…', 'create.category': 'Category',
    'create.contentPlaceholder': 'Write your story… Use the toolbar for formatting. Markdown is supported.',
    'create.excerpt': 'Excerpt', 'create.excerptAuto': '(auto-generated if blank)',
    'create.excerptPlaceholder': 'A brief summary of your post…',
    'create.publish': 'Publish', 'create.publishing': 'Publishing…', 'create.draft': 'Draft',
    'create.publishStatus': 'Publish Status', 'create.coverImage': 'Cover Image',
    'create.coverHint': 'Click or drag to upload cover', 'create.media': 'Media (Images / Video / Audio)',
    'create.mediaHint': 'Attach media files', 'create.preview': 'Live Preview',
    'create.previewHint': 'Preview will appear here as you type…',
    'create.cancel': 'Cancel', 'create.saveChanges': 'Save Changes', 'create.saving': 'Saving…',
    'profile.posts': 'Posts', 'profile.saved': 'Saved', 'profile.liked': 'Liked',
    'profile.notifications': 'Notifications', 'profile.editProfile': 'Edit Profile',
    'profile.follow': 'Follow', 'profile.following': 'Following', 'profile.followers': 'Followers',
    'profile.noBio': 'No bio yet', 'profile.noPosts': 'No posts yet',
    'profile.noSaved': 'No saved posts', 'profile.noLiked': 'No liked posts yet',
    'profile.noNotifs': 'No notifications', 'profile.browseCategories': 'Browse Categories',
    'auth.signIn': 'Sign In', 'auth.joinAcademy': 'Join the Academy',
    'auth.welcomeBack': 'Welcome back',
    'auth.continueJourney': 'Sign in to continue your creative journey',
    'auth.createAccount': 'Create your account and start sharing your art',
    'auth.email': 'Email address', 'auth.password': 'Password',
    'auth.show': 'Show', 'auth.hide': 'Hide', 'auth.signingIn': 'Signing in…',
    'auth.noAccount': "Don't have an account?", 'auth.haveAccount': 'Already have an account?',
    'auth.backToHome': 'Back to home', 'auth.fullName': 'Full Name (optional)',
    'auth.username': 'Username', 'auth.creatingAccount': 'Creating account…',
    'auth.agreeText': 'I agree to share my art with respect and celebrate others' creativity in this community.',
    'auth.signInLink': 'Sign In to Muses\' Academy',
    'common.copyright': '© 2026 Muses\' Academy', 'common.motto': 'where artists find their muse',
    'common.searchPosts': 'Search posts…', 'common.admin': 'Admin', 'common.close': 'Close',
    'common.delete': 'Delete', 'common.deletePost': 'Delete Post',
    'common.deletePostConfirm': 'Are you sure you want to delete this post? This cannot be undone.',
    'common.deleteComment': 'Delete Comment', 'common.deleteCommentConfirm': 'Delete this comment?',
    'common.backToFeed': 'Back to Feed',
  },

  zh: {
    'nav.home': '主页', 'nav.explore': '探索', 'nav.profile': '我的主页',
    'nav.createPost': '创建帖子', 'nav.createShort': '创建',
    'nav.signOut': '退出', 'nav.notifications': '通知', 'nav.saved': '收藏',
    'nav.searchShort': '搜索',
    'feed.title': '我的动态', 'feed.forYou': '为你推荐', 'feed.following': '关注',
    'feed.trending': '热门分类', 'feed.whoToFollow': '关注推荐',
    'feed.noPosts': '暂无帖子', 'feed.beFirst': '成为第一个分享作品的人！',
    'feed.followToSee': '关注一些艺术家，在这里看到他们的作品。',
    'filter.all': '全部',
    'search.title': '探索', 'search.placeholder': '按标题、内容或分类搜索…',
    'search.noResultsFor': '没有找到相关结果：', 'search.tryDifferent': '尝试不同的关键词或浏览下面的分类。',
    'search.noCategoryPosts': '该分类暂无帖子', 'search.beFirstPost': '成为第一个发布的人！',
    'search.tips': '搜索提示', 'search.topCategories': '热门分类',
    'search.tip1': '🎨 按艺术风格搜索', 'search.tip2': '📸 按名字找摄影师',
    'search.tip3': '🎵 发现音乐作品', 'search.tip4': '✍️ 浏览诗歌集',
    'search.tip5': '🖥️ 探索数字艺术',
    'search.results': '条结果', 'search.resultsFor': '，关键词：', 'search.resultsLabel': '{n} 条结果',
    'post.like': '赞', 'post.save': '收藏', 'post.saved': '已收藏',
    'post.postSaved': '帖子已收藏！', 'post.postUnsaved': '已取消收藏',
    'post.share': '分享', 'post.views': '浏览', 'post.edit': '编辑', 'post.delete': '删除',
    'post.comments': '评论', 'post.noComments': '暂无评论 – 第一个留言吧！',
    'post.addComment': '写评论…', 'post.addReply': '写回复…',
    'post.reply': '回复', 'post.cancel': '取消',
    'post.follow': '关注', 'post.following': '已关注', 'post.relatedPosts': '相关帖子',
    'create.title': '创建帖子', 'create.subtitle': '与学院分享您的创意作品',
    'create.titlePlaceholder': '您的故事从标题开始…', 'create.category': '分类',
    'create.contentPlaceholder': '写下您的故事… 使用工具栏格式化。支持Markdown。',
    'create.excerpt': '摘要', 'create.excerptAuto': '（留空则自动生成）',
    'create.excerptPlaceholder': '帖子的简短摘要…',
    'create.publish': '发布', 'create.publishing': '发布中…', 'create.draft': '草稿',
    'create.publishStatus': '发布状态', 'create.coverImage': '封面图片',
    'create.coverHint': '点击或拖拽上传封面', 'create.media': '媒体（图片/视频/音频）',
    'create.mediaHint': '附加媒体文件', 'create.preview': '实时预览',
    'create.previewHint': '输入时预览将在此显示…',
    'create.cancel': '取消', 'create.saveChanges': '保存更改', 'create.saving': '保存中…',
    'profile.posts': '帖子', 'profile.saved': '收藏', 'profile.liked': '喜欢',
    'profile.notifications': '通知', 'profile.editProfile': '编辑资料',
    'profile.follow': '关注', 'profile.following': '已关注', 'profile.followers': '粉丝',
    'profile.noBio': '暂无简介', 'profile.noPosts': '暂无帖子',
    'profile.noSaved': '暂无收藏帖子', 'profile.noLiked': '暂无喜欢的帖子',
    'profile.noNotifs': '暂无通知', 'profile.browseCategories': '浏览分类',
    'auth.signIn': '登录', 'auth.joinAcademy': '加入学院',
    'auth.welcomeBack': '欢迎回来', 'auth.continueJourney': '登录继续您的创意之旅',
    'auth.createAccount': '创建账号并开始分享您的艺术',
    'auth.email': '电子邮件地址', 'auth.password': '密码',
    'auth.show': '显示', 'auth.hide': '隐藏', 'auth.signingIn': '登录中…',
    'auth.noAccount': '没有账号？', 'auth.haveAccount': '已有账号？',
    'auth.backToHome': '返回主页', 'auth.fullName': '全名（可选）',
    'auth.username': '用户名', 'auth.creatingAccount': '创建账号中…',
    'auth.agreeText': '我同意尊重地分享我的艺术，并在这个社区中欣赏他人的创意。',
    'auth.signInLink': '登录到 Muses\' Academy',
    'common.copyright': '© 2026 Muses\' Academy', 'common.motto': '艺术家寻找灵感的地方',
    'common.searchPosts': '搜索帖子…', 'common.admin': '管理员', 'common.close': '关闭',
    'common.delete': '删除', 'common.deletePost': '删除帖子',
    'common.deletePostConfirm': '确定要删除这篇帖子吗？此操作无法撤销。',
    'common.deleteComment': '删除评论', 'common.deleteCommentConfirm': '删除这条评论？',
    'common.backToFeed': '返回动态',
  },

  tr: {
    'nav.home': 'Ana Sayfa', 'nav.explore': 'Keşfet', 'nav.profile': 'Profil',
    'nav.createPost': 'Gönderi Oluştur', 'nav.createShort': 'Oluştur',
    'nav.signOut': 'Çıkış Yap', 'nav.notifications': 'Bildirimler', 'nav.saved': 'Kaydedilenler',
    'nav.searchShort': 'Ara',
    'feed.title': 'Akışın', 'feed.forYou': 'Sana Özel', 'feed.following': 'Takip Edilenler',
    'feed.trending': 'Trend Kategoriler', 'feed.whoToFollow': 'Takip Et',
    'feed.noPosts': 'Henüz gönderi yok', 'feed.beFirst': 'Sanatını paylaşan ilk kişi ol!',
    'feed.followToSee': 'Sanatçıları takip et, onların çalışmalarını buradan izle.',
    'filter.all': 'Tümü',
    'search.title': 'Keşfet', 'search.placeholder': 'Başlık, içerik veya kategori ile ara…',
    'search.noResultsFor': 'Sonuç bulunamadı:', 'search.tryDifferent': 'Farklı anahtar kelimeler deneyin veya aşağıdaki kategorilere göz atın.',
    'search.noCategoryPosts': 'Bu kategoride henüz gönderi yok', 'search.beFirstPost': 'İlk gönderiyi sen paylaş!',
    'search.tips': 'Arama İpuçları', 'search.topCategories': 'En İyi Kategoriler',
    'search.tip1': '🎨 Sanat stiline göre ara', 'search.tip2': '📸 Fotoğrafçıları adıyla bul',
    'search.tip3': '🎵 Müzik eserlerini keşfet', 'search.tip4': '✍️ Şiir koleksiyonlarına göz at',
    'search.tip5': '🖥️ Dijital eserleri keşfet',
    'search.results': 'sonuç', 'search.resultsFor': 'için', 'search.resultsLabel': '{n} sonuç',
    'post.like': 'Beğeni', 'post.save': 'Kaydet', 'post.saved': 'Kaydedildi',
    'post.postSaved': 'Gönderi kaydedildi!', 'post.postUnsaved': 'Gönderi kaydedilenlerden çıkarıldı',
    'post.share': 'Paylaş', 'post.views': 'Görüntülenme', 'post.edit': 'Düzenle', 'post.delete': 'Sil',
    'post.comments': 'Yorumlar', 'post.noComments': 'Henüz yorum yok – ilk yorumu sen yap!',
    'post.addComment': 'Yorum yaz…', 'post.addReply': 'Yanıt yaz…',
    'post.reply': 'Yanıtla', 'post.cancel': 'İptal',
    'post.follow': 'Takip Et', 'post.following': 'Takip Ediliyor', 'post.relatedPosts': 'İlgili Gönderiler',
    'create.title': 'Gönderi Oluştur', 'create.subtitle': 'Yaratıcı çalışmanı Akademi ile paylaş',
    'create.titlePlaceholder': 'Hikayeniz bir başlıkla başlar…', 'create.category': 'Kategori',
    'create.contentPlaceholder': 'Hikayenizi yazın… Biçimlendirme için araç çubuğunu kullanın. Markdown desteklenmektedir.',
    'create.excerpt': 'Alıntı', 'create.excerptAuto': '(boş bırakılırsa otomatik oluşturulur)',
    'create.excerptPlaceholder': 'Gönderinizin kısa özeti…',
    'create.publish': 'Yayımla', 'create.publishing': 'Yayımlanıyor…', 'create.draft': 'Taslak',
    'create.publishStatus': 'Yayın Durumu', 'create.coverImage': 'Kapak Görseli',
    'create.coverHint': 'Kapak yüklemek için tıkla veya sürükle', 'create.media': 'Medya (Görsel / Video / Ses)',
    'create.mediaHint': 'Medya dosyası ekle', 'create.preview': 'Canlı Önizleme',
    'create.previewHint': 'Yazarken önizleme burada görünecek…',
    'create.cancel': 'İptal', 'create.saveChanges': 'Değişiklikleri Kaydet', 'create.saving': 'Kaydediliyor…',
    'profile.posts': 'Gönderiler', 'profile.saved': 'Kaydedilenler', 'profile.liked': 'Beğenilen',
    'profile.notifications': 'Bildirimler', 'profile.editProfile': 'Profili Düzenle',
    'profile.follow': 'Takip Et', 'profile.following': 'Takip Ediliyor', 'profile.followers': 'Takipçiler',
    'profile.noBio': 'Henüz bir biyografi yok', 'profile.noPosts': 'Henüz gönderi yok',
    'profile.noSaved': 'Kaydedilmiş gönderi yok', 'profile.noLiked': 'Henüz beğenilen gönderi yok',
    'profile.noNotifs': 'Bildirim yok', 'profile.browseCategories': 'Kategorilere Göz At',
    'auth.signIn': 'Giriş Yap', 'auth.joinAcademy': 'Akademiye Katıl',
    'auth.welcomeBack': 'Hoş Geldiniz', 'auth.continueJourney': 'Yaratıcı yolculuğunuza devam etmek için giriş yapın',
    'auth.createAccount': 'Hesabınızı oluşturun ve sanatınızı paylaşmaya başlayın',
    'auth.email': 'E-posta Adresi', 'auth.password': 'Şifre',
    'auth.show': 'Göster', 'auth.hide': 'Gizle', 'auth.signingIn': 'Giriş yapılıyor…',
    'auth.noAccount': 'Hesabın yok mu?', 'auth.haveAccount': 'Zaten hesabın var mı?',
    'auth.backToHome': 'Ana sayfaya dön', 'auth.fullName': 'Tam Ad (isteğe bağlı)',
    'auth.username': 'Kullanıcı Adı', 'auth.creatingAccount': 'Hesap oluşturuluyor…',
    'auth.agreeText': 'Sanatımı saygıyla paylaşmayı ve bu toplulukta başkalarının yaratıcılığını kutlamayı kabul ediyorum.',
    'auth.signInLink': 'Muses\' Academy\'ye Giriş Yap',
    'common.copyright': '© 2026 Muses\' Academy', 'common.motto': 'sanatçıların ilhamlarını buldukları yer',
    'common.searchPosts': 'Gönderi ara…', 'common.admin': 'Yönetici', 'common.close': 'Kapat',
    'common.delete': 'Sil', 'common.deletePost': 'Gönderiyi Sil',
    'common.deletePostConfirm': 'Bu gönderiyi silmek istediğinizden emin misiniz? Bu işlem geri alınamaz.',
    'common.deleteComment': 'Yorumu Sil', 'common.deleteCommentConfirm': 'Bu yorumu sil?',
    'common.backToFeed': 'Akışa Dön',
  },

  ru: {
    'nav.home': 'Главная', 'nav.explore': 'Обзор', 'nav.profile': 'Профиль',
    'nav.createPost': 'Создать пост', 'nav.createShort': 'Создать',
    'nav.signOut': 'Выйти', 'nav.notifications': 'Уведомления', 'nav.saved': 'Сохранённое',
    'nav.searchShort': 'Поиск',
    'feed.title': 'Моя лента', 'feed.forYou': 'Для тебя', 'feed.following': 'Подписки',
    'feed.trending': 'Популярные категории', 'feed.whoToFollow': 'Кого читать',
    'feed.noPosts': 'Постов пока нет', 'feed.beFirst': 'Стань первым, кто поделится творчеством!',
    'feed.followToSee': 'Подпишись на художников, чтобы видеть их работы.',
    'filter.all': 'Все',
    'search.title': 'Обзор', 'search.placeholder': 'Поиск по названию, содержанию или категории…',
    'search.noResultsFor': 'Ничего не найдено по запросу:', 'search.tryDifferent': 'Попробуйте другие ключевые слова или просмотрите категории.',
    'search.noCategoryPosts': 'В этой категории пока нет постов', 'search.beFirstPost': 'Будьте первым, кто опубликует!',
    'search.tips': 'Советы по поиску', 'search.topCategories': 'Топ категории',
    'search.tip1': '🎨 Поиск по стилю искусства', 'search.tip2': '📸 Найдите фотографов по имени',
    'search.tip3': '🎵 Откройте музыкальные произведения', 'search.tip4': '✍️ Просмотрите поэтические сборники',
    'search.tip5': '🖥️ Исследуйте цифровое искусство',
    'search.results': 'результатов', 'search.resultsFor': 'по запросу', 'search.resultsLabel': '{n} результатов',
    'post.like': 'Лайки', 'post.save': 'Сохранить', 'post.saved': 'Сохранено',
    'post.postSaved': 'Пост сохранён!', 'post.postUnsaved': 'Пост убран из сохранённых',
    'post.share': 'Поделиться', 'post.views': 'Просмотры', 'post.edit': 'Редактировать', 'post.delete': 'Удалить',
    'post.comments': 'Комментарии', 'post.noComments': 'Пока нет комментариев – будьте первым!',
    'post.addComment': 'Написать комментарий…', 'post.addReply': 'Написать ответ…',
    'post.reply': 'Ответить', 'post.cancel': 'Отмена',
    'post.follow': 'Подписаться', 'post.following': 'Вы подписаны', 'post.relatedPosts': 'Похожие посты',
    'create.title': 'Создать пост', 'create.subtitle': 'Поделитесь своим творчеством с Академией',
    'create.titlePlaceholder': 'Ваша история начинается с заголовка…', 'create.category': 'Категория',
    'create.contentPlaceholder': 'Напишите вашу историю… Используйте панель инструментов для форматирования. Поддерживается Markdown.',
    'create.excerpt': 'Краткое описание', 'create.excerptAuto': '(автоматически, если пусто)',
    'create.excerptPlaceholder': 'Краткое описание поста…',
    'create.publish': 'Опубликовать', 'create.publishing': 'Публикация…', 'create.draft': 'Черновик',
    'create.publishStatus': 'Статус публикации', 'create.coverImage': 'Обложка',
    'create.coverHint': 'Нажмите или перетащите для загрузки', 'create.media': 'Медиа (Изображения / Видео / Аудио)',
    'create.mediaHint': 'Прикрепить медиафайлы', 'create.preview': 'Предпросмотр',
    'create.previewHint': 'Предпросмотр появится по мере набора…',
    'create.cancel': 'Отмена', 'create.saveChanges': 'Сохранить изменения', 'create.saving': 'Сохранение…',
    'profile.posts': 'Посты', 'profile.saved': 'Сохранённое', 'profile.liked': 'Понравившееся',
    'profile.notifications': 'Уведомления', 'profile.editProfile': 'Редактировать профиль',
    'profile.follow': 'Подписаться', 'profile.following': 'Вы подписаны', 'profile.followers': 'Подписчики',
    'profile.noBio': 'Биография не заполнена', 'profile.noPosts': 'Постов пока нет',
    'profile.noSaved': 'Сохранённых постов нет', 'profile.noLiked': 'Понравившихся постов пока нет',
    'profile.noNotifs': 'Нет уведомлений', 'profile.browseCategories': 'Просмотр категорий',
    'auth.signIn': 'Войти', 'auth.joinAcademy': 'Присоединиться к Академии',
    'auth.welcomeBack': 'С возвращением', 'auth.continueJourney': 'Войдите, чтобы продолжить творческий путь',
    'auth.createAccount': 'Создайте аккаунт и начните делиться своим творчеством',
    'auth.email': 'Адрес эл. почты', 'auth.password': 'Пароль',
    'auth.show': 'Показать', 'auth.hide': 'Скрыть', 'auth.signingIn': 'Вход…',
    'auth.noAccount': 'Нет аккаунта?', 'auth.haveAccount': 'Уже есть аккаунт?',
    'auth.backToHome': 'На главную', 'auth.fullName': 'Полное имя (необязательно)',
    'auth.username': 'Имя пользователя', 'auth.creatingAccount': 'Создание аккаунта…',
    'auth.agreeText': 'Я соглашаюсь делиться своим искусством с уважением и ценить творчество других.',
    'auth.signInLink': 'Войти в Muses\' Academy',
    'common.copyright': '© 2026 Muses\' Academy', 'common.motto': 'место, где художники обретают вдохновение',
    'common.searchPosts': 'Поиск постов…', 'common.admin': 'Администратор', 'common.close': 'Закрыть',
    'common.delete': 'Удалить', 'common.deletePost': 'Удалить пост',
    'common.deletePostConfirm': 'Вы уверены, что хотите удалить этот пост? Это действие нельзя отменить.',
    'common.deleteComment': 'Удалить комментарий', 'common.deleteCommentConfirm': 'Удалить этот комментарий?',
    'common.backToFeed': 'К ленте',
  },

  tk: {
    'nav.home': 'Baş sahypa', 'nav.explore': 'Gözle', 'nav.profile': 'Profil',
    'nav.createPost': 'Makala ýaz', 'nav.createShort': 'Döret',
    'nav.signOut': 'Çyk', 'nav.notifications': 'Habarnamalar', 'nav.saved': 'Saklananlar',
    'nav.searchShort': 'Gözle',
    'feed.title': 'Akymy', 'feed.forYou': 'Saňa niýetlenen', 'feed.following': 'Yzarlanýanlar',
    'feed.trending': 'Meşhur kategoriýalar', 'feed.whoToFollow': 'Kimi yzarla',
    'feed.noPosts': 'Heniz makala ýok', 'feed.beFirst': 'Eseriňi paýlaşan ilkinji bol!',
    'feed.followToSee': 'Suratkeşleri yzarla, olaryň işlerini gör.',
    'filter.all': 'Hemmesi',
    'search.title': 'Gözle', 'search.placeholder': 'Başlyk, mazmun ýa kategoriýa boýunça gözle…',
    'search.noResultsFor': 'Netije ýok:', 'search.tryDifferent': 'Başga açar söz ulanyň ýa-da aşakdaky kategoriýalara serediň.',
    'search.noCategoryPosts': 'Bu kategoriýada entek makala ýok', 'search.beFirstPost': 'Ilkinji makala ýazan bol!',
    'search.tips': 'Gözleg maslahatlary', 'search.topCategories': 'Iň köp kategoriýalar',
    'search.tip1': '🎨 Sungat stili boýunça gözle', 'search.tip2': '📸 Fotosuratçylary ady boýunça tap',
    'search.tip3': '🎵 Sazy keşp et', 'search.tip4': '✍️ Goşgy ýygyndylaryna göz aý',
    'search.tip5': '🖥️ Sanly sungaty öwren',
    'search.results': 'netije', 'search.resultsFor': 'üçin', 'search.resultsLabel': '{n} netije',
    'post.like': 'Halaýanlar', 'post.save': 'Ýatda sakla', 'post.saved': 'Saklandy',
    'post.postSaved': 'Makala ýatda saklandy!', 'post.postUnsaved': 'Makala ýatdan aýyryldy',
    'post.share': 'Paýlaş', 'post.views': 'Görüş', 'post.edit': 'Düzelt', 'post.delete': 'Poz',
    'post.comments': 'Teswirler', 'post.noComments': 'Heniz teswir ýok – ilkinji bolsana!',
    'post.addComment': 'Teswir ýaz…', 'post.addReply': 'Jogap ýaz…',
    'post.reply': 'Jogap ber', 'post.cancel': 'Ýatyr',
    'post.follow': 'Yzarla', 'post.following': 'Yzarlanýar', 'post.relatedPosts': 'Meňzeş makalalar',
    'create.title': 'Makala ýaz', 'create.subtitle': 'Döredijiligiňi Akademiýa bilen paýlaş',
    'create.titlePlaceholder': 'Hekaýaňyz başlyk bilen başlar…', 'create.category': 'Kategoriýa',
    'create.contentPlaceholder': 'Hekaýaňy ýaz… Görnüş üçin gurallary ulan.',
    'create.excerpt': 'Gysgaça syn', 'create.excerptAuto': '(boş galdyrylsa awtomatiki dörediler)',
    'create.excerptPlaceholder': 'Makalanyň gysgaça mazmuny…',
    'create.publish': 'Çap et', 'create.publishing': 'Çap edilýär…', 'create.draft': 'Taslamalar',
    'create.publishStatus': 'Çap ýagdaýy', 'create.coverImage': 'Örtük suraty',
    'create.coverHint': 'Örtük ýüklemek üçin basyň ýa-da sürüň', 'create.media': 'Media (Suratlar / Wideo / Ses)',
    'create.mediaHint': 'Media faýllaryny goşuň', 'create.preview': 'Janly öň görnüş',
    'create.previewHint': 'Ýazanyňyzda öň görnüş şu ýerde görner…',
    'create.cancel': 'Ýatyr', 'create.saveChanges': 'Üýtgeşmeleri sakla', 'create.saving': 'Saklanýar…',
    'profile.posts': 'Makalalar', 'profile.saved': 'Saklananlar', 'profile.liked': 'Halaýanlar',
    'profile.notifications': 'Habarnamalar', 'profile.editProfile': 'Profili düzelt',
    'profile.follow': 'Yzarla', 'profile.following': 'Yzarlanýar', 'profile.followers': 'Yzarlaýjylar',
    'profile.noBio': 'Heniz bio ýok', 'profile.noPosts': 'Heniz makala ýok',
    'profile.noSaved': 'Saklanan makala ýok', 'profile.noLiked': 'Heniz halan makalaňyz ýok',
    'profile.noNotifs': 'Habarnamasynyz ýok', 'profile.browseCategories': 'Kategoriýalara göz aý',
    'auth.signIn': 'Gir', 'auth.joinAcademy': 'Akademiýa goşul',
    'auth.welcomeBack': 'Hoş geldiniz', 'auth.continueJourney': 'Döredijiligiňizi dowam etdirmek üçin giriň',
    'auth.createAccount': 'Hasap açyň we sungatyňyzy paýlaşmaga başlaň',
    'auth.email': 'E-poçta salgysy', 'auth.password': 'Parol',
    'auth.show': 'Görkez', 'auth.hide': 'Gizle', 'auth.signingIn': 'Girýär…',
    'auth.noAccount': 'Hasabyňyz ýokmy?', 'auth.haveAccount': 'Eýýäm hasabyňyz barmy?',
    'auth.backToHome': 'Baş sahypa git', 'auth.fullName': 'Doly ady (islege bagly)',
    'auth.username': 'Ulanyjy ady', 'auth.creatingAccount': 'Hasap döredilýär…',
    'auth.agreeText': 'Men öz sungatymy hormat bilen paýlaşmaga we bu jemgyýetde başgalaryň döredijililigini hormatlamaga razylyk berýärin.',
    'auth.signInLink': 'Muses\' Academy-a gir',
    'common.copyright': '© 2026 Muses\' Academy', 'common.motto': 'suratkeşleriň ylhamy tapýan ýeri',
    'common.searchPosts': 'Makala gözle…', 'common.admin': 'Administrator', 'common.close': 'Ýap',
    'common.delete': 'Poz', 'common.deletePost': 'Makalany poz',
    'common.deletePostConfirm': 'Bu makalany pozmagy hakykatdan hem isleýärsiňizmi? Bu edilip bilinmez.',
    'common.deleteComment': 'Teswiri poz', 'common.deleteCommentConfirm': 'Bu teswirem pozmallymy?',
    'common.backToFeed': 'Akyma dön',
  },

  ar: {
    'nav.home': 'الرئيسية', 'nav.explore': 'استكشف', 'nav.profile': 'الملف الشخصي',
    'nav.createPost': 'إنشاء منشور', 'nav.createShort': 'إنشاء',
    'nav.signOut': 'تسجيل الخروج', 'nav.notifications': 'الإشعارات', 'nav.saved': 'المحفوظات',
    'nav.searchShort': 'بحث',
    'feed.title': 'الموجز', 'feed.forYou': 'لك', 'feed.following': 'المتابَعون',
    'feed.trending': 'الفئات الرائجة', 'feed.whoToFollow': 'من تتابع',
    'feed.noPosts': 'لا توجد منشورات بعد', 'feed.beFirst': 'كن أول من يشارك فنه!',
    'feed.followToSee': 'تابع فنانين لرؤية أعمالهم هنا.',
    'filter.all': 'الكل',
    'search.title': 'استكشف', 'search.placeholder': 'ابحث بالعنوان أو المحتوى أو الفئة…',
    'search.noResultsFor': 'لا نتائج لـ', 'search.tryDifferent': 'جرب كلمات مختلفة أو تصفح الفئات أدناه.',
    'search.noCategoryPosts': 'لا توجد منشورات في هذه الفئة بعد', 'search.beFirstPost': 'كن أول من ينشر!',
    'search.tips': 'نصائح البحث', 'search.topCategories': 'أفضل الفئات',
    'search.tip1': '🎨 ابحث حسب أسلوب الفن', 'search.tip2': '📸 ابحث عن المصورين بالاسم',
    'search.tip3': '🎵 اكتشف المقطوعات الموسيقية', 'search.tip4': '✍️ تصفح مجموعات الشعر',
    'search.tip5': '🖥️ استكشف الأعمال الرقمية',
    'search.results': 'نتيجة', 'search.resultsFor': 'لـ', 'search.resultsLabel': '{n} نتيجة',
    'post.like': 'إعجاب', 'post.save': 'حفظ', 'post.saved': 'محفوظ',
    'post.postSaved': 'تم حفظ المنشور!', 'post.postUnsaved': 'تم إلغاء حفظ المنشور',
    'post.share': 'مشاركة', 'post.views': 'مشاهدات', 'post.edit': 'تعديل', 'post.delete': 'حذف',
    'post.comments': 'تعليقات', 'post.noComments': 'لا تعليقات بعد – كن الأول!',
    'post.addComment': 'اكتب تعليقًا…', 'post.addReply': 'اكتب ردًا…',
    'post.reply': 'رد', 'post.cancel': 'إلغاء',
    'post.follow': 'متابعة', 'post.following': 'متابَع', 'post.relatedPosts': 'منشورات ذات صلة',
    'create.title': 'إنشاء منشور', 'create.subtitle': 'شارك أعمالك الإبداعية مع الأكاديمية',
    'create.titlePlaceholder': 'تبدأ قصتك بعنوان…', 'create.category': 'الفئة',
    'create.contentPlaceholder': 'اكتب قصتك… استخدم شريط الأدوات للتنسيق. Markdown مدعوم.',
    'create.excerpt': 'المقتطف', 'create.excerptAuto': '(يُنشأ تلقائيًا إذا تُرك فارغًا)',
    'create.excerptPlaceholder': 'ملخص قصير للمنشور…',
    'create.publish': 'نشر', 'create.publishing': 'جارٍ النشر…', 'create.draft': 'مسودة',
    'create.publishStatus': 'حالة النشر', 'create.coverImage': 'صورة الغلاف',
    'create.coverHint': 'انقر أو اسحب لتحميل الغلاف', 'create.media': 'الوسائط (صور / فيديو / صوت)',
    'create.mediaHint': 'إرفاق ملفات وسائط', 'create.preview': 'معاينة مباشرة',
    'create.previewHint': 'ستظهر المعاينة هنا أثناء الكتابة…',
    'create.cancel': 'إلغاء', 'create.saveChanges': 'حفظ التغييرات', 'create.saving': 'جارٍ الحفظ…',
    'profile.posts': 'المنشورات', 'profile.saved': 'المحفوظات', 'profile.liked': 'الإعجابات',
    'profile.notifications': 'الإشعارات', 'profile.editProfile': 'تعديل الملف',
    'profile.follow': 'متابعة', 'profile.following': 'متابَع', 'profile.followers': 'المتابعون',
    'profile.noBio': 'لا توجد نبذة شخصية', 'profile.noPosts': 'لا توجد منشورات بعد',
    'profile.noSaved': 'لا توجد منشورات محفوظة', 'profile.noLiked': 'لا توجد منشورات معجب بها بعد',
    'profile.noNotifs': 'لا توجد إشعارات', 'profile.browseCategories': 'تصفح الفئات',
    'auth.signIn': 'تسجيل الدخول', 'auth.joinAcademy': 'انضم إلى الأكاديمية',
    'auth.welcomeBack': 'مرحبًا بعودتك', 'auth.continueJourney': 'سجل الدخول لمواصلة رحلتك الإبداعية',
    'auth.createAccount': 'أنشئ حسابك وابدأ في مشاركة فنك',
    'auth.email': 'البريد الإلكتروني', 'auth.password': 'كلمة المرور',
    'auth.show': 'إظهار', 'auth.hide': 'إخفاء', 'auth.signingIn': 'جارٍ الدخول…',
    'auth.noAccount': 'ليس لديك حساب؟', 'auth.haveAccount': 'لديك حساب بالفعل؟',
    'auth.backToHome': 'العودة للرئيسية', 'auth.fullName': 'الاسم الكامل (اختياري)',
    'auth.username': 'اسم المستخدم', 'auth.creatingAccount': 'جارٍ إنشاء الحساب…',
    'auth.agreeText': 'أوافق على مشاركة فني باحترام والاحتفاء بإبداع الآخرين في هذا المجتمع.',
    'auth.signInLink': 'تسجيل الدخول إلى Muses\' Academy',
    'common.copyright': '© 2026 Muses\' Academy', 'common.motto': 'حيث يجد الفنانون إلهامهم',
    'common.searchPosts': 'ابحث عن المنشورات…', 'common.admin': 'مدير', 'common.close': 'إغلاق',
    'common.delete': 'حذف', 'common.deletePost': 'حذف المنشور',
    'common.deletePostConfirm': 'هل أنت متأكد من حذف هذا المنشور؟ لا يمكن التراجع عن هذا.',
    'common.deleteComment': 'حذف التعليق', 'common.deleteCommentConfirm': 'حذف هذا التعليق؟',
    'common.backToFeed': 'العودة للموجز',
  },

  es: {
    'nav.home': 'Inicio', 'nav.explore': 'Explorar', 'nav.profile': 'Perfil',
    'nav.createPost': 'Crear publicación', 'nav.createShort': 'Crear',
    'nav.signOut': 'Cerrar sesión', 'nav.notifications': 'Notificaciones', 'nav.saved': 'Guardados',
    'nav.searchShort': 'Buscar',
    'feed.title': 'Tu feed', 'feed.forYou': 'Para ti', 'feed.following': 'Siguiendo',
    'feed.trending': 'Categorías en tendencia', 'feed.whoToFollow': 'A quién seguir',
    'feed.noPosts': 'No hay publicaciones aún', 'feed.beFirst': '¡Sé el primero en compartir tu arte!',
    'feed.followToSee': 'Sigue a algunos artistas para ver su trabajo aquí.',
    'filter.all': 'Todas',
    'search.title': 'Explorar', 'search.placeholder': 'Buscar por título, contenido o categoría…',
    'search.noResultsFor': 'Sin resultados para', 'search.tryDifferent': 'Prueba palabras clave diferentes o navega por las categorías.',
    'search.noCategoryPosts': 'No hay publicaciones en esta categoría aún', 'search.beFirstPost': '¡Sé el primero en publicar!',
    'search.tips': 'Consejos de búsqueda', 'search.topCategories': 'Principales categorías',
    'search.tip1': '🎨 Busca por estilo artístico', 'search.tip2': '📸 Encuentra fotógrafos por nombre',
    'search.tip3': '🎵 Descubre composiciones musicales', 'search.tip4': '✍️ Navega colecciones de poesía',
    'search.tip5': '🖥️ Explora obras digitales',
    'search.results': 'resultados', 'search.resultsFor': 'para', 'search.resultsLabel': '{n} resultados',
    'post.like': 'Me gusta', 'post.save': 'Guardar', 'post.saved': 'Guardado',
    'post.postSaved': '¡Publicación guardada!', 'post.postUnsaved': 'Publicación no guardada',
    'post.share': 'Compartir', 'post.views': 'Vistas', 'post.edit': 'Editar', 'post.delete': 'Eliminar',
    'post.comments': 'Comentarios', 'post.noComments': 'Sin comentarios aún – ¡sé el primero!',
    'post.addComment': 'Escribe un comentario…', 'post.addReply': 'Escribe una respuesta…',
    'post.reply': 'Responder', 'post.cancel': 'Cancelar',
    'post.follow': 'Seguir', 'post.following': 'Siguiendo', 'post.relatedPosts': 'Publicaciones relacionadas',
    'create.title': 'Crear publicación', 'create.subtitle': 'Comparte tu trabajo creativo con la Academia',
    'create.titlePlaceholder': 'Tu historia comienza con un título…', 'create.category': 'Categoría',
    'create.contentPlaceholder': 'Escribe tu historia… Usa la barra de herramientas para formatear. Markdown es compatible.',
    'create.excerpt': 'Extracto', 'create.excerptAuto': '(generado automáticamente si está vacío)',
    'create.excerptPlaceholder': 'Un breve resumen de tu publicación…',
    'create.publish': 'Publicar', 'create.publishing': 'Publicando…', 'create.draft': 'Borrador',
    'create.publishStatus': 'Estado de publicación', 'create.coverImage': 'Imagen de portada',
    'create.coverHint': 'Haz clic o arrastra para subir portada', 'create.media': 'Medios (Imágenes / Video / Audio)',
    'create.mediaHint': 'Adjuntar archivos multimedia', 'create.preview': 'Vista previa',
    'create.previewHint': 'La vista previa aparecerá aquí mientras escribes…',
    'create.cancel': 'Cancelar', 'create.saveChanges': 'Guardar cambios', 'create.saving': 'Guardando…',
    'profile.posts': 'Publicaciones', 'profile.saved': 'Guardados', 'profile.liked': 'Gustados',
    'profile.notifications': 'Notificaciones', 'profile.editProfile': 'Editar perfil',
    'profile.follow': 'Seguir', 'profile.following': 'Siguiendo', 'profile.followers': 'Seguidores',
    'profile.noBio': 'Sin biografía aún', 'profile.noPosts': 'Sin publicaciones aún',
    'profile.noSaved': 'Sin publicaciones guardadas', 'profile.noLiked': 'Sin publicaciones gustadas aún',
    'profile.noNotifs': 'Sin notificaciones', 'profile.browseCategories': 'Explorar categorías',
    'auth.signIn': 'Iniciar sesión', 'auth.joinAcademy': 'Únete a la Academia',
    'auth.welcomeBack': 'Bienvenido de vuelta', 'auth.continueJourney': 'Inicia sesión para continuar tu viaje creativo',
    'auth.createAccount': 'Crea tu cuenta y empieza a compartir tu arte',
    'auth.email': 'Correo electrónico', 'auth.password': 'Contraseña',
    'auth.show': 'Mostrar', 'auth.hide': 'Ocultar', 'auth.signingIn': 'Iniciando sesión…',
    'auth.noAccount': '¿No tienes cuenta?', 'auth.haveAccount': '¿Ya tienes cuenta?',
    'auth.backToHome': 'Volver al inicio', 'auth.fullName': 'Nombre completo (opcional)',
    'auth.username': 'Nombre de usuario', 'auth.creatingAccount': 'Creando cuenta…',
    'auth.agreeText': 'Acepto compartir mi arte con respeto y celebrar la creatividad de otros en esta comunidad.',
    'auth.signInLink': 'Iniciar sesión en Muses\' Academy',
    'common.copyright': '© 2026 Muses\' Academy', 'common.motto': 'donde los artistas encuentran su musa',
    'common.searchPosts': 'Buscar publicaciones…', 'common.admin': 'Administrador', 'common.close': 'Cerrar',
    'common.delete': 'Eliminar', 'common.deletePost': 'Eliminar publicación',
    'common.deletePostConfirm': '¿Estás seguro de que quieres eliminar esta publicación? Esto no se puede deshacer.',
    'common.deleteComment': 'Eliminar comentario', 'common.deleteCommentConfirm': '¿Eliminar este comentario?',
    'common.backToFeed': 'Volver al feed',
  },

  fr: {
    'nav.home': 'Accueil', 'nav.explore': 'Explorer', 'nav.profile': 'Profil',
    'nav.createPost': 'Créer un post', 'nav.createShort': 'Créer',
    'nav.signOut': 'Se déconnecter', 'nav.notifications': 'Notifications', 'nav.saved': 'Enregistrés',
    'nav.searchShort': 'Rechercher',
    'feed.title': 'Mon fil', 'feed.forYou': 'Pour toi', 'feed.following': 'Abonnements',
    'feed.trending': 'Catégories tendance', 'feed.whoToFollow': 'À suivre',
    'feed.noPosts': 'Aucune publication pour l\'instant', 'feed.beFirst': 'Sois le premier à partager ton art !',
    'feed.followToSee': 'Suis des artistes pour voir leurs œuvres ici.',
    'filter.all': 'Tous',
    'search.title': 'Explorer', 'search.placeholder': 'Rechercher par titre, contenu ou catégorie…',
    'search.noResultsFor': 'Aucun résultat pour', 'search.tryDifferent': 'Essaie d\'autres mots-clés ou parcours les catégories.',
    'search.noCategoryPosts': 'Aucune publication dans cette catégorie', 'search.beFirstPost': 'Sois le premier à publier !',
    'search.tips': 'Conseils de recherche', 'search.topCategories': 'Meilleures catégories',
    'search.tip1': '🎨 Recherche par style artistique', 'search.tip2': '📸 Trouve des photographes par nom',
    'search.tip3': '🎵 Découvre des compositions musicales', 'search.tip4': '✍️ Parcours des recueils de poésie',
    'search.tip5': '🖥️ Explore les œuvres numériques',
    'search.results': 'résultats', 'search.resultsFor': 'pour', 'search.resultsLabel': '{n} résultats',
    'post.like': 'J\'aime', 'post.save': 'Enregistrer', 'post.saved': 'Enregistré',
    'post.postSaved': 'Publication enregistrée !', 'post.postUnsaved': 'Publication retirée des enregistrements',
    'post.share': 'Partager', 'post.views': 'Vues', 'post.edit': 'Modifier', 'post.delete': 'Supprimer',
    'post.comments': 'Commentaires', 'post.noComments': 'Aucun commentaire – sois le premier !',
    'post.addComment': 'Écrire un commentaire…', 'post.addReply': 'Écrire une réponse…',
    'post.reply': 'Répondre', 'post.cancel': 'Annuler',
    'post.follow': 'Suivre', 'post.following': 'Abonné', 'post.relatedPosts': 'Publications similaires',
    'create.title': 'Créer un post', 'create.subtitle': 'Partage ton travail créatif avec l\'Académie',
    'create.titlePlaceholder': 'Ton histoire commence par un titre…', 'create.category': 'Catégorie',
    'create.contentPlaceholder': 'Écris ton histoire… Utilise la barre d\'outils pour formater. Markdown est supporté.',
    'create.excerpt': 'Extrait', 'create.excerptAuto': '(généré automatiquement si vide)',
    'create.excerptPlaceholder': 'Un bref résumé de ta publication…',
    'create.publish': 'Publier', 'create.publishing': 'Publication…', 'create.draft': 'Brouillon',
    'create.publishStatus': 'Statut de publication', 'create.coverImage': 'Image de couverture',
    'create.coverHint': 'Clique ou glisse pour télécharger la couverture', 'create.media': 'Médias (Images / Vidéo / Audio)',
    'create.mediaHint': 'Joindre des fichiers médias', 'create.preview': 'Aperçu en direct',
    'create.previewHint': 'L\'aperçu apparaîtra ici au fur et à mesure…',
    'create.cancel': 'Annuler', 'create.saveChanges': 'Enregistrer les modifications', 'create.saving': 'Enregistrement…',
    'profile.posts': 'Publications', 'profile.saved': 'Enregistrés', 'profile.liked': 'Aimés',
    'profile.notifications': 'Notifications', 'profile.editProfile': 'Modifier le profil',
    'profile.follow': 'Suivre', 'profile.following': 'Abonné', 'profile.followers': 'Abonnés',
    'profile.noBio': 'Aucune biographie', 'profile.noPosts': 'Aucune publication',
    'profile.noSaved': 'Aucune publication enregistrée', 'profile.noLiked': 'Aucune publication aimée',
    'profile.noNotifs': 'Aucune notification', 'profile.browseCategories': 'Parcourir les catégories',
    'auth.signIn': 'Se connecter', 'auth.joinAcademy': 'Rejoindre l\'Académie',
    'auth.welcomeBack': 'Content de te revoir', 'auth.continueJourney': 'Connecte-toi pour continuer ton voyage créatif',
    'auth.createAccount': 'Crée ton compte et commence à partager ton art',
    'auth.email': 'Adresse e-mail', 'auth.password': 'Mot de passe',
    'auth.show': 'Afficher', 'auth.hide': 'Masquer', 'auth.signingIn': 'Connexion…',
    'auth.noAccount': 'Pas de compte ?', 'auth.haveAccount': 'Déjà un compte ?',
    'auth.backToHome': 'Retour à l\'accueil', 'auth.fullName': 'Nom complet (optionnel)',
    'auth.username': 'Nom d\'utilisateur', 'auth.creatingAccount': 'Création du compte…',
    'auth.agreeText': 'J\'accepte de partager mon art avec respect et de célébrer la créativité des autres dans cette communauté.',
    'auth.signInLink': 'Se connecter à Muses\' Academy',
    'common.copyright': '© 2026 Muses\' Academy', 'common.motto': 'où les artistes trouvent leur muse',
    'common.searchPosts': 'Rechercher des publications…', 'common.admin': 'Administrateur', 'common.close': 'Fermer',
    'common.delete': 'Supprimer', 'common.deletePost': 'Supprimer la publication',
    'common.deletePostConfirm': 'Es-tu sûr de vouloir supprimer cette publication ? Cette action est irréversible.',
    'common.deleteComment': 'Supprimer le commentaire', 'common.deleteCommentConfirm': 'Supprimer ce commentaire ?',
    'common.backToFeed': 'Retour au fil',
  },

  de: {
    'nav.home': 'Startseite', 'nav.explore': 'Entdecken', 'nav.profile': 'Profil',
    'nav.createPost': 'Beitrag erstellen', 'nav.createShort': 'Erstellen',
    'nav.signOut': 'Abmelden', 'nav.notifications': 'Benachrichtigungen', 'nav.saved': 'Gespeichert',
    'nav.searchShort': 'Suchen',
    'feed.title': 'Dein Feed', 'feed.forYou': 'Für dich', 'feed.following': 'Abonniert',
    'feed.trending': 'Beliebte Kategorien', 'feed.whoToFollow': 'Wem folgen',
    'feed.noPosts': 'Noch keine Beiträge', 'feed.beFirst': 'Sei der Erste, der seine Kunst teilt!',
    'feed.followToSee': 'Folge Künstlern, um ihre Werke hier zu sehen.',
    'filter.all': 'Alle',
    'search.title': 'Entdecken', 'search.placeholder': 'Nach Titel, Inhalt oder Kategorie suchen…',
    'search.noResultsFor': 'Keine Ergebnisse für', 'search.tryDifferent': 'Versuche andere Suchbegriffe oder stöbere in den Kategorien.',
    'search.noCategoryPosts': 'Noch keine Beiträge in dieser Kategorie', 'search.beFirstPost': 'Sei der Erste, der hier veröffentlicht!',
    'search.tips': 'Suchtipps', 'search.topCategories': 'Top-Kategorien',
    'search.tip1': '🎨 Nach Kunststil suchen', 'search.tip2': '📸 Fotografen nach Name finden',
    'search.tip3': '🎵 Musikstücke entdecken', 'search.tip4': '✍️ Gedichtsammlungen durchsuchen',
    'search.tip5': '🖥️ Digitale Kunstwerke erkunden',
    'search.results': 'Ergebnisse', 'search.resultsFor': 'für', 'search.resultsLabel': '{n} Ergebnisse',
    'post.like': 'Gefällt mir', 'post.save': 'Speichern', 'post.saved': 'Gespeichert',
    'post.postSaved': 'Beitrag gespeichert!', 'post.postUnsaved': 'Beitrag nicht mehr gespeichert',
    'post.share': 'Teilen', 'post.views': 'Aufrufe', 'post.edit': 'Bearbeiten', 'post.delete': 'Löschen',
    'post.comments': 'Kommentare', 'post.noComments': 'Noch keine Kommentare – sei der Erste!',
    'post.addComment': 'Kommentar schreiben…', 'post.addReply': 'Antwort schreiben…',
    'post.reply': 'Antworten', 'post.cancel': 'Abbrechen',
    'post.follow': 'Folgen', 'post.following': 'Gefolgt', 'post.relatedPosts': 'Ähnliche Beiträge',
    'create.title': 'Beitrag erstellen', 'create.subtitle': 'Teile deine kreative Arbeit mit der Akademie',
    'create.titlePlaceholder': 'Deine Geschichte beginnt mit einem Titel…', 'create.category': 'Kategorie',
    'create.contentPlaceholder': 'Schreibe deine Geschichte… Nutze die Symbolleiste für die Formatierung. Markdown wird unterstützt.',
    'create.excerpt': 'Auszug', 'create.excerptAuto': '(automatisch generiert, wenn leer)',
    'create.excerptPlaceholder': 'Eine kurze Zusammenfassung deines Beitrags…',
    'create.publish': 'Veröffentlichen', 'create.publishing': 'Veröffentlichung…', 'create.draft': 'Entwurf',
    'create.publishStatus': 'Veröffentlichungsstatus', 'create.coverImage': 'Titelbild',
    'create.coverHint': 'Klicken oder ziehen zum Hochladen des Titelbilds', 'create.media': 'Medien (Bilder / Video / Audio)',
    'create.mediaHint': 'Mediendateien anhängen', 'create.preview': 'Live-Vorschau',
    'create.previewHint': 'Die Vorschau erscheint hier während du tippst…',
    'create.cancel': 'Abbrechen', 'create.saveChanges': 'Änderungen speichern', 'create.saving': 'Speichern…',
    'profile.posts': 'Beiträge', 'profile.saved': 'Gespeichert', 'profile.liked': 'Gefällt mir',
    'profile.notifications': 'Benachrichtigungen', 'profile.editProfile': 'Profil bearbeiten',
    'profile.follow': 'Folgen', 'profile.following': 'Gefolgt', 'profile.followers': 'Follower',
    'profile.noBio': 'Noch keine Biografie', 'profile.noPosts': 'Noch keine Beiträge',
    'profile.noSaved': 'Keine gespeicherten Beiträge', 'profile.noLiked': 'Noch keine gemochten Beiträge',
    'profile.noNotifs': 'Keine Benachrichtigungen', 'profile.browseCategories': 'Kategorien durchsuchen',
    'auth.signIn': 'Anmelden', 'auth.joinAcademy': 'Der Akademie beitreten',
    'auth.welcomeBack': 'Willkommen zurück', 'auth.continueJourney': 'Melde dich an, um deine kreative Reise fortzusetzen',
    'auth.createAccount': 'Erstelle dein Konto und teile deine Kunst',
    'auth.email': 'E-Mail-Adresse', 'auth.password': 'Passwort',
    'auth.show': 'Anzeigen', 'auth.hide': 'Verbergen', 'auth.signingIn': 'Anmeldung läuft…',
    'auth.noAccount': 'Noch kein Konto?', 'auth.haveAccount': 'Bereits ein Konto?',
    'auth.backToHome': 'Zurück zur Startseite', 'auth.fullName': 'Vollständiger Name (optional)',
    'auth.username': 'Benutzername', 'auth.creatingAccount': 'Konto wird erstellt…',
    'auth.agreeText': 'Ich erkläre mich bereit, meine Kunst respektvoll zu teilen und die Kreativität anderer zu feiern.',
    'auth.signInLink': 'Bei Muses\' Academy anmelden',
    'common.copyright': '© 2026 Muses\' Academy', 'common.motto': 'wo Künstler ihre Muse finden',
    'common.searchPosts': 'Beiträge suchen…', 'common.admin': 'Administrator', 'common.close': 'Schließen',
    'common.delete': 'Löschen', 'common.deletePost': 'Beitrag löschen',
    'common.deletePostConfirm': 'Bist du sicher, dass du diesen Beitrag löschen möchtest? Dies kann nicht rückgängig gemacht werden.',
    'common.deleteComment': 'Kommentar löschen', 'common.deleteCommentConfirm': 'Diesen Kommentar löschen?',
    'common.backToFeed': 'Zurück zum Feed',
  },
};

// ─── Core API ─────────────────────────────────────────────────────────────────

function getLang() {
  return localStorage.getItem(I18N_KEY) || 'en';
}

function setLang(code) {
  localStorage.setItem(I18N_KEY, code);
  location.reload();
}

function t(key) {
  const lang = getLang();
  return (TRANSLATIONS[lang] && TRANSLATIONS[lang][key]) ||
         (TRANSLATIONS['en'] && TRANSLATIONS['en'][key]) ||
         key;
}

function applyTranslations() {
  const lang = getLang();
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';

  document.querySelectorAll('[data-i18n]').forEach(el => {
    const text = t(el.dataset.i18n);
    if (text && text !== el.dataset.i18n) el.textContent = text;
  });

  document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
    const text = t(el.dataset.i18nPlaceholder);
    if (text) el.placeholder = text;
  });

  document.querySelectorAll('[data-i18n-title]').forEach(el => {
    const text = t(el.dataset.i18nTitle);
    if (text) el.title = text;
  });
}

// ─── Language Switcher UI ─────────────────────────────────────────────────────

function injectLangSwitcher() {
  const current = LANGS.find(l => l.code === getLang()) || LANGS[0];

  const style = document.createElement('style');
  style.textContent = `
    #i18n-switcher { position:fixed;bottom:24px;left:50%;transform:translateX(-50%);z-index:99999;font-family:inherit }
    #i18n-btn {
      display:flex;align-items:center;gap:6px;padding:10px 16px;
      background:#c8860a;border:2px solid #e0a030;
      border-radius:9999px;color:#1a0e04;font-size:0.85rem;font-weight:600;
      cursor:pointer;transition:.2s;box-shadow:0 4px 20px rgba(0,0,0,.6);
      white-space:nowrap;
    }
    #i18n-btn:hover { background:#e0a030;box-shadow:0 6px 24px rgba(200,134,10,.5) }
    #i18n-dropdown {
      position:absolute;bottom:calc(100% + 8px);left:50%;transform:translateX(-50%);
      background:#2a1a0a;border:1px solid #3a2510;
      border-radius:12px;overflow:hidden;min-width:160px;
      box-shadow:0 8px 32px rgba(0,0,0,.8);display:none;
    }
    #i18n-dropdown.open { display:block;animation:fadeInUp .15s ease }
    .i18n-lang-item {
      display:flex;align-items:center;gap:10px;padding:10px 16px;
      font-size:0.82rem;cursor:pointer;transition:.15s;color:var(--text-secondary,#8a7060);
    }
    .i18n-lang-item:hover { background:rgba(200,134,10,.08);color:var(--text-primary,#e8d5b0) }
    .i18n-lang-item.active { color:var(--accent,#c8860a);font-weight:600 }
    .i18n-globe { font-size:1rem }
    @keyframes fadeInUp { from{opacity:0;transform:translateY(6px)} to{opacity:1;transform:translateY(0)} }
  `;
  document.head.appendChild(style);

  const wrapper = document.createElement('div');
  wrapper.id = 'i18n-switcher';
  wrapper.innerHTML = `
    <div id="i18n-dropdown">
      ${LANGS.map(l => `
        <div class="i18n-lang-item${l.code === getLang() ? ' active' : ''}" data-code="${l.code}">
          <span>${l.flag}</span><span>${l.name}</span>
        </div>
      `).join('')}
    </div>
    <button id="i18n-btn" type="button" aria-label="Language">
      <span class="i18n-globe">🌐</span>
      <span>${current.flag} ${current.name}</span>
    </button>
  `;
  document.body.appendChild(wrapper);

  const btn = document.getElementById('i18n-btn');
  const dropdown = document.getElementById('i18n-dropdown');

  btn.addEventListener('click', e => {
    e.stopPropagation();
    dropdown.classList.toggle('open');
  });

  document.addEventListener('click', () => dropdown.classList.remove('open'));

  dropdown.querySelectorAll('.i18n-lang-item').forEach(item => {
    item.addEventListener('click', e => {
      e.stopPropagation();
      setLang(item.dataset.code);
    });
  });
}

// ─── Init ──────────────────────────────────────────────────────────────────────

document.addEventListener('DOMContentLoaded', () => {
  applyTranslations();
  injectLangSwitcher();
});

window.I18n = { t, setLang, getLang, applyTranslations };
window.t = t;
