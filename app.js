(function () {
  'use strict';

  const MESSENGER_URL = 'https://m.me/anh3tunhien';
  const STORAGE_KEYS = {
    orders: 'abtn_orders_v1',
    drills: 'abtn_drills_v1',
    reminders: 'abtn_reminders_v1',
    countdown: 'abtn_countdown_v1',
    notes: 'abtn_notes_v1',
    bookmarks: 'abtn_book_bookmarks_v1'
  };

  // Dữ liệu dự phòng khớp 100% với data/products.json nếu fetch gặp lỗi (VD: mở trực tiếp file://)
  const FALLBACK_PRODUCTS = [
    {
      id: 1,
      code: '#1',
      name: 'Casio fx-580VN X • Xanh nhạt',
      model: 'Casio fx-580VN X',
      serial: '000A0090AFCC',
      color: 'Xanh nhạt',
      seals: '2 tem',
      seal_count: 2,
      lid: 'Không nắp',
      lid_condition: 'Không nắp',
      category: '2 tem Không nắp',
      image_front: 'assets/images/machines/sn-000A0090AFCC-truoc.jpg',
      image_back: 'assets/images/machines/sn-000A0090AFCC-sau.jpg',
      has_back_image: true,
      photo_date: '24/11/2026',
      price: null,
      price_label: 'Chờ Cơ báo giá',
      status: 'Sẵn hàng',
      notes: null
    },
    {
      id: 2,
      code: '#2',
      name: 'Casio fx-580VN X • Xanh nhạt',
      model: 'Casio fx-580VN X',
      serial: '000A00626026',
      color: 'Xanh nhạt',
      seals: '2 tem',
      seal_count: 2,
      lid: 'Nắp xanh (Xấu)',
      lid_condition: 'Xấu',
      category: '2 tem Có nắp Xấu',
      image_front: 'assets/images/machines/sn-000A00626026-truoc.jpg',
      image_back: 'assets/images/machines/sn-000A00626026-sau.jpg',
      has_back_image: true,
      photo_date: '24/11/2026',
      price: null,
      price_label: 'Chờ Cơ báo giá',
      status: 'Sẵn hàng',
      notes: null
    },
    {
      id: 3,
      code: '#3',
      name: 'Casio fx-580VN X • Đen',
      model: 'Casio fx-580VN X',
      serial: '000C007CE5B1',
      color: 'Đen',
      seals: '2 tem',
      seal_count: 2,
      lid: 'Nắp trắng (Trung Bình)',
      lid_condition: 'Trung Bình',
      category: '2 tem Có nắp Trung Bình',
      image_front: 'assets/images/machines/sn-000C007CE5B1-truoc.jpg',
      image_back: 'assets/images/machines/sn-000C007CE5B1-sau.jpg',
      has_back_image: true,
      photo_date: '07/11/2026',
      price: null,
      price_label: 'Chờ Cơ báo giá',
      status: 'Sẵn hàng',
      notes: null
    },
    {
      id: 4,
      code: '#4',
      name: 'Casio fx-580VN X • Đen',
      model: 'Casio fx-580VN X',
      serial: '000A00657A7D',
      color: 'Đen',
      seals: '2 tem',
      seal_count: 2,
      lid: 'Nắp trắng (Trung Bình)',
      lid_condition: 'Trung Bình',
      category: '2 tem Có nắp Trung Bình',
      image_front: 'assets/images/machines/sn-000A00657A7D-truoc.jpg',
      image_back: null,
      has_back_image: false,
      photo_date: '30/10/2026',
      price: null,
      price_label: 'Chờ Cơ báo giá',
      status: 'Sẵn hàng',
      notes: 'CHỈ CÓ ẢNH MẶT TRƯỚC'
    },
    {
      id: 5,
      code: '#5',
      name: 'Casio fx-580VN X • Xanh nhạt',
      model: 'Casio fx-580VN X',
      serial: '000C0082A50E',
      color: 'Xanh nhạt',
      seals: '2 tem',
      seal_count: 2,
      lid: 'Nắp xanh (Trung Bình)',
      lid_condition: 'Trung Bình',
      category: '2 tem Có nắp Trung Bình',
      image_front: 'assets/images/machines/sn-000C0082A50E-truoc.jpg',
      image_back: 'assets/images/machines/sn-000C0082A50E-sau.jpg',
      has_back_image: true,
      photo_date: '20/11/2026',
      price: null,
      price_label: 'Chờ Cơ báo giá',
      status: 'Sẵn hàng',
      notes: null
    },
    {
      id: 6,
      code: '#6',
      name: 'Casio fx-580VN X • Xanh nhạt',
      model: 'Casio fx-580VN X',
      serial: '000C00785E67',
      color: 'Xanh nhạt',
      seals: '2 tem',
      seal_count: 2,
      lid: 'Nắp xanh (Trung Bình)',
      lid_condition: 'Trung Bình',
      category: '2 tem Có nắp Trung Bình',
      image_front: 'assets/images/machines/sn-000C00785E67-truoc.jpg',
      image_back: 'assets/images/machines/sn-000C00785E67-sau.jpg',
      has_back_image: true,
      photo_date: '24/11/2026',
      price: null,
      price_label: 'Chờ Cơ báo giá',
      status: 'Sẵn hàng',
      notes: null
    },
    {
      id: 7,
      code: '#7',
      name: 'Casio fx-580VN X • Hồng',
      model: 'Casio fx-580VN X',
      serial: '000A008ECCB5',
      color: 'Hồng',
      seals: '2 tem',
      seal_count: 2,
      lid: 'Nắp hồng (Trung Bình)',
      lid_condition: 'Trung Bình',
      category: '2 tem Có nắp Trung Bình',
      image_front: 'assets/images/machines/sn-000A008ECCB5-truoc.jpg',
      image_back: 'assets/images/machines/sn-000A008ECCB5-sau.jpg',
      has_back_image: true,
      photo_date: '24/11/2026',
      price: null,
      price_label: 'Chờ Cơ báo giá',
      status: 'Sẵn hàng',
      notes: null
    },
    {
      id: 8,
      code: '#8',
      name: 'Casio fx-580VN X • Đen',
      model: 'Casio fx-580VN X',
      serial: '000C008A8DFC',
      color: 'Đen',
      seals: '2 tem',
      seal_count: 2,
      lid: 'Nắp trắng (Đẹp)',
      lid_condition: 'Đẹp',
      category: '2 tem Có nắp Đẹp',
      image_front: 'assets/images/machines/sn-000C008A8DFC-truoc.jpg',
      image_back: 'assets/images/machines/sn-000C008A8DFC-sau.jpg',
      has_back_image: true,
      photo_date: '30/10/2026',
      price: null,
      price_label: 'Chờ Cơ báo giá',
      status: 'Sẵn hàng',
      notes: null
    },
    {
      id: 9,
      code: '#9',
      name: 'Casio fx-580VN X • Đen',
      model: 'Casio fx-580VN X',
      serial: '000C00859A5C',
      color: 'Đen',
      seals: '2 tem',
      seal_count: 2,
      lid: 'Nắp trắng (Đẹp)',
      lid_condition: 'Đẹp',
      category: '2 tem Có nắp Đẹp',
      image_front: 'assets/images/machines/sn-000C00859A5C-truoc.jpg',
      image_back: 'assets/images/machines/sn-000C00859A5C-sau.jpg',
      has_back_image: true,
      photo_date: '30/10/2026',
      price: null,
      price_label: 'Chờ Cơ báo giá',
      status: 'Sẵn hàng',
      notes: null
    },
    {
      id: 10,
      code: '#10',
      name: 'Casio fx-580VN X • Đen',
      model: 'Casio fx-580VN X',
      serial: '000C00BFDD05',
      color: 'Đen',
      seals: '2 tem',
      seal_count: 2,
      lid: 'Nắp trắng (Đẹp)',
      lid_condition: 'Đẹp',
      category: '2 tem Có nắp Đẹp',
      image_front: 'assets/images/machines/sn-000C00BFDD05-truoc.jpg',
      image_back: 'assets/images/machines/sn-000C00BFDD05-sau.jpg',
      has_back_image: true,
      photo_date: '30/10/2026',
      price: null,
      price_label: 'Chờ Cơ báo giá',
      status: 'Sẵn hàng',
      notes: null
    },
    {
      id: 11,
      code: '#11',
      name: 'Casio fx-580VN X • Đen',
      model: 'Casio fx-580VN X',
      serial: '000A009D5BFC',
      color: 'Đen',
      seals: '2 tem',
      seal_count: 2,
      lid: 'Nắp trắng (Đẹp)',
      lid_condition: 'Đẹp',
      category: '2 tem Có nắp Đẹp',
      image_front: 'assets/images/machines/sn-000A009D5BFC-truoc.jpg',
      image_back: 'assets/images/machines/sn-000A009D5BFC-sau.jpg',
      has_back_image: true,
      photo_date: '18/11/2026',
      price: null,
      price_label: 'Chờ Cơ báo giá',
      status: 'Sẵn hàng',
      notes: null
    },
    {
      id: 12,
      code: '#12',
      name: 'Casio fx-580VN X • Đen',
      model: 'Casio fx-580VN X',
      serial: '000C0084703C',
      color: 'Đen',
      seals: '2 tem',
      seal_count: 2,
      lid: 'Nắp trắng (Đẹp)',
      lid_condition: 'Đẹp',
      category: '2 tem Có nắp Đẹp',
      image_front: 'assets/images/machines/sn-000C0084703C-truoc.jpg',
      image_back: 'assets/images/machines/sn-000C0084703C-sau.jpg',
      has_back_image: true,
      photo_date: '24/11/2026',
      price: null,
      price_label: 'Chờ Cơ báo giá',
      status: 'Sẵn hàng',
      notes: null
    },
    {
      id: 13,
      code: '#13',
      name: 'Casio fx-580VN X • Đen',
      model: 'Casio fx-580VN X',
      serial: '000C00888323',
      color: 'Đen',
      seals: '2 tem',
      seal_count: 2,
      lid: 'Nắp trắng (Đẹp)',
      lid_condition: 'Đẹp',
      category: '2 tem Có nắp Đẹp',
      image_front: 'assets/images/machines/sn-000C00888323-truoc.jpg',
      image_back: 'assets/images/machines/sn-000C00888323-sau.jpg',
      has_back_image: true,
      photo_date: '24/11/2026',
      price: null,
      price_label: 'Chờ Cơ báo giá',
      status: 'Sẵn hàng',
      notes: null
    },
    {
      id: 14,
      code: '#14',
      name: 'Casio fx-580VN X • Xanh nhạt',
      model: 'Casio fx-580VN X',
      serial: '000C00917545',
      color: 'Xanh nhạt',
      seals: '2 tem',
      seal_count: 2,
      lid: 'Nắp xanh (Đẹp)',
      lid_condition: 'Đẹp',
      category: '2 tem Có nắp Đẹp',
      image_front: 'assets/images/machines/sn-000C00917545-truoc.jpg',
      image_back: 'assets/images/machines/sn-000C00917545-sau.jpg',
      has_back_image: true,
      photo_date: '24/11/2026',
      price: null,
      price_label: 'Chờ Cơ báo giá',
      status: 'Sẵn hàng',
      notes: null
    },
    {
      id: 15,
      code: '#15',
      name: 'Casio fx-580VN X • Xanh nhạt',
      model: 'Casio fx-580VN X',
      serial: '000A008E2531',
      color: 'Xanh nhạt',
      seals: '1 tem',
      seal_count: 1,
      lid: 'Nắp xanh (Trung Bình)',
      lid_condition: 'Trung Bình',
      category: '1 tem Có nắp Trung Bình',
      image_front: 'assets/images/machines/sn-000A008E2531-truoc.jpg',
      image_back: 'assets/images/machines/sn-000A008E2531-sau.jpg',
      has_back_image: true,
      photo_date: '24/11/2026',
      price: null,
      price_label: 'Chờ Cơ báo giá',
      status: 'Sẵn hàng',
      notes: null
    },
    {
      id: 16,
      code: '#16',
      name: 'Casio fx-580VN X • Đen',
      model: 'Casio fx-580VN X',
      serial: '000C0034AEFA',
      color: 'Đen',
      seals: '0 tem',
      seal_count: 0,
      lid: 'Nắp trắng viết tay nhiều chữ (Xấu)',
      lid_condition: 'Xấu',
      category: '0 tem Có nắp Xấu',
      image_front: 'assets/images/machines/sn-000C0034AEFA-truoc.jpg',
      image_back: 'assets/images/machines/sn-000C0034AEFA-sau.jpg',
      has_back_image: true,
      photo_date: '20/11/2026',
      price: null,
      price_label: 'Chờ Cơ báo giá',
      status: 'Sẵn hàng',
      notes: null
    },
    {
      id: 17,
      code: '#17',
      name: 'Máy chờ xác nhận model • Hồng/trắng skin Hello Kitty',
      model: 'Chờ xác nhận model',
      serial: '000A0065DDE5',
      color: 'Hồng/trắng skin Hello Kitty',
      seals: '0 tem',
      seal_count: 0,
      lid: 'Nắp Hello Kitty (Trung Bình)',
      lid_condition: 'Trung Bình',
      category: 'Máy chờ xác nhận model',
      image_front: 'assets/images/machines/sn-000A0065DDE5-truoc.jpg',
      image_back: 'assets/images/machines/sn-000A0065DDE5-sau.jpg',
      has_back_image: true,
      photo_date: '06/11/2026',
      price: null,
      price_label: 'Chờ Cơ báo giá',
      status: 'Chờ xác nhận model',
      notes: 'Skin Hello Kitty che tên model, CHƯA xác nhận model'
    },
    {
      id: 18,
      code: '#18',
      name: 'Casio fx-580VN X • Đen',
      model: 'Casio fx-580VN X',
      serial: '000A00D88F7',
      color: 'Đen',
      seals: '0 tem',
      seal_count: 0,
      lid: 'Nắp trắng (Trung Bình)',
      lid_condition: 'Trung Bình',
      category: '0 tem Có nắp Trung Bình',
      image_front: 'assets/images/machines/sn-000A00D88F7-truoc.jpg',
      image_back: 'assets/images/machines/sn-000A00D88F7-sau.jpg',
      has_back_image: true,
      photo_date: '20/11/2026',
      price: null,
      price_label: 'Chờ Cơ báo giá',
      status: 'Sẵn hàng',
      notes: null
    }
  ];

  // Fallback SVG nếu file ảnh chưa có hoặc tải lỗi
  window.ABTN_FALLBACK_IMG = function (serial, label) {
    const safeSerial = String(serial || 'CASIO').replace(/[<>&'"]/g, '');
    const safeLabel = String(label || 'Casio fx-580VN X').replace(/[<>&'"]/g, '');
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 450">
      <rect width="600" height="450" fill="#EEF2F6"/>
      <rect x="28" y="28" width="544" height="394" rx="18" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="2"/>
      <text x="300" y="185" text-anchor="middle" font-family="sans-serif" font-size="24" font-weight="700" fill="#0F1E3D">${safeLabel}</text>
      <text x="300" y="225" text-anchor="middle" font-family="monospace" font-size="22" font-weight="700" fill="#E8590C">SN ${safeSerial}</text>
      <text x="300" y="268" text-anchor="middle" font-family="sans-serif" font-size="16" fill="#64748B">Ảnh thật từ kho Anh Ba Tự Nhiên</text>
    </svg>`;
    return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
  };

  let products = [];
  const filterState = { seal: 'all', lid: 'all' };
  const cardSideState = {}; // id -> 'front' | 'back'

  function showToast(msg) {
    const toast = document.getElementById('toast');
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add('is-visible');
    clearTimeout(toast._timer);
    toast._timer = setTimeout(() => {
      toast.classList.remove('is-visible');
    }, 2400);
  }

  function escapeHtml(value) {
    return String(value == null ? '' : value)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function readStorage(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (_) {
      return fallback;
    }
  }

  function writeStorage(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (_) {
      // Ignore storage quota errors
    }
  }

  async function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(ta);
    return ok;
  }

  /* ==========================
     1. NAVIGATION MOBILE
     ========================== */
  function initMobileNav() {
    const toggle = document.getElementById('nav-toggle');
    const nav = document.getElementById('primary-nav');
    if (!toggle || !nav) return;

    toggle.addEventListener('click', () => {
      const open = nav.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });

    nav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        nav.classList.remove('is-open');
        toggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  /* ==========================
     2. KHO MÁY & BỘ LỌC
     ========================== */
  async function loadProducts() {
    try {
      const res = await fetch('data/products.json', { cache: 'no-store' });
      if (!res.ok) throw new Error('HTTP ' + res.status);
      const data = await res.json();
      if (Array.isArray(data) && data.length > 0) {
        products = data;
      } else {
        products = FALLBACK_PRODUCTS;
      }
    } catch (_) {
      products = FALLBACK_PRODUCTS;
    }

    populateMachineSelect();
    renderProducts();
  }

  function getSealClass(sealCount) {
    if (sealCount === 2) return 'tag-seal-2';
    if (sealCount === 1) return 'tag-seal-1';
    return 'tag-seal-0';
  }

  function getLidClass(condition) {
    if (condition === 'Đẹp') return 'tag-lid-good';
    if (condition === 'Trung Bình') return 'tag-lid-mid';
    return 'tag-lid-bad';
  }

  function renderProducts() {
    const grid = document.getElementById('machines-grid');
    const counter = document.getElementById('inventory-counter');
    const empty = document.getElementById('empty-filter-state');
    if (!grid || !counter || !empty) return;

    const filtered = products.filter((item) => {
      const matchSeal = filterState.seal === 'all' || item.seals === filterState.seal;
      const matchLid = filterState.lid === 'all' || item.lid_condition === filterState.lid;
      return matchSeal && matchLid;
    });

    counter.innerHTML = `Đang hiển thị <strong>${filtered.length} / ${products.length}</strong> máy thật`;

    if (filtered.length === 0) {
      grid.innerHTML = '';
      empty.classList.remove('is-hidden');
      return;
    }

    empty.classList.add('is-hidden');
    grid.innerHTML = filtered
      .map((item) => {
        const side = cardSideState[item.id] === 'back' && item.image_back ? 'back' : 'front';
        const imgSrc = side === 'back' ? item.image_back : item.image_front;
        const sideText = !item.image_back
          ? 'Chỉ có mặt trước'
          : side === 'back'
          ? 'Mặt sau • Chạm đổi góc'
          : 'Mặt trước • Chạm đổi góc';

        const noteHtml = item.notes
          ? `<p class="machine-note">${escapeHtml(item.notes)}</p>`
          : '';

        return `
          <article class="machine-card" data-id="${item.id}">
            <button
              type="button"
              class="machine-photo-btn"
              data-action="flip"
              data-id="${item.id}"
              aria-label="Đổi góc ảnh máy #${item.id} serial ${escapeHtml(item.serial)}"
            >
              <img
                src="${escapeHtml(imgSrc)}"
                alt="${escapeHtml(item.name)} - Serial ${escapeHtml(item.serial)}"
                class="machine-photo"
                loading="lazy"
                onerror="this.onerror=null;this.src=window.ABTN_FALLBACK_IMG('${escapeHtml(item.serial)}','${escapeHtml(item.name)}')"
              />
              <span class="photo-badge-id">#${item.id}</span>
              <span class="photo-badge-side">${escapeHtml(sideText)}</span>
            </button>

            <div class="machine-body">
              <h3 class="machine-title">${escapeHtml(item.name)}</h3>
              <p class="machine-meta">
                #${item.id} • SN <span class="serial-code">${escapeHtml(item.serial)}</span> • Ảnh ngày ${escapeHtml(item.photo_date)}
              </p>

              <div class="machine-tags">
                <span class="tag ${getSealClass(item.seal_count)}">${escapeHtml(item.seals)} Bitex</span>
                <span class="tag ${getLidClass(item.lid_condition)}">${escapeHtml(item.lid)}</span>
              </div>

              ${noteHtml}

              <div class="machine-footer">
                <span class="machine-price">${escapeHtml(item.price_label || 'Chờ Cơ báo giá')}</span>
                <button
                  type="button"
                  class="btn btn-primary btn-sm"
                  data-action="order"
                  data-id="${item.id}"
                >
                  Đặt máy
                </button>
              </div>
            </div>
          </article>
        `;
      })
      .join('');
  }

  function initInventoryEvents() {
    const sealGroup = document.getElementById('filter-seals');
    const lidGroup = document.getElementById('filter-lid');
    const grid = document.getElementById('machines-grid');
    const resetBtn = document.getElementById('reset-filters-btn');

    if (sealGroup) {
      sealGroup.addEventListener('click', (e) => {
        const btn = e.target.closest('[data-seal]');
        if (!btn) return;
        filterState.seal = btn.dataset.seal;
        sealGroup.querySelectorAll('.filter-pill').forEach((p) => p.classList.remove('is-active'));
        btn.classList.add('is-active');
        renderProducts();
      });
    }

    if (lidGroup) {
      lidGroup.addEventListener('click', (e) => {
        const btn = e.target.closest('[data-lid]');
        if (!btn) return;
        filterState.lid = btn.dataset.lid;
        lidGroup.querySelectorAll('.filter-pill').forEach((p) => p.classList.remove('is-active'));
        btn.classList.add('is-active');
        renderProducts();
      });
    }

    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        filterState.seal = 'all';
        filterState.lid = 'all';
        document.querySelectorAll('#filter-seals .filter-pill, #filter-lid .filter-pill').forEach((p) => {
          p.classList.toggle('is-active', p.dataset.seal === 'all' || p.dataset.lid === 'all');
        });
        renderProducts();
      });
    }

    if (grid) {
      grid.addEventListener('click', (e) => {
        const flipBtn = e.target.closest('[data-action="flip"]');
        if (flipBtn) {
          const id = Number(flipBtn.dataset.id);
          const item = products.find((p) => p.id === id);
          if (!item) return;
          if (!item.image_back) {
            showToast(`Máy #${id} (${item.serial}) hiện chỉ có ảnh mặt trước.`);
            return;
          }
          cardSideState[id] = cardSideState[id] === 'back' ? 'front' : 'back';
          renderProducts();
          return;
        }

        const orderBtn = e.target.closest('[data-action="order"]');
        if (orderBtn) {
          const id = Number(orderBtn.dataset.id);
          selectMachineForOrder(id);
        }
      });
    }
  }

  function populateMachineSelect() {
    const select = document.getElementById('machine-select');
    if (!select) return;
    const options = products
      .map(
        (m) =>
          `<option value="${m.id}">#${m.id} • SN ${escapeHtml(m.serial)} • ${escapeHtml(m.color)} • ${escapeHtml(m.seals)} • ${escapeHtml(m.lid)}</option>`
      )
      .join('');
    select.innerHTML =
      '<option value="">-- Chưa chọn máy cụ thể (tư vấn theo phân loại) --</option>' + options;
  }

  function updateSelectedPreview(machineId) {
    const preview = document.getElementById('selected-preview-text');
    if (!preview) return;
    if (!machineId) {
      preview.textContent =
        'Chưa chọn máy cụ thể — bạn có thể chọn ở danh sách hoặc từ Kho máy (#1 – #18).';
      return;
    }
    const item = products.find((p) => p.id === Number(machineId));
    if (!item) return;
    preview.textContent = `#${item.id} • ${item.name} • SN ${item.serial} • ${item.seals} • ${item.lid} (Giá: Chờ Cơ báo giá)`;
  }

  function selectMachineForOrder(id) {
    const machineSelect = document.getElementById('machine-select');
    const categorySelect = document.getElementById('category-select');
    const orderSection = document.getElementById('dat-may');
    const item = products.find((p) => p.id === Number(id));
    if (!item || !machineSelect || !categorySelect) return;

    machineSelect.value = String(item.id);
    categorySelect.value = item.category;
    updateSelectedPreview(item.id);

    if (orderSection) {
      orderSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    showToast(`Đã chọn máy #${item.id} (SN ${item.serial}) vào form đặt máy`);
  }

  /* ==========================
     3. PHÒNG TEST MÁY (SHIFT + 7 + ON)
     ========================== */
  function initTestSimulator() {
    const stepBadge = document.getElementById('sim-step-badge');
    const lcdMode = document.getElementById('sim-lcd-mode');
    const lastKeyEl = document.getElementById('sim-last-key');
    const lcdScreen = document.getElementById('sim-lcd-screen');
    const lcdHint = document.getElementById('sim-lcd-hint');
    const dots = [
      document.getElementById('dot-1'),
      document.getElementById('dot-2'),
      document.getElementById('dot-3')
    ];
    const keys = document.querySelectorAll('.calc-key');

    let step = 0; // 0 -> 1 (SHIFT) -> 2 (7) -> 3 (ON / Diagnostic)
    let diagPhase = 'idle'; // idle | diag | lcd_done | serial_shown | menu_done
    let shiftCountAfter9 = 0;

    function highlightNextKey() {
      keys.forEach((k) => k.classList.remove('is-suggested'));
      let nextKey = null;
      if (step === 0) nextKey = 'SHIFT';
      else if (step === 1) nextKey = '7';
      else if (step === 2) nextKey = 'ON';
      else if (diagPhase === 'diag') nextKey = '9';
      else if (diagPhase === 'lcd_done') nextKey = 'SHIFT';
      else if (diagPhase === 'serial_shown') nextKey = 'MENU';
      else if (diagPhase === 'menu_done') nextKey = 'AC';

      if (nextKey) {
        const el = document.querySelector(`.calc-key[data-key="${nextKey}"]`);
        if (el) el.classList.add('is-suggested');
      }
    }

    function updateDots() {
      dots.forEach((dot, idx) => {
        if (!dot) return;
        dot.classList.toggle('is-done', step > idx);
      });
    }

    function resetSim(lastKeyLabel) {
      step = 0;
      diagPhase = 'idle';
      shiftCountAfter9 = 0;
      stepBadge.textContent = 'Bước 0/3';
      lcdMode.textContent = 'CHỜ LỆNH TEST';
      lastKeyEl.textContent = `Phím vừa bấm: ${lastKeyLabel || 'Chưa có'}`;
      lcdScreen.innerHTML = 'CASIO fx-580VN X<br />Bấm đúng thứ tự: SHIFT → 7 → ON';
      lcdHint.textContent = 'Gợi ý: Bấm phím SHIFT trước (Bước 1/3)';
      updateDots();
      highlightNextKey();
    }

    keys.forEach((btn) => {
      btn.addEventListener('click', () => {
        const key = btn.dataset.key;
        lastKeyEl.textContent = `Phím vừa bấm: ${key}`;

        if (key === 'AC') {
          resetSim('AC / Reset');
          return;
        }

        // Giai đoạn 0 -> 3: SHIFT -> 7 -> ON
        if (step < 3) {
          if (step === 0 && key === 'SHIFT') {
            step = 1;
            stepBadge.textContent = 'Bước 1/3';
            lcdMode.textContent = 'ĐANG GIỮ SHIFT';
            lcdScreen.innerHTML = '[SHIFT] đã nhận!<br />Tiếp theo bấm phím 7...';
            lcdHint.textContent = 'Gợi ý: Bấm phím 7 (Bước 2/3)';
          } else if (step === 1 && key === '7') {
            step = 2;
            stepBadge.textContent = 'Bước 2/3';
            lcdMode.textContent = 'SHIFT + 7';
            lcdScreen.innerHTML = '[SHIFT] + [7] đã nhận!<br />Bấm ON để vào Diagnostic Mode...';
            lcdHint.textContent = 'Gợi ý: Bấm phím ON (Bước 3/3)';
          } else if (step === 2 && key === 'ON') {
            step = 3;
            diagPhase = 'diag';
            stepBadge.textContent = 'Bước 3/3';
            lcdMode.textContent = 'DIAGNOSTIC MODE OK';
            lcdScreen.innerHTML = 'DIAGNOSTIC<br />Press 9 to LCD & Check ID';
            lcdHint.textContent = 'Hoàn tất 3/3! Bấm phím 9 để tiếp tục quy trình check serial.';
          } else {
            lcdMode.textContent = 'SAI THỨ TỰ';
            lcdScreen.innerHTML = `Bạn vừa bấm [${key}] chưa đúng bước.<br />Hãy bấm đúng: SHIFT → 7 → ON`;
            lcdHint.textContent = 'Hoặc bấm AC / Reset để bắt đầu lại từ Bước 0/3.';
          }
          updateDots();
          highlightNextKey();
          return;
        }

        // Sau khi vào Diagnostic (Bước 3/3)
        if (key === '9' && diagPhase === 'diag') {
          diagPhase = 'lcd_done';
          shiftCountAfter9 = 0;
          lcdMode.textContent = 'TEST LCD OK';
          lcdScreen.innerHTML = 'LCD CONTRAST & PIXEL: OK<br />Bấm SHIFT 5 lần để xem Serial (0/5)';
          lcdHint.textContent = 'Bước tiếp: Bấm phím SHIFT đủ 5 lần.';
        } else if (key === 'SHIFT' && diagPhase === 'lcd_done') {
          shiftCountAfter9 += 1;
          if (shiftCountAfter9 < 5) {
            lcdMode.textContent = `CHECK SERIAL (${shiftCountAfter9}/5)`;
            lcdScreen.innerHTML = `Đang đọc ROM / Serial...<br />Đã bấm SHIFT: ${shiftCountAfter9} / 5 lần`;
            lcdHint.textContent = `Bấm thêm ${5 - shiftCountAfter9} lần SHIFT nữa.`;
          } else {
            diagPhase = 'serial_shown';
            lcdMode.textContent = 'SERIAL & ROM OK';
            lcdScreen.innerHTML = 'ID: 000C 008A 8DFC<br />VER: 03.00 • MAIN ZIN BITEX OK';
            lcdHint.textContent = 'Bước 4: Bấm MENU để test phím, sau đó bấm AC để thoát.';
          }
        } else if (key === 'MENU') {
          diagPhase = 'menu_done';
          lcdMode.textContent = 'KEY TEST';
          lcdScreen.innerHTML = 'MENU KEY MATRIX: OK<br />Tất cả phím nhận tín hiệu chuẩn!';
          lcdHint.textContent = 'Bước 5: Bấm AC / Reset để kết thúc phiên test.';
        } else {
          lcdHint.textContent = 'Làm theo gợi ý: 9 → SHIFT (5 lần) → MENU → AC.';
        }
        highlightNextKey();
      });
    });

    resetSim('Chưa có');
  }

  /* ==========================
     4. FORM ĐẶT MÁY QUA MESSENGER
     ========================== */
  function normalizePhone(raw) {
    return String(raw || '').replace(/[\s.-]/g, '');
  }

  function isValidVietnamesePhone(raw) {
    const cleaned = normalizePhone(raw);
    return /^(0|\+84)(3|5|7|8|9)[0-9]{8}$/.test(cleaned);
  }

  function generateOrderCode() {
    const now = new Date();
    const yy = String(now.getFullYear()).slice(-2);
    const mm = String(now.getMonth() + 1).padStart(2, '0');
    const dd = String(now.getDate()).padStart(2, '0');
    const rand = Math.random().toString(36).substring(2, 6).toUpperCase();
    return `ABTN-${yy}${mm}${dd}-${rand}`;
  }

  function initOrderForm() {
    const form = document.getElementById('order-form');
    const machineSelect = document.getElementById('machine-select');
    const categorySelect = document.getElementById('category-select');
    const budgetInput = document.getElementById('budget-input');
    const phoneInput = document.getElementById('phone-input');
    const errorBox = document.getElementById('order-form-error');
    const resultBox = document.getElementById('order-result-box');
    const orderCodeEl = document.getElementById('generated-order-code');
    const copyTextarea = document.getElementById('order-copy-text');
    const copyBtn = document.getElementById('copy-order-btn');

    if (!form) return;

    machineSelect.addEventListener('change', () => {
      const id = Number(machineSelect.value);
      updateSelectedPreview(id);
      if (id) {
        const item = products.find((p) => p.id === id);
        if (item && item.category) {
          categorySelect.value = item.category;
        }
      }
    });

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      errorBox.classList.add('is-hidden');
      errorBox.textContent = '';

      const category = categorySelect.value.trim();
      const phoneRaw = phoneInput.value.trim();
      const budget = budgetInput.value.trim() || 'Chờ Cơ báo giá';
      const selectedId = Number(machineSelect.value);
      const selectedMachine = products.find((p) => p.id === selectedId) || null;

      if (!category) {
        errorBox.textContent = 'Vui lòng chọn "Phân loại quan tâm *" trước khi gửi.';
        errorBox.classList.remove('is-hidden');
        categorySelect.focus();
        return;
      }

      if (!isValidVietnamesePhone(phoneRaw)) {
        errorBox.textContent =
          'Số điện thoại chưa đúng định dạng Việt Nam (VD: 0912345678 hoặc +84912345678).';
        errorBox.classList.remove('is-hidden');
        phoneInput.focus();
        return;
      }

      const cleanedPhone = normalizePhone(phoneRaw);
      const orderCode = generateOrderCode();
      const createdAt = new Date().toLocaleString('vi-VN');

      const machineLine = selectedMachine
        ? `#${selectedMachine.id} • ${selectedMachine.name} • SN ${selectedMachine.serial} (${selectedMachine.seals}, ${selectedMachine.lid})`
        : 'Chưa chốt chiếc cụ thể (Nhờ Cơ tư vấn theo phân loại)';

      const message = [
        `Chào Page Anh Ba Tự Nhiên, mình muốn đặt/hỏi giá máy:`,
        `- Mã đơn: ${orderCode}`,
        `- Máy cụ thể: ${machineLine}`,
        `- Phân loại quan tâm: ${category}`,
        `- Mức giá quan tâm (~): ${budget}`,
        `- SĐT liên hệ: ${cleanedPhone}`,
        `- Yêu cầu: Báo giá + gửi ảnh/clip test máy đồng kiểm COD (kèm Ebook 100 mẹo Casio & Pin Maxell Nhật).`
      ].join('\n');

      // Lưu vào localStorage
      const orders = readStorage(STORAGE_KEYS.orders, []);
      orders.unshift({
        orderCode,
        machineId: selectedMachine ? selectedMachine.id : null,
        machineSerial: selectedMachine ? selectedMachine.serial : null,
        machineLabel: machineLine,
        category,
        budget,
        phone: cleanedPhone,
        createdAt,
        status: 'Đã tạo tin nhắn — Chờ Cơ xác nhận qua Messenger',
        message
      });
      writeStorage(STORAGE_KEYS.orders, orders.slice(0, 50));

      // Hiện ngay khung nội dung sao chép TRÊN FORM (không chuyển trang, không mở tab mới)
      orderCodeEl.textContent = orderCode;
      copyTextarea.value = message;
      copyBtn.textContent = 'Sao chép';
      resultBox.classList.remove('is-hidden');
      resultBox.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      showToast(`Đã tạo mã đơn ${orderCode}`);
    });

    copyBtn.addEventListener('click', async () => {
      if (!copyTextarea.value) return;
      try {
        await copyText(copyTextarea.value);
        copyBtn.textContent = 'Đã sao chép';
        showToast('Đã sao chép nội dung đơn! Hãy bấm Mở Messenger để dán.');
      } catch (_) {
        copyTextarea.select();
        showToast('Hãy nhấn Ctrl+C / Sao chép thủ công trong khung.');
      }
    });
  }

  /* ==========================
     5. KHU TỰ HỌC MIỄN PHÍ (5 TAB)
     ========================== */
  const STUDY_BOOKS = [
    {
      id: 'ebook-100',
      tag: 'Tặng kèm khi mua máy',
      isEbook: true,
      title: 'Ebook 100 Mẹo Bấm Máy Casio THPT',
      desc: 'Tổng hợp 100 kỹ thuật bấm máy siêu tốc Toán • Lý • Hóa cho Casio fx-580VN X (nhận qua Messenger sau khi mua máy).',
      guide: 'Nhận bản PDF đầy đủ qua Messenger m.me/anh3tunhien kèm đơn máy.'
    },
    {
      id: 'toan-pt',
      tag: 'Toán THPT',
      isEbook: false,
      title: 'Giải Phương Trình, Bất PT & Hệ 4 Ẩn',
      desc: 'Dùng MENU 9 và SOLVE tìm nghiệm nhanh, kiểm tra nghiệm ngoại lai và tham số m.',
      guide: 'Mẹo nhanh: MENU → 9 → 1 (Hệ PT) hoặc MENU → 9 → 2 (Đa thức bậc 2–4).'
    },
    {
      id: 'toan-tichphan',
      tag: 'Toán 12',
      isEbook: false,
      title: 'Tích Phân, Số Phức & Vector Oxyz',
      desc: 'Bấm tích phân xác định, tính modun số phức (MENU 2) và tích có hướng vector (MENU 5).',
      guide: 'Mẹo nhanh: Gán A, B, C bằng STO để lưu kết quả tích phân rồi thử đáp án.'
    },
    {
      id: 'ly-dao-dong',
      tag: 'Vật Lý 12',
      isEbook: false,
      title: 'Tổng Hợp Dao Động & Điện Xoay Chiều',
      desc: 'Chuyển nhanh sang chế độ số phức MENU 2 với dạng góc ∠ (SHIFT + ENG) để cộng biên độ.',
      guide: 'Mẹo nhanh: Nhớ đưa đơn vị góc về Radian (SHIFT → MENU → 2 → 2).'
    },
    {
      id: 'hoa-mol',
      tag: 'Hóa Học',
      isEbook: false,
      title: 'Cân Bằng Hệ Số & Bảo Toàn Electron',
      desc: 'Thiết lập hệ 2–3 ẩn bằng MENU 9 để giải nhanh bài toán hỗn hợp kim loại và este.',
      guide: 'Mẹo nhanh: Đặt ẩn số mol lần lượt x, y, z theo bảo toàn khối lượng & bảo toàn e.'
    },
    {
      id: 'meo-table',
      tag: 'Phòng thi',
      isEbook: false,
      title: 'Khảo Sát Hàm Số Bằng Bảng Giá Trị (MENU 8)',
      desc: 'Tìm cực trị, GTLN/GTNN trên đoạn [a, b] với bước nhảy Step = (b - a) / 29.',
      guide: 'Mẹo nhanh: Tắt g(x) trong SETUP để mở rộng tối đa số dòng bảng TABLE.'
    }
  ];

  const STUDY_DRILLS = [
    {
      id: 'd1',
      question: 'Câu 1: Để vào chế độ Số phức (Complex) tính điện xoay chiều trên fx-580VN X, bấm phím nào?',
      options: ['MENU → 2', 'MENU → 5', 'MENU → 8', 'SHIFT → 7'],
      correct: 0,
      explain: 'MENU → 2 đưa máy vào chế độ Complex (hiển thị chữ i trên màn hình).'
    },
    {
      id: 'd2',
      question: 'Câu 2: Để lập bảng giá trị Table khảo sát hàm f(x) trên đoạn [a, b], bấm tổ hợp nào?',
      options: ['MENU → 4', 'MENU → 8', 'MENU → 9', 'SHIFT → 9'],
      correct: 1,
      explain: 'MENU → 8 là chức năng Table giúp tìm nhanh GTLN/GTNN và số nghiệm.'
    },
    {
      id: 'd3',
      question: 'Câu 3: Để chuyển đơn vị góc từ Độ (D) sang Radian (R) trên fx-580VN X, bấm gì?',
      options: ['SHIFT → MENU → 2 → 2', 'SHIFT → 7 → ON', 'MENU → 1 → 2', 'ALPHA → MODE'],
      correct: 0,
      explain: 'SHIFT → MENU (SETUP) → 2 (Angle Unit) → 2 (Radian).'
    },
    {
      id: 'd4',
      question: 'Câu 4: Để gán kết quả đang hiện trên màn hình vào biến nhớ A, dùng phím nào?',
      options: ['STO → A', 'SHIFT → STO → A', 'ALPHA → A', 'OPTN → A'],
      correct: 0,
      explain: 'Trên fx-580VN X, bấm trực tiếp STO rồi bấm phím có chữ A màu đỏ.'
    }
  ];

  function initStudyTabs() {
    const tabs = document.querySelectorAll('.study-tab');
    const panels = document.querySelectorAll('.study-panel');
    tabs.forEach((tab) => {
      tab.addEventListener('click', () => {
        const targetId = tab.dataset.tab;
        tabs.forEach((t) => {
          const active = t === tab;
          t.classList.toggle('is-active', active);
          t.setAttribute('aria-selected', active ? 'true' : 'false');
        });
        panels.forEach((panel) => {
          const active = panel.id === targetId;
          panel.classList.toggle('is-active', active);
          panel.hidden = !active;
        });
      });
    });
  }

  function initBooksTab() {
    const grid = document.getElementById('books-grid');
    if (!grid) return;

    function render() {
      const bookmarks = readStorage(STORAGE_KEYS.bookmarks, []);
      grid.innerHTML = STUDY_BOOKS.map((b) => {
        const saved = bookmarks.includes(b.id);
        return `
          <article class="book-card">
            <span class="book-tag ${b.isEbook ? 'is-ebook' : ''}">${escapeHtml(b.tag)}</span>
            <h3>${escapeHtml(b.title)}</h3>
            <p>${escapeHtml(b.desc)}</p>
            <div class="book-guide">${escapeHtml(b.guide)}</div>
            <div class="book-actions">
              <button
                type="button"
                class="btn btn-sm ${saved ? 'btn-primary' : 'btn-outline-navy'}"
                data-bookmark="${b.id}"
              >
                ${saved ? 'Đã đánh dấu ★' : 'Lưu vào mục ôn'}
              </button>
              ${
                b.isEbook
                  ? `<a href="${MESSENGER_URL}" target="_blank" rel="noopener noreferrer" class="btn btn-sm btn-primary">Nhận qua Messenger</a>`
                  : ''
              }
            </div>
          </article>
        `;
      }).join('');
    }

    grid.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-bookmark]');
      if (!btn) return;
      const id = btn.dataset.bookmark;
      const bookmarks = readStorage(STORAGE_KEYS.bookmarks, []);
      const idx = bookmarks.indexOf(id);
      if (idx === -1) {
        bookmarks.push(id);
        showToast('Đã lưu tài liệu vào máy của bạn.');
      } else {
        bookmarks.splice(idx, 1);
      }
      writeStorage(STORAGE_KEYS.bookmarks, bookmarks);
      render();
    });

    render();
  }

  function initDrillsTab() {
    const list = document.getElementById('drills-list');
    const scoreEl = document.getElementById('drill-score');
    const resetBtn = document.getElementById('reset-drills-btn');
    if (!list || !scoreEl) return;

    function render() {
      const answers = readStorage(STORAGE_KEYS.drills, {});
      let correctCount = 0;
      STUDY_DRILLS.forEach((q) => {
        if (answers[q.id] === q.correct) correctCount += 1;
      });
      scoreEl.textContent = `${correctCount} / ${STUDY_DRILLS.length}`;

      list.innerHTML = STUDY_DRILLS.map((q) => {
        const picked = answers[q.id];
        const hasPicked = typeof picked === 'number';
        const optionsHtml = q.options
          .map((opt, idx) => {
            let cls = 'drill-opt';
            if (hasPicked) {
              if (idx === q.correct) cls += ' is-correct';
              else if (idx === picked) cls += ' is-wrong';
            }
            return `<button type="button" class="${cls}" data-q="${q.id}" data-idx="${idx}">${escapeHtml(opt)}</button>`;
          })
          .join('');

        return `
          <article class="drill-card">
            <h4>${escapeHtml(q.question)}</h4>
            <div class="drill-options">${optionsHtml}</div>
            ${hasPicked ? `<div class="drill-explain"><strong>Giải thích:</strong> ${escapeHtml(q.explain)}</div>` : ''}
          </article>
        `;
      }).join('');
    }

    list.addEventListener('click', (e) => {
      const btn = e.target.closest('.drill-opt');
      if (!btn) return;
      const answers = readStorage(STORAGE_KEYS.drills, {});
      answers[btn.dataset.q] = Number(btn.dataset.idx);
      writeStorage(STORAGE_KEYS.drills, answers);
      render();
    });

    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        writeStorage(STORAGE_KEYS.drills, {});
        render();
      });
    }

    render();
  }

  function initReminderTab() {
    const display = document.getElementById('pomodoro-display');
    const startBtn = document.getElementById('pomodoro-start-btn');
    const resetBtn = document.getElementById('pomodoro-reset-btn');
    const statusEl = document.getElementById('pomodoro-status');
    const presetBtns = document.querySelectorAll('[data-minutes]');
    const form = document.getElementById('reminder-form');
    const timeInput = document.getElementById('reminder-time');
    const titleInput = document.getElementById('reminder-title');
    const listEl = document.getElementById('reminder-list');

    let defaultSeconds = 25 * 60;
    let remaining = defaultSeconds;
    let timerId = null;

    function formatClock(sec) {
      const m = String(Math.floor(sec / 60)).padStart(2, '0');
      const s = String(sec % 60).padStart(2, '0');
      return `${m}:${s}`;
    }

    function updateClock() {
      if (display) display.textContent = formatClock(remaining);
    }

    function stopTimer() {
      if (timerId) {
        clearInterval(timerId);
        timerId = null;
      }
      if (startBtn) startBtn.textContent = 'Bắt đầu';
    }

    presetBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        stopTimer();
        presetBtns.forEach((b) => b.classList.remove('is-active'));
        btn.classList.add('is-active');
        defaultSeconds = Number(btn.dataset.minutes) * 60;
        remaining = defaultSeconds;
        updateClock();
        if (statusEl) statusEl.textContent = `Đã đặt mốc ${btn.dataset.minutes} phút.`;
      });
    });

    if (startBtn) {
      startBtn.addEventListener('click', () => {
        if (timerId) {
          stopTimer();
          if (statusEl) statusEl.textContent = 'Đã tạm dừng đồng hồ.';
          return;
        }
        startBtn.textContent = 'Tạm dừng';
        if (statusEl) statusEl.textContent = 'Đang đếm giờ tập trung...';
        timerId = setInterval(() => {
          remaining -= 1;
          updateClock();
          if (remaining <= 0) {
            stopTimer();
            remaining = defaultSeconds;
            updateClock();
            if (statusEl) statusEl.textContent = 'Hoàn thành phiên học! Nghỉ ngơi nhẹ nhé.';
            showToast('Hết giờ tập trung!');
          }
        }, 1000);
      });
    }

    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        stopTimer();
        remaining = defaultSeconds;
        updateClock();
        if (statusEl) statusEl.textContent = 'Đã đặt lại đồng hồ.';
      });
    }

    function renderReminders() {
      if (!listEl) return;
      const items = readStorage(STORAGE_KEYS.reminders, [
        { id: 1, time: '19:30', title: 'Luyện 20 câu bấm máy Toán THPT', done: false }
      ]);
      if (items.length === 0) {
        listEl.innerHTML = '<li class="study-hint">Chưa có lịch nhắc nào.</li>';
        return;
      }
      listEl.innerHTML = items
        .map(
          (item) => `
          <li class="reminder-item ${item.done ? 'is-done' : ''}">
            <label>
              <input type="checkbox" data-toggle="${item.id}" ${item.done ? 'checked' : ''} />
              <span><strong>${escapeHtml(item.time)}</strong> — ${escapeHtml(item.title)}</span>
            </label>
            <button type="button" class="icon-delete-btn" data-del="${item.id}">Xóa</button>
          </li>
        `
        )
        .join('');
    }

    if (form) {
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        const title = titleInput.value.trim();
        const time = timeInput.value;
        if (!title || !time) return;
        const items = readStorage(STORAGE_KEYS.reminders, [
          { id: 1, time: '19:30', title: 'Luyện 20 câu bấm máy Toán THPT', done: false }
        ]);
        items.push({ id: Date.now(), time, title, done: false });
        writeStorage(STORAGE_KEYS.reminders, items);
        titleInput.value = '';
        renderReminders();
      });
    }

    if (listEl) {
      listEl.addEventListener('click', (e) => {
        const del = e.target.closest('[data-del]');
        if (del) {
          const id = Number(del.dataset.del);
          const items = readStorage(STORAGE_KEYS.reminders, []).filter((i) => i.id !== id);
          writeStorage(STORAGE_KEYS.reminders, items);
          renderReminders();
        }
      });

      listEl.addEventListener('change', (e) => {
        const cb = e.target.closest('[data-toggle]');
        if (!cb) return;
        const id = Number(cb.dataset.toggle);
        const items = readStorage(STORAGE_KEYS.reminders, []).map((i) =>
          i.id === id ? { ...i, done: cb.checked } : i
        );
        writeStorage(STORAGE_KEYS.reminders, items);
        renderReminders();
      });
    }

    updateClock();
    renderReminders();
  }

  function initCountdownTab() {
    const titleView = document.getElementById('countdown-title-view');
    const goalView = document.getElementById('countdown-goal-view');
    const daysEl = document.getElementById('cd-days');
    const hoursEl = document.getElementById('cd-hours');
    const minsEl = document.getElementById('cd-mins');
    const secsEl = document.getElementById('cd-secs');
    const form = document.getElementById('countdown-form');
    const nameInput = document.getElementById('exam-name-input');
    const dateInput = document.getElementById('exam-date-input');
    const goalInput = document.getElementById('exam-goal-input');

    const defaultState = {
      name: 'Kỳ thi Tốt nghiệp THPT',
      date: '2027-06-26',
      goal: 'Mục tiêu: Giữ phong độ luyện đề mỗi ngày, không để mất điểm câu bấm máy!'
    };

    function getState() {
      return readStorage(STORAGE_KEYS.countdown, defaultState);
    }

    function syncInputs() {
      const s = getState();
      if (nameInput) nameInput.value = s.name;
      if (dateInput) dateInput.value = s.date;
      if (goalInput) goalInput.value = s.goal;
      if (titleView) titleView.textContent = s.name || defaultState.name;
      if (goalView) goalView.textContent = s.goal || defaultState.goal;
    }

    function tick() {
      const s = getState();
      const target = new Date(`${s.date}T07:30:00`).getTime();
      const diff = Math.max(0, target - Date.now());
      const days = Math.floor(diff / (1000 * 60 * 60 * 24));
      const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
      const mins = Math.floor((diff / (1000 * 60)) % 60);
      const secs = Math.floor((diff / 1000) % 60);

      if (daysEl) daysEl.textContent = String(days);
      if (hoursEl) hoursEl.textContent = String(hours).padStart(2, '0');
      if (minsEl) minsEl.textContent = String(mins).padStart(2, '0');
      if (secsEl) secsEl.textContent = String(secs).padStart(2, '0');
    }

    if (form) {
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        const next = {
          name: nameInput.value.trim() || defaultState.name,
          date: dateInput.value || defaultState.date,
          goal: goalInput.value.trim() || defaultState.goal
        };
        writeStorage(STORAGE_KEYS.countdown, next);
        syncInputs();
        tick();
        showToast('Đã lưu ngày thi & mục tiêu trên máy!');
      });
    }

    syncInputs();
    tick();
    setInterval(tick, 1000);
  }

  function initNotesTab() {
    const form = document.getElementById('note-form');
    const subjectEl = document.getElementById('note-subject');
    const titleEl = document.getElementById('note-title');
    const contentEl = document.getElementById('note-content');
    const listEl = document.getElementById('notes-list');
    const badgeEl = document.getElementById('notes-storage-badge');
    if (!form || !listEl) return;

    const DB_NAME = 'abtn_study_db';
    const STORE_NAME = 'notes';
    let dbInstance = null;

    function openDb() {
      return new Promise((resolve, reject) => {
        if (!('indexedDB' in window)) return reject(new Error('No IDB'));
        const req = indexedDB.open(DB_NAME, 1);
        req.onupgradeneeded = (ev) => {
          const db = ev.target.result;
          if (!db.objectStoreNames.contains(STORE_NAME)) {
            db.createObjectStore(STORE_NAME, { keyPath: 'id' });
          }
        };
        req.onsuccess = () => resolve(req.result);
        req.onerror = () => reject(req.error);
      });
    }

    async function getAllNotes() {
      if (dbInstance) {
        return new Promise((resolve) => {
          const tx = dbInstance.transaction(STORE_NAME, 'readonly');
          const req = tx.objectStore(STORE_NAME).getAll();
          req.onsuccess = () => resolve((req.result || []).sort((a, b) => b.id - a.id));
          req.onerror = () => resolve(readStorage(STORAGE_KEYS.notes, []));
        });
      }
      return readStorage(STORAGE_KEYS.notes, []);
    }

    async function saveNote(note) {
      if (dbInstance) {
        return new Promise((resolve) => {
          const tx = dbInstance.transaction(STORE_NAME, 'readwrite');
          tx.objectStore(STORE_NAME).put(note);
          tx.oncomplete = () => resolve();
          tx.onerror = () => resolve();
        });
      }
      const list = readStorage(STORAGE_KEYS.notes, []);
      list.unshift(note);
      writeStorage(STORAGE_KEYS.notes, list);
    }

    async function deleteNote(id) {
      if (dbInstance) {
        return new Promise((resolve) => {
          const tx = dbInstance.transaction(STORE_NAME, 'readwrite');
          tx.objectStore(STORE_NAME).delete(id);
          tx.oncomplete = () => resolve();
          tx.onerror = () => resolve();
        });
      }
      const list = readStorage(STORAGE_KEYS.notes, []).filter((n) => n.id !== id);
      writeStorage(STORAGE_KEYS.notes, list);
    }

    async function render() {
      const notes = await getAllNotes();
      if (notes.length === 0) {
        listEl.innerHTML =
          '<p class="study-hint">Chưa có ghi chú nào. Ghi lại mẹo bấm máy đầu tiên của bạn nhé!</p>';
        return;
      }
      listEl.innerHTML = notes
        .map(
          (n) => `
          <article class="note-item">
            <div class="note-item-top">
              <span class="note-subject">${escapeHtml(n.subject)}</span>
              <button type="button" class="icon-delete-btn" data-note-del="${n.id}">Xóa</button>
            </div>
            <h4>${escapeHtml(n.title)}</h4>
            <p>${escapeHtml(n.content)}</p>
          </article>
        `
        )
        .join('');
    }

    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const title = titleEl.value.trim();
      const content = contentEl.value.trim();
      if (!title || !content) return;
      await saveNote({
        id: Date.now(),
        subject: subjectEl.value,
        title,
        content
      });
      titleEl.value = '';
      contentEl.value = '';
      await render();
      showToast('Đã lưu ghi chú cục bộ trên thiết bị.');
    });

    listEl.addEventListener('click', async (e) => {
      const btn = e.target.closest('[data-note-del]');
      if (!btn) return;
      await deleteNote(Number(btn.dataset.noteDel));
      await render();
    });

    openDb()
      .then((db) => {
        dbInstance = db;
        if (badgeEl) badgeEl.textContent = 'IndexedDB cục bộ';
        render();
      })
      .catch(() => {
        if (badgeEl) badgeEl.textContent = 'localStorage cục bộ';
        render();
      });
  }

  /* ==========================
     6. TRA CỨU ĐƠN HÀNG
     ========================== */
  function initLookup() {
    const form = document.getElementById('lookup-form');
    const queryInput = document.getElementById('lookup-query');
    const resultsEl = document.getElementById('lookup-results');
    if (!form || !queryInput || !resultsEl) return;

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const raw = queryInput.value.trim();
      if (!raw) return;

      const normalized = normalizePhone(raw).toUpperCase();
      const orders = readStorage(STORAGE_KEYS.orders, []);
      const matches = orders.filter((o) => {
        const codeMatch = String(o.orderCode || '').toUpperCase().includes(normalized);
        const phoneMatch = normalizePhone(o.phone).toUpperCase().includes(normalized);
        return codeMatch || phoneMatch;
      });

      const lookupMessage = `Chào Page Anh Ba Tự Nhiên, mình muốn tra cứu tiến độ đơn hàng / SĐT: ${raw}`;

      if (matches.length > 0) {
        resultsEl.innerHTML = matches
          .slice(0, 5)
          .map(
            (o, idx) => `
            <div class="lookup-hit">
              <div><strong>Mã đơn:</strong> ${escapeHtml(o.orderCode)}</div>
              <div><strong>Máy / Phân loại:</strong> ${escapeHtml(o.machineLabel)} (${escapeHtml(o.category)})</div>
              <div><strong>SĐT:</strong> ${escapeHtml(o.phone)} • <strong>Ngày tạo:</strong> ${escapeHtml(o.createdAt)}</div>
              <div><strong>Trạng thái:</strong> ${escapeHtml(o.status)}</div>
              <div class="order-result-actions" style="margin-top: 10px;">
                <button type="button" class="btn btn-sm btn-primary" data-copy-lookup="${idx}">
                  Sao chép tin nhắn tra cứu
                </button>
                <a href="${MESSENGER_URL}" target="_blank" rel="noopener noreferrer" class="btn btn-sm btn-outline-navy">
                  Mở Messenger
                </a>
              </div>
            </div>
          `
          )
          .join('');

        resultsEl.querySelectorAll('[data-copy-lookup]').forEach((btn) => {
          btn.addEventListener('click', async () => {
            const ord = matches[Number(btn.dataset.copyLookup)];
            const msg = `Chào Page Anh Ba Tự Nhiên, mình muốn kiểm tra đơn ${ord.orderCode} (SĐT: ${ord.phone} - ${ord.machineLabel}).`;
            await copyText(msg);
            btn.textContent = 'Đã sao chép';
            showToast('Đã sao chép tin nhắn tra cứu!');
          });
        });
      } else {
        resultsEl.innerHTML = `
          <div class="lookup-hit">
            <p style="margin:0 0 8px;">Chưa thấy đơn <strong>${escapeHtml(raw)}</strong> trong bộ nhớ trình duyệt này (hoặc bạn đã đặt từ thiết bị khác). Bạn có thể tạo nhanh tin nhắn tra cứu để hỏi trực tiếp Cơ qua Messenger:</p>
            <div class="order-result-actions">
              <button type="button" class="btn btn-sm btn-primary" id="copy-fallback-lookup">
                Sao chép tin nhắn tra cứu
              </button>
              <a href="${MESSENGER_URL}" target="_blank" rel="noopener noreferrer" class="btn btn-sm btn-outline-navy">
                Mở Messenger
              </a>
            </div>
          </div>
        `;
        const fallbackBtn = document.getElementById('copy-fallback-lookup');
        if (fallbackBtn) {
          fallbackBtn.addEventListener('click', async () => {
            await copyText(lookupMessage);
            fallbackBtn.textContent = 'Đã sao chép';
            showToast('Đã sao chép tin nhắn tra cứu!');
          });
        }
      }
    });
  }

  /* ==========================
     KHỞI TẠO TOÀN BỘ
     ========================== */
  document.addEventListener('DOMContentLoaded', () => {
    initMobileNav();
    initInventoryEvents();
    loadProducts();
    initTestSimulator();
    initOrderForm();
    initStudyTabs();
    initBooksTab();
    initDrillsTab();
    initReminderTab();
    initCountdownTab();
    initNotesTab();
    initLookup();
  });
})();