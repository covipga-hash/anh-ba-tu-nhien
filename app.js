(() => {
  "use strict";

  const MESSENGER_URL = "https://m.me/anh3tunhien";

  // Dữ liệu dự phòng khớp 100% data/products.json (giúp chạy được ngay cả khi mở file:// trực tiếp)
  const FALLBACK_MACHINES = [
    {
      id: 1,
      serial: "000A0090AFCC",
      model: "Casio fx-580VN X",
      modelConfirmed: true,
      color: "Xanh nhạt",
      temBitex: "2 tem",
      napStatus: "Không nắp",
      napDetail: "Không nắp",
      category: "2 tem, Không nắp",
      photoDate: "24/11/2026",
      images: {
        front: "assets/images/machines/sn-000A0090AFCC-truoc.jpg",
        back: "assets/images/machines/sn-000A0090AFCC-sau.jpg"
      },
      price: null,
      priceLabel: "Chờ Cơ báo giá",
      condition: "Chờ Cơ xác nhận",
      warranty: "Chờ Cơ xác nhận",
      quantity: 1,
      note: ""
    },
    {
      id: 2,
      serial: "000A00626026",
      model: "Casio fx-580VN X",
      modelConfirmed: true,
      color: "Xanh nhạt",
      temBitex: "2 tem",
      napStatus: "Xấu",
      napDetail: "Nắp xanh Xấu",
      category: "2 tem, Có nắp Xấu",
      photoDate: "24/11/2026",
      images: {
        front: "assets/images/machines/sn-000A00626026-truoc.jpg",
        back: "assets/images/machines/sn-000A00626026-sau.jpg"
      },
      price: null,
      priceLabel: "Chờ Cơ báo giá",
      condition: "Chờ Cơ xác nhận",
      warranty: "Chờ Cơ xác nhận",
      quantity: 1,
      note: ""
    },
    {
      id: 3,
      serial: "000C007CE5B1",
      model: "Casio fx-580VN X",
      modelConfirmed: true,
      color: "Đen",
      temBitex: "2 tem",
      napStatus: "Trung Bình",
      napDetail: "Nắp trắng Trung Bình",
      category: "2 tem, Có nắp Trung Bình",
      photoDate: "07/11/2026",
      images: {
        front: "assets/images/machines/sn-000C007CE5B1-truoc.jpg",
        back: "assets/images/machines/sn-000C007CE5B1-sau.jpg"
      },
      price: null,
      priceLabel: "Chờ Cơ báo giá",
      condition: "Chờ Cơ xác nhận",
      warranty: "Chờ Cơ xác nhận",
      quantity: 1,
      note: ""
    },
    {
      id: 4,
      serial: "000A00657A7D",
      model: "Casio fx-580VN X",
      modelConfirmed: true,
      color: "Đen",
      temBitex: "2 tem",
      napStatus: "Trung Bình",
      napDetail: "Nắp trắng Trung Bình",
      category: "2 tem, Có nắp Trung Bình",
      photoDate: "30/10/2026",
      images: {
        front: "assets/images/machines/sn-000A00657A7D-truoc.jpg",
        back: null
      },
      price: null,
      priceLabel: "Chờ Cơ báo giá",
      condition: "Chờ Cơ xác nhận",
      warranty: "Chờ Cơ xác nhận",
      quantity: 1,
      note: "Chỉ có ảnh mặt trước"
    },
    {
      id: 5,
      serial: "000C0082A50E",
      model: "Casio fx-580VN X",
      modelConfirmed: true,
      color: "Xanh nhạt",
      temBitex: "2 tem",
      napStatus: "Trung Bình",
      napDetail: "Nắp xanh Trung Bình",
      category: "2 tem, Có nắp Trung Bình",
      photoDate: "20/11/2026",
      images: {
        front: "assets/images/machines/sn-000C0082A50E-truoc.jpg",
        back: "assets/images/machines/sn-000C0082A50E-sau.jpg"
      },
      price: null,
      priceLabel: "Chờ Cơ báo giá",
      condition: "Chờ Cơ xác nhận",
      warranty: "Chờ Cơ xác nhận",
      quantity: 1,
      note: ""
    },
    {
      id: 6,
      serial: "000C00785E67",
      model: "Casio fx-580VN X",
      modelConfirmed: true,
      color: "Xanh nhạt",
      temBitex: "2 tem",
      napStatus: "Trung Bình",
      napDetail: "Nắp xanh Trung Bình",
      category: "2 tem, Có nắp Trung Bình",
      photoDate: "24/11/2026",
      images: {
        front: "assets/images/machines/sn-000C00785E67-truoc.jpg",
        back: "assets/images/machines/sn-000C00785E67-sau.jpg"
      },
      price: null,
      priceLabel: "Chờ Cơ báo giá",
      condition: "Chờ Cơ xác nhận",
      warranty: "Chờ Cơ xác nhận",
      quantity: 1,
      note: ""
    },
    {
      id: 7,
      serial: "000A008ECCB5",
      model: "Casio fx-580VN X",
      modelConfirmed: true,
      color: "Hồng",
      temBitex: "2 tem",
      napStatus: "Trung Bình",
      napDetail: "Nắp hồng Trung Bình",
      category: "2 tem, Có nắp Trung Bình",
      photoDate: "24/11/2026",
      images: {
        front: "assets/images/machines/sn-000A008ECCB5-truoc.jpg",
        back: "assets/images/machines/sn-000A008ECCB5-sau.jpg"
      },
      price: null,
      priceLabel: "Chờ Cơ báo giá",
      condition: "Chờ Cơ xác nhận",
      warranty: "Chờ Cơ xác nhận",
      quantity: 1,
      note: ""
    },
    {
      id: 8,
      serial: "000C008A8DFC",
      model: "Casio fx-580VN X",
      modelConfirmed: true,
      color: "Đen",
      temBitex: "2 tem",
      napStatus: "Đẹp",
      napDetail: "Nắp trắng Đẹp",
      category: "2 tem, Có nắp Đẹp",
      photoDate: "30/10/2026",
      images: {
        front: "assets/images/machines/sn-000C008A8DFC-truoc.jpg",
        back: "assets/images/machines/sn-000C008A8DFC-sau.jpg"
      },
      price: null,
      priceLabel: "Chờ Cơ báo giá",
      condition: "Chờ Cơ xác nhận",
      warranty: "Chờ Cơ xác nhận",
      quantity: 1,
      note: ""
    },
    {
      id: 9,
      serial: "000C00859A5C",
      model: "Casio fx-580VN X",
      modelConfirmed: true,
      color: "Đen",
      temBitex: "2 tem",
      napStatus: "Đẹp",
      napDetail: "Nắp trắng Đẹp",
      category: "2 tem, Có nắp Đẹp",
      photoDate: "30/10/2026",
      images: {
        front: "assets/images/machines/sn-000C00859A5C-truoc.jpg",
        back: "assets/images/machines/sn-000C00859A5C-sau.jpg"
      },
      price: null,
      priceLabel: "Chờ Cơ báo giá",
      condition: "Chờ Cơ xác nhận",
      warranty: "Chờ Cơ xác nhận",
      quantity: 1,
      note: ""
    },
    {
      id: 10,
      serial: "000C00BFDD05",
      model: "Casio fx-580VN X",
      modelConfirmed: true,
      color: "Đen",
      temBitex: "2 tem",
      napStatus: "Đẹp",
      napDetail: "Nắp trắng Đẹp",
      category: "2 tem, Có nắp Đẹp",
      photoDate: "30/10/2026",
      images: {
        front: "assets/images/machines/sn-000C00BFDD05-truoc.jpg",
        back: "assets/images/machines/sn-000C00BFDD05-sau.jpg"
      },
      price: null,
      priceLabel: "Chờ Cơ báo giá",
      condition: "Chờ Cơ xác nhận",
      warranty: "Chờ Cơ xác nhận",
      quantity: 1,
      note: ""
    },
    {
      id: 11,
      serial: "000A009D5BFC",
      model: "Casio fx-580VN X",
      modelConfirmed: true,
      color: "Đen",
      temBitex: "2 tem",
      napStatus: "Đẹp",
      napDetail: "Nắp trắng Đẹp",
      category: "2 tem, Có nắp Đẹp",
      photoDate: "18/11/2026",
      images: {
        front: "assets/images/machines/sn-000A009D5BFC-truoc.jpg",
        back: "assets/images/machines/sn-000A009D5BFC-sau.jpg"
      },
      price: null,
      priceLabel: "Chờ Cơ báo giá",
      condition: "Chờ Cơ xác nhận",
      warranty: "Chờ Cơ xác nhận",
      quantity: 1,
      note: ""
    },
    {
      id: 12,
      serial: "000C0084703C",
      model: "Casio fx-580VN X",
      modelConfirmed: true,
      color: "Đen",
      temBitex: "2 tem",
      napStatus: "Đẹp",
      napDetail: "Nắp trắng Đẹp",
      category: "2 tem, Có nắp Đẹp",
      photoDate: "24/11/2026",
      images: {
        front: "assets/images/machines/sn-000C0084703C-truoc.jpg",
        back: "assets/images/machines/sn-000C0084703C-sau.jpg"
      },
      price: null,
      priceLabel: "Chờ Cơ báo giá",
      condition: "Chờ Cơ xác nhận",
      warranty: "Chờ Cơ xác nhận",
      quantity: 1,
      note: ""
    },
    {
      id: 13,
      serial: "000C00888323",
      model: "Casio fx-580VN X",
      modelConfirmed: true,
      color: "Đen",
      temBitex: "2 tem",
      napStatus: "Đẹp",
      napDetail: "Nắp trắng Đẹp",
      category: "2 tem, Có nắp Đẹp",
      photoDate: "24/11/2026",
      images: {
        front: "assets/images/machines/sn-000C00888323-truoc.jpg",
        back: "assets/images/machines/sn-000C00888323-sau.jpg"
      },
      price: null,
      priceLabel: "Chờ Cơ báo giá",
      condition: "Chờ Cơ xác nhận",
      warranty: "Chờ Cơ xác nhận",
      quantity: 1,
      note: ""
    },
    {
      id: 14,
      serial: "000C00917545",
      model: "Casio fx-580VN X",
      modelConfirmed: true,
      color: "Xanh nhạt",
      temBitex: "2 tem",
      napStatus: "Đẹp",
      napDetail: "Nắp xanh Đẹp",
      category: "2 tem, Có nắp Đẹp",
      photoDate: "24/11/2026",
      images: {
        front: "assets/images/machines/sn-000C00917545-truoc.jpg",
        back: "assets/images/machines/sn-000C00917545-sau.jpg"
      },
      price: null,
      priceLabel: "Chờ Cơ báo giá",
      condition: "Chờ Cơ xác nhận",
      warranty: "Chờ Cơ xác nhận",
      quantity: 1,
      note: ""
    },
    {
      id: 15,
      serial: "000A008E2531",
      model: "Casio fx-580VN X",
      modelConfirmed: true,
      color: "Xanh nhạt",
      temBitex: "1 tem",
      napStatus: "Trung Bình",
      napDetail: "Nắp xanh Trung Bình",
      category: "1 tem, Có nắp Trung Bình",
      photoDate: "24/11/2026",
      images: {
        front: "assets/images/machines/sn-000A008E2531-truoc.jpg",
        back: "assets/images/machines/sn-000A008E2531-sau.jpg"
      },
      price: null,
      priceLabel: "Chờ Cơ báo giá",
      condition: "Chờ Cơ xác nhận",
      warranty: "Chờ Cơ xác nhận",
      quantity: 1,
      note: ""
    },
    {
      id: 16,
      serial: "000C0034AEFA",
      model: "Casio fx-580VN X",
      modelConfirmed: true,
      color: "Đen",
      temBitex: "0 tem",
      napStatus: "Xấu",
      napDetail: "Nắp trắng (viết tay nhiều chữ) Xấu",
      category: "0 tem, Có nắp Xấu",
      photoDate: "20/11/2026",
      images: {
        front: "assets/images/machines/sn-000C0034AEFA-truoc.jpg",
        back: "assets/images/machines/sn-000C0034AEFA-sau.jpg"
      },
      price: null,
      priceLabel: "Chờ Cơ báo giá",
      condition: "Chờ Cơ xác nhận",
      warranty: "Chờ Cơ xác nhận",
      quantity: 1,
      note: "Nắp trắng viết tay nhiều chữ"
    },
    {
      id: 17,
      serial: "000A0065DDE5",
      model: "Máy chờ xác nhận model",
      modelConfirmed: false,
      color: "Hồng/trắng skin Hello Kitty",
      temBitex: "0 tem",
      napStatus: "Trung Bình",
      napDetail: "Nắp Hello Kitty Trung Bình",
      category: "Máy chờ xác nhận model",
      photoDate: "06/11/2026",
      images: {
        front: "assets/images/machines/sn-000A0065DDE5-truoc.jpg",
        back: "assets/images/machines/sn-000A0065DDE5-sau.jpg"
      },
      price: null,
      priceLabel: "Chờ Cơ báo giá",
      condition: "Chờ Cơ xác nhận",
      warranty: "Chờ Cơ xác nhận",
      quantity: 1,
      note: "Máy chờ xác nhận model (skin Hello Kitty che tên model, CHƯA xác nhận model)"
    },
    {
      id: 18,
      serial: "000A00D88F7",
      model: "Casio fx-580VN X",
      modelConfirmed: true,
      color: "Đen",
      temBitex: "0 tem",
      napStatus: "Trung Bình",
      napDetail: "Nắp trắng Trung Bình",
      category: "0 tem, Có nắp Trung Bình",
      photoDate: "20/11/2026",
      images: {
        front: "assets/images/machines/sn-000A00D88F7-truoc.jpg",
        back: "assets/images/machines/sn-000A00D88F7-sau.jpg"
      },
      price: null,
      priceLabel: "Chờ Cơ báo giá",
      condition: "Chờ Cơ xác nhận",
      warranty: "Chờ Cơ xác nhận",
      quantity: 1,
      note: ""
    }
  ];

  let machines = [];

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  /* 1. Mobile Navigation */
  function initMobileNav() {
    const toggle = document.getElementById("nav-toggle");
    const nav = document.getElementById("main-nav");
    if (!toggle || !nav) return;

    toggle.addEventListener("click", () => {
      const open = nav.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", String(open));
    });

    nav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        nav.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  /* 2. Kho máy (18 máy thật) */
  async function loadMachines() {
    try {
      const response = await fetch("data/products.json");
      if (!response.ok) throw new Error("HTTP " + response.status);
      const data = await response.json();
      machines = Array.isArray(data.machines) ? data.machines : FALLBACK_MACHINES;
    } catch {
      machines = FALLBACK_MACHINES;
    }
    renderMachines();
  }

  function renderMachines() {
    const grid = document.getElementById("machine-grid");
    const countEl = document.getElementById("machine-count");
    const temFilter = document.getElementById("filter-tem").value;
    const napFilter = document.getElementById("filter-nap").value;

    const filtered = machines.filter((m) => {
      const matchTem = temFilter === "all" || m.temBitex === temFilter;
      const matchNap = napFilter === "all" || m.napStatus === napFilter;
      return matchTem && matchNap;
    });

    countEl.textContent = `Đang hiển thị ${filtered.length} / ${machines.length} máy thật`;

    if (filtered.length === 0) {
      grid.innerHTML = `<p class="empty-state">Không có máy nào khớp bộ lọc hiện tại. Hãy chọn "Tất cả" để xem đủ 18 máy.</p>`;
      return;
    }

    grid.innerHTML = filtered
      .map((m) => {
        const title = m.modelConfirmed
          ? `${m.model} • ${m.color}`
          : `Máy chờ xác nhận model • ${m.color}`;
        const hasBack = Boolean(m.images && m.images.back);
        const hintText = hasBack ? "Chạm ảnh: Mặt trước (xem sau)" : "Chỉ có ảnh mặt trước";
        const napTag = m.napDetail || m.napStatus;
        const modelWarning = !m.modelConfirmed
          ? " • Skin Hello Kitty che tên model, CHƯA xác nhận model"
          : "";

        return `
          <article class="machine-card" data-id="${m.id}">
            <div class="card-media" data-side="front" data-front="${escapeHtml(m.images.front)}" data-back="${escapeHtml(m.images.back || "")}" title="${escapeHtml(hintText)}">
              <img src="${escapeHtml(m.images.front)}" alt="Máy thật #${m.id} - SN ${escapeHtml(m.serial)}" loading="lazy">
              <span class="photo-hint">${escapeHtml(hintText)}</span>
            </div>
            <div>
              <h3 class="card-title">${escapeHtml(title)}</h3>
              <p class="card-meta">#${m.id} • SN ${escapeHtml(m.serial)} • Ảnh ${escapeHtml(m.photoDate)}${escapeHtml(modelWarning)}</p>
            </div>
            <div class="card-tags">
              <span class="tag">${escapeHtml(m.temBitex)}</span>
              <span class="tag">${escapeHtml(napTag)}</span>
            </div>
            <p class="card-price">~ • ${escapeHtml(m.priceLabel)}</p>
            <button type="button" class="btn-primary card-btn" data-select-id="${m.id}">Đặt máy</button>
          </article>
        `;
      })
      .join("");

    // Chuyển ảnh trước / sau khi chạm vào ảnh (giữ card chỉ có đúng 1 nút Đặt máy)
    grid.querySelectorAll(".card-media").forEach((media) => {
      const img = media.querySelector("img");
      const hint = media.querySelector(".photo-hint");
      const frontSrc = media.dataset.front;
      const backSrc = media.dataset.back;

      img.addEventListener("error", () => {
        if (media.dataset.side === "back" && frontSrc) {
          media.dataset.side = "front";
          img.src = frontSrc;
          hint.textContent = "Chỉ có ảnh mặt trước";
        }
      });

      if (!backSrc) return;

      media.addEventListener("click", () => {
        const isFront = media.dataset.side === "front";
        media.dataset.side = isFront ? "back" : "front";
        img.src = isFront ? backSrc : frontSrc;
        hint.textContent = isFront
          ? "Đang xem: Mặt sau (chạm về trước)"
          : "Chạm ảnh: Mặt trước (xem sau)";
      });
    });

    // Bấm Đặt máy -> điền sẵn máy và phân loại rồi cuộn xuống form
    grid.querySelectorAll("[data-select-id]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = Number(btn.dataset.selectId);
        const machine = machines.find((item) => item.id === id);
        if (!machine) return;

        const machineInput = document.getElementById("order-machine");
        const categorySelect = document.getElementById("order-category");

        machineInput.value = `Máy thật #${machine.id} - ${machine.model} (SN ${machine.serial})`;
        if ([...categorySelect.options].some((o) => o.value === machine.category)) {
          categorySelect.value = machine.category;
        }

        document.getElementById("dat-may").scrollIntoView({ behavior: "smooth" });
        document.getElementById("order-phone").focus();
      });
    });
  }

  function initCatalogFilters() {
    document.getElementById("filter-tem").addEventListener("change", renderMachines);
    document.getElementById("filter-nap").addEventListener("change", renderMachines);
  }

  /* 3. Phòng test máy (SHIFT + 7 + ON) */
  function initSimulator() {
    const displayEl = document.getElementById("sim-display");
    const subEl = document.getElementById("sim-sub-display");
    const stepEl = document.getElementById("sim-step-label");
    let step = 0;

    document.querySelectorAll(".sim-key").forEach((btn) => {
      btn.addEventListener("click", () => {
        const key = btn.dataset.key;
        subEl.textContent = `Phím vừa bấm: ${key}`;

        if (key === "AC") {
          step = 0;
          stepEl.textContent = "Bước 0/3";
          displayEl.textContent = "Nhấn lần lượt: SHIFT → 7 → ON";
          return;
        }

        if (step === 0 && key === "SHIFT") {
          step = 1;
          stepEl.textContent = "Bước 1/3";
          displayEl.textContent = "[SHIFT] Đã nhận — tiếp theo bấm phím 7";
          return;
        }

        if (step === 1 && key === "7") {
          step = 2;
          stepEl.textContent = "Bước 2/3";
          displayEl.textContent = "[SHIFT + 7] Đã nhận — tiếp theo bấm ON";
          return;
        }

        if (step === 2 && key === "ON") {
          step = 3;
          stepEl.textContent = "Hoàn tất 3/3";
          displayEl.textContent = "DIAGNOSTIC MODE: LCD OK • ROM CHECKSUM OK • Bấm 9 để tiếp tục check serial";
          return;
        }

        if (step === 3 && key === "9") {
          displayEl.textContent = "Đang vào chế độ phím: bấm Shift 5 lần → Menu → AC để đọc serial trên máy thật";
          return;
        }

        if (step === 3 && key === "MENU") {
          displayEl.textContent = "Màn hình serial: đối chiếu đúng mã SN trên ảnh thật trước khi trả tiền COD";
          return;
        }

        step = 0;
        stepEl.textContent = "Bước 0/3";
        displayEl.textContent = "Sai thứ tự. Hãy bấm lại: SHIFT → 7 → ON";
      });
    });
  }

  /* 4. Form Đặt máy (giữ nguyên luồng đã chốt) */
  function initOrderForm() {
    const form = document.getElementById("order-form");
    const errorEl = document.getElementById("order-error");
    const copyPanel = document.getElementById("order-copy-panel");
    const copyTextarea = document.getElementById("order-copy-text");
    const copyBtn = document.getElementById("btn-copy-order");

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      errorEl.hidden = true;

      const machineVal = document.getElementById("order-machine").value.trim() || "Chưa chọn máy cụ thể (nhờ shop tư vấn)";
      const categoryVal = document.getElementById("order-category").value.trim();
      const rawPrice = document.getElementById("order-price").value.trim().replace(/^~+/, "");
      const phoneVal = document.getElementById("order-phone").value.trim();

      if (!categoryVal) {
        errorEl.textContent = "Vui lòng chọn phân loại quan tâm.";
        errorEl.hidden = false;
        return;
      }

      if (!/^[0-9+\s.-]{9,13}$/.test(phoneVal)) {
        errorEl.textContent = "Vui lòng nhập số điện thoại hợp lệ (9–13 ký tự số).";
        errorEl.hidden = false;
        return;
      }

      const priceDisplay = rawPrice ? `~${rawPrice}` : "~Chờ Cơ báo giá";
      const message = [
        "[Đặt máy - Anh Ba Tự Nhiên]",
        `Máy: ${machineVal}`,
        `Phân loại quan tâm: ${categoryVal}`,
        `Mức giá quan tâm: ${priceDisplay}`,
        `SĐT: ${phoneVal}`,
        "Nhờ shop liên hệ lại giúp mình."
      ].join("\n");

      // Lưu lịch sử trên máy để tra cứu (không gửi về server)
      saveLocalOrder({
        code: "ABTN-" + phoneVal.replace(/\D/g, "").slice(-4) + "-" + String(Date.now()).slice(-4),
        phone: phoneVal,
        machine: machineVal,
        category: categoryVal,
        createdAt: new Date().toLocaleString("vi-VN")
      });

      // Hiện phần sao chép NGAY trên form, KHÔNG tự mở Messenger, KHÔNG tự sao chép
      copyTextarea.value = message;
      copyBtn.textContent = "Sao chép nội dung (1 chạm)";
      copyPanel.hidden = false;
      copyPanel.scrollIntoView({ behavior: "smooth", block: "nearest" });
    });

    copyBtn.addEventListener("click", async () => {
      const text = copyTextarea.value;
      if (!text) return;

      try {
        await navigator.clipboard.writeText(text);
      } catch {
        copyTextarea.select();
        document.execCommand("copy");
      }
      copyBtn.textContent = "Đã sao chép";
    });
  }

  function saveLocalOrder(order) {
    try {
      const list = JSON.parse(localStorage.getItem("abtn_orders") || "[]");
      list.unshift(order);
      localStorage.setItem("abtn_orders", JSON.stringify(list.slice(0, 20)));
    } catch {
      // Bỏ qua nếu trình duyệt chặn storage
    }
  }

  /* 5. Khu tự học (localStorage + IndexedDB) */
  function initStudyHub() {
    const tabBtns = document.querySelectorAll(".tab-btn");
    const panels = document.querySelectorAll(".study-panel");

    tabBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        const target = btn.dataset.tab;
        tabBtns.forEach((b) => {
          const active = b === btn;
          b.classList.toggle("is-active", active);
          b.setAttribute("aria-selected", String(active));
        });
        panels.forEach((p) => {
          p.hidden = p.id !== `tab-${target}`;
        });
      });
    });

    initIndexedDbDocs();
    initQuiz();
    initReminders();
    initCountdown();
    initNotes();
  }

  function initIndexedDbDocs() {
    const form = document.getElementById("doc-upload-form");
    const listEl = document.getElementById("doc-list");
    const statusEl = document.getElementById("doc-status");
    const DB_NAME = "abtn_study_docs";
    const STORE = "docs";

    if (!window.indexedDB) {
      statusEl.textContent = "Trình duyệt không hỗ trợ IndexedDB.";
      return;
    }

    function openDb() {
      return new Promise((resolve, reject) => {
        const req = indexedDB.open(DB_NAME, 1);
        req.onupgradeneeded = () => {
          const db = req.result;
          if (!db.objectStoreNames.contains(STORE)) {
            db.createObjectStore(STORE, { keyPath: "id", autoIncrement: true });
          }
        };
        req.onsuccess = () => resolve(req.result);
        req.onerror = () => reject(req.error);
      });
    }

    async function renderDocs() {
      const db = await openDb();
      const tx = db.transaction(STORE, "readonly");
      const req = tx.objectStore(STORE).getAll();
      req.onsuccess = () => {
        const items = req.result || [];
        if (items.length === 0) {
          listEl.innerHTML = `<li class="muted-note">Chưa có tài liệu nào được lưu trên máy này.</li>`;
          return;
        }
        listEl.innerHTML = items
          .map(
            (doc) => `
              <li>
                <div class="saved-item-head">
                  <strong>${escapeHtml(doc.title)}</strong>
                  <span class="muted-note">${escapeHtml(doc.fileName)}</span>
                </div>
                <div class="mini-actions">
                  <button type="button" class="btn-link" data-dl-doc="${doc.id}">Tải về</button>
                  <button type="button" class="btn-link" data-del-doc="${doc.id}">Xóa</button>
                </div>
              </li>
            `
          )
          .join("");

        listEl.querySelectorAll("[data-dl-doc]").forEach((btn) => {
          btn.addEventListener("click", () => {
            const doc = items.find((d) => d.id === Number(btn.dataset.dlDoc));
            if (!doc || !doc.blob) return;
            const url = URL.createObjectURL(doc.blob);
            const a = document.createElement("a");
            a.href = url;
            a.download = doc.fileName;
            a.click();
            URL.revokeObjectURL(url);
          });
        });

        listEl.querySelectorAll("[data-del-doc]").forEach((btn) => {
          btn.addEventListener("click", async () => {
            const delDb = await openDb();
            const delTx = delDb.transaction(STORE, "readwrite");
            delTx.objectStore(STORE).delete(Number(btn.dataset.delDoc));
            delTx.oncomplete = renderDocs;
          });
        });
      };
    }

    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      const title = document.getElementById("doc-title").value.trim();
      const fileInput = document.getElementById("doc-file");
      const file = fileInput.files[0];
      if (!title || !file) return;
      if (file.size > 15 * 1024 * 1024) {
        statusEl.textContent = "File vượt quá 15 MB. Vui lòng chọn file nhỏ hơn.";
        return;
      }

      const db = await openDb();
      const tx = db.transaction(STORE, "readwrite");
      tx.objectStore(STORE).add({
        title,
        fileName: file.name,
        blob: file,
        savedAt: new Date().toLocaleDateString("vi-VN")
      });
      tx.oncomplete = () => {
        form.reset();
        statusEl.textContent = "Đã lưu tài liệu an toàn vào IndexedDB trên máy của bạn.";
        renderDocs();
      };
    });

    renderDocs().catch(() => {
      statusEl.textContent = "Không thể mở IndexedDB trên trình duyệt này.";
    });
  }

  function initQuiz() {
    const questions = [
      {
        q: "Câu 1: Để vào chế độ kiểm tra màn hình và phím trên Casio fx-580VN X, bấm tổ hợp nào?",
        options: ["SHIFT + 7 + ON", "SHIFT + 9 + ON", "MENU + 7 + AC"],
        answer: 0
      },
      {
        q: "Câu 2: Trên Casio fx-580VN X, phím nào dùng để nhập chế độ Bảng giá trị (Table) khảo sát hàm số?",
        options: ["MENU → 8", "MENU → 4", "MENU → 2"],
        answer: 0
      },
      {
        q: "Câu 3: Sau khi bấm SHIFT + 7 + ON để kiểm tra máy, chuỗi phím tiếp theo để xem số serial là gì?",
        options: [
          "9 → Shift 5 lần → Menu → AC",
          "7 → Shift 3 lần → On → Del",
          "5 → Menu → Shift → AC"
        ],
        answer: 0
      }
    ];

    const container = document.getElementById("quiz-container");
    const resultEl = document.getElementById("quiz-result");
    const historyEl = document.getElementById("quiz-history");

    function renderQuiz() {
      container.innerHTML = questions
        .map(
          (item, idx) => `
            <div class="quiz-question">
              <p>${escapeHtml(item.q)}</p>
              <div class="quiz-options">
                ${item.options
                  .map(
                    (opt, oIdx) => `
                      <label>
                        <input type="radio" name="q_${idx}" value="${oIdx}">
                        <span>${escapeHtml(opt)}</span>
                      </label>
                    `
                  )
                  .join("")}
              </div>
            </div>
          `
        )
        .join("");

      const saved = JSON.parse(localStorage.getItem("abtn_quiz_history") || "[]");
      historyEl.textContent = saved.length
        ? `Lần làm gần nhất: ${saved[0].score}/${questions.length} câu (${saved[0].time})`
        : "Chưa có lịch sử làm bài trên máy này.";
    }

    document.getElementById("btn-submit-quiz").addEventListener("click", () => {
      let score = 0;
      questions.forEach((item, idx) => {
        const checked = container.querySelector(`input[name="q_${idx}"]:checked`);
        if (checked && Number(checked.value) === item.answer) score += 1;
      });
      resultEl.textContent = `Kết quả: ${score}/${questions.length} câu đúng`;

      const history = JSON.parse(localStorage.getItem("abtn_quiz_history") || "[]");
      history.unshift({ score, time: new Date().toLocaleString("vi-VN") });
      localStorage.setItem("abtn_quiz_history", JSON.stringify(history.slice(0, 10)));
      historyEl.textContent = `Lần làm gần nhất: ${score}/${questions.length} câu (${history[0].time})`;
    });

    document.getElementById("btn-reset-quiz").addEventListener("click", () => {
      resultEl.textContent = "";
      renderQuiz();
    });

    renderQuiz();
  }

  function initReminders() {
    const form = document.getElementById("reminder-form");
    const listEl = document.getElementById("reminder-list");
    const KEY = "abtn_reminders";

    function getList() {
      return JSON.parse(localStorage.getItem(KEY) || "[]");
    }

    function render() {
      const items = getList();
      if (!items.length) {
        listEl.innerHTML = `<li class="muted-note">Chưa có lời nhắc nào.</li>`;
        return;
      }
      listEl.innerHTML = items
        .map(
          (item, i) => `
            <li>
              <div class="saved-item-head">
                <strong>${escapeHtml(item.text)}</strong>
                <span>${escapeHtml(item.time)}</span>
              </div>
              <div class="mini-actions">
                <button type="button" class="btn-link" data-del-rem="${i}">Xóa</button>
              </div>
            </li>
          `
        )
        .join("");

      listEl.querySelectorAll("[data-del-rem]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const updated = getList();
          updated.splice(Number(btn.dataset.delRem), 1);
          localStorage.setItem(KEY, JSON.stringify(updated));
          render();
        });
      });
    }

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const text = document.getElementById("reminder-text").value.trim();
      const time = document.getElementById("reminder-time").value;
      if (!text || !time) return;
      const updated = getList();
      updated.unshift({ text, time });
      localStorage.setItem(KEY, JSON.stringify(updated));
      form.reset();
      render();
    });

    render();
  }

  function initCountdown() {
    const form = document.getElementById("exam-form");
    const listEl = document.getElementById("exam-list");
    const KEY = "abtn_exams";

    function getList() {
      return JSON.parse(localStorage.getItem(KEY) || "[]");
    }

    function calcDaysLeft(dateStr) {
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      const target = new Date(dateStr + "T00:00:00");
      return Math.ceil((target - today) / (1000 * 60 * 60 * 24));
    }

    function render() {
      const items = getList();
      if (!items.length) {
        listEl.innerHTML = `<li class="muted-note">Chưa có mốc ngày thi nào. Hãy thêm mốc thi của bạn.</li>`;
        return;
      }
      listEl.innerHTML = items
        .map((item, i) => {
          const days = calcDaysLeft(item.date);
          const status = days > 0 ? `Còn ${days} ngày` : days === 0 ? "Hôm nay thi!" : `Đã qua ${Math.abs(days)} ngày`;
          return `
            <li>
              <div class="saved-item-head">
                <strong>${escapeHtml(item.name)} (${escapeHtml(item.date)})</strong>
                <span>${escapeHtml(status)}</span>
              </div>
              <div class="mini-actions">
                <button type="button" class="btn-link" data-del-exam="${i}">Xóa</button>
              </div>
            </li>
          `;
        })
        .join("");

      listEl.querySelectorAll("[data-del-exam]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const updated = getList();
          updated.splice(Number(btn.dataset.delExam), 1);
          localStorage.setItem(KEY, JSON.stringify(updated));
          render();
        });
      });
    }

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("exam-name").value.trim();
      const date = document.getElementById("exam-date").value;
      if (!name || !date) return;
      const updated = getList();
      updated.unshift({ name, date });
      localStorage.setItem(KEY, JSON.stringify(updated));
      form.reset();
      render();
    });

    render();
  }

  function initNotes() {
    const form = document.getElementById("note-form");
    const listEl = document.getElementById("note-list");
    const dateInput = document.getElementById("note-date");
    const KEY = "abtn_notes";
    dateInput.value = new Date().toISOString().slice(0, 10);

    function getList() {
      return JSON.parse(localStorage.getItem(KEY) || "[]");
    }

    function render() {
      const items = getList();
      if (!items.length) {
        listEl.innerHTML = `<li class="muted-note">Chưa có ghi chú ôn thi nào.</li>`;
        return;
      }
      listEl.innerHTML = items
        .map(
          (item, i) => `
            <li>
              <div class="saved-item-head">
                <strong>${escapeHtml(item.title)}</strong>
                <span class="muted-note">${escapeHtml(item.date)}</span>
              </div>
              <p>${escapeHtml(item.body)}</p>
              <div class="mini-actions">
                <button type="button" class="btn-link" data-del-note="${i}">Xóa</button>
              </div>
            </li>
          `
        )
        .join("");

      listEl.querySelectorAll("[data-del-note]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const updated = getList();
          updated.splice(Number(btn.dataset.delNote), 1);
          localStorage.setItem(KEY, JSON.stringify(updated));
          render();
        });
      });
    }

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const date = dateInput.value;
      const title = document.getElementById("note-title").value.trim();
      const body = document.getElementById("note-body").value.trim();
      if (!date || !title || !body) return;
      const updated = getList();
      updated.unshift({ date, title, body });
      localStorage.setItem(KEY, JSON.stringify(updated));
      form.reset();
      dateInput.value = new Date().toISOString().slice(0, 10);
      render();
    });

    render();
  }

  /* 6. Tra cứu đơn & bảo hành */
  function initLookup() {
    const form = document.getElementById("lookup-form");
    const resultEl = document.getElementById("lookup-result");

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const query = document.getElementById("lookup-query").value.trim();
      if (!query) return;

      const normalized = query.toLowerCase();
      let savedOrders = [];
      try {
        savedOrders = JSON.parse(localStorage.getItem("abtn_orders") || "[]");
      } catch {
        savedOrders = [];
      }

      const matched = savedOrders.filter(
        (o) =>
          o.code.toLowerCase().includes(normalized) ||
          o.phone.replace(/\s+/g, "").toLowerCase().includes(normalized.replace(/\s+/g, ""))
      );

      resultEl.hidden = false;
      if (matched.length > 0) {
        resultEl.innerHTML = matched
          .map(
            (o) =>
              `<p><strong>${escapeHtml(o.code)}</strong> • ${escapeHtml(o.machine)} (${escapeHtml(o.category)}) • Tạo trên thiết bị này lúc ${escapeHtml(o.createdAt)}. Để kiểm tra trạng thái vận đơn / bảo hành 1 đổi 1 từ shop, vui lòng gửi mã này qua <a href="${MESSENGER_URL}" target="_blank" rel="noopener noreferrer">Messenger Page Anh Ba Tự Nhiên</a>.</p>`
          )
          .join("");
      } else {
        resultEl.innerHTML = `<p>Website chạy tĩnh trên GitHub Pages nên không lưu dữ liệu đơn hàng của tất cả khách trên server. Để tra cứu trực tiếp mã <strong>${escapeHtml(query)}</strong> hoặc lịch sử bảo hành 1 đổi 1 (12 tháng), bạn vui lòng nhắn mã đơn / SĐT qua <a href="${MESSENGER_URL}" target="_blank" rel="noopener noreferrer">Messenger Page Anh Ba Tự Nhiên</a>.</p>`;
      }
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    initMobileNav();
    initCatalogFilters();
    loadMachines();
    initSimulator();
    initOrderForm();
    initStudyHub();
    initLookup();
  });
})();