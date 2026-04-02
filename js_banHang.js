// <!-- Một chút JS để tương tác menu cuộn mượt và active (hỗ trợ UX) -->

  (function() {
    // Cuộn mượt đến các section khi click menu
    const links = document.querySelectorAll('.main-nav a, #hero-shop');
    const sections = {
      'sanpham': document.getElementById('sanpham'),
      'about-link': document.getElementById('about-link'),
      'contact-link': document.getElementById('contact-link'),
      'blog': document.getElementById('blog'),
    };
    // Xử lý các nút điều hướng
    const navProducts = document.getElementById('nav-products');
    const navAbout = document.getElementById('nav-about');
    const navContact = document.getElementById('nav-contact');
    const navBlog = document.getElementById('nav-blog');

    function scrollToElement(element) {
      if (element) {
        element.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
    if (navProducts) navProducts.addEventListener('click', (e) => {
      e.preventDefault();
      scrollToElement(sections.sanpham);
    });
    if (navAbout) navAbout.addEventListener('click', (e) => {
      e.preventDefault();
      scrollToElement(sections['about-link']);
    });
    if (navContact) navContact.addEventListener('click', (e) => {
      e.preventDefault();
      scrollToElement(sections['contact-link']);
    });
    if (navBlog) navBlog.addEventListener('click', (e) => {
      e.preventDefault();
      scrollToElement(sections.blog);
    });
    const heroBtn = document.getElementById('hero-shop');
    if(heroBtn) heroBtn.addEventListener('click', (e) => {
      e.preventDefault();
      scrollToElement(sections.sanpham);
    });

    // Active menu theo scroll highlight (nhẹ nhàng)
    const sectionsArray = [
      { id: 'sanpham', name: 'Sản phẩm' },
      { id: 'about-link', name: 'Giới thiệu' },
      { id: 'contact-link', name: 'Liên hệ' },
      { id: 'blog', name: 'Tin tức' },
    ];
    const navItems = {
      sanpham: document.querySelector('.main-nav a[href="#sanpham"]'),
      about: document.querySelector('.main-nav a[href="#about-link"]'),
      contact: document.querySelector('.main-nav a[href="#contact-link"]'),
      blog: document.querySelector('.main-nav a[href="#blog"]'),
    };
    function setActiveMenu() {
      let current = '';
      const scrollPos = window.scrollY + 100;
      for (let sec of sectionsArray) {
        const element = document.getElementById(sec.id);
        if (element) {
          const offsetTop = element.offsetTop;
          const offsetBottom = offsetTop + element.offsetHeight;
          if (scrollPos >= offsetTop && scrollPos < offsetBottom) {
            current = sec.id;
            break;
          }
        }
      }
      // Xóa active tất cả
      document.querySelectorAll('.main-nav a').forEach(a => a.classList.remove('active'));
      if (current === 'sanpham' && navItems.sanpham) navItems.sanpham.classList.add('active');
      else if (current === 'about-link' && navItems.about) navItems.about.classList.add('active');
      else if (current === 'contact-link' && navItems.contact) navItems.contact.classList.add('active');
      else if (current === 'blog' && navItems.blog) navItems.blog.classList.add('active');
      else {
        // nếu ở đầu trang thì active trang chủ (trang chủ index)
        if (window.scrollY < 100) {
          const homeLink = document.querySelector('.main-nav a[href="index.html"]');
          if(homeLink) homeLink.classList.add('active');
        }
      }
    }
    window.addEventListener('scroll', setActiveMenu);
    setActiveMenu();
  })();
