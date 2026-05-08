// Dữ liệu mẫu ban đầu
const INITIAL_PRODUCTS = [
    {
        id: '1',
        name: 'Gấu Bông Quả Bơ',
        price: 150000,
        description: 'Gấu bông hình quả bơ xanh mướt, mềm mịn với khuôn mặt cười đáng yêu.',
        category: 'bear',
        image: 'https://thubonghoangvu.com/watermark/product/540x540x1/upload/product/gau-bong-qua-bo-1224.jpg',
        stock: 25
    },
    {
        id: '2',
        name: 'Gấu Bông Capybara Bánh Hamburger',
        price: 280000,
        description: 'Chú Capybara nhồi bông phiên bản kẹp bánh hamburger độc đáo và hài hước.',
        category: 'bear',
        image: 'https://gomi.vn/uploads/images/san-pham/CAPYBARA/Capybara%20B%C3%A1nh%20Hamburger/capybara-banh-hamburger-1.jpeg',
        stock: 12
    },
    {
        id: '3',
        name: 'Gấu Bông Tình Yêu',
        price: 320000,
        description: 'Món quà hoàn hảo cho các cặp đôi với thiết kế gấu ôm tim lãng mạn.',
        category: 'bear',
        image: 'https://diachishophoa.com/uploads/sanpham/gau-bong-tinh-yeu-1555148495-bflum.jpg',
        stock: 15
    },
    {
        id: '4',
        name: 'Gấu Bông Gián Bông',
        price: 190000,
        description: 'Gấu bông hình chú gián siêu lầy lội, món quà troll bạn bè cực vui.',
        category: 'bear',
        image: 'https://teddy.vn/wp-content/uploads/2017/10/gian-2.jpg',
        stock: 10
    },
    {
        id: '5',
        name: 'Gấu Bông Cá Sấu',
        price: 240000,
        description: 'Cá sấu bông nhe răng tinh nghịch, chất liệu vải nhung co giãn 4 chiều.',
        category: 'bear',
        image: 'https://teddy.vn/wp-content/uploads/2022/04/Gau-bong-ca-sau-nhe-rang-5.jpg',
        stock: 20
    },
    {
        id: '6',
        name: 'Gấu Bông Snack',
        price: 160000,
        description: 'Gối ôm hình túi bánh snack bên trong có nhiều chú thú bông nhỏ xinh.',
        category: 'bear',
        image: 'https://thubonghoangvu.com/watermark/product/540x540x1/upload/product/goi-hinh-banh-snack-cho-be-005-3608.jpg',
        stock: 30
    },
    {
        id: '7',
        name: 'Gấu Bông Chai Nước',
        price: 140000,
        description: 'Sáng tạo với gấu bông hình chai nước suối giải nhiệt mùa hè.',
        category: 'bear',
        image: 'https://thubonghoangvu.com/watermark/product/540x540x1/upload/product/73b7b5486ad5cc8b95c410-4825.jpg',
        stock: 18
    },
    {
        id: '8',
        name: 'Mô hình xe Porsche 911 GT3 RS',
        price: 350000,
        description: 'Mô hình xe Porsche 911 GT3 RS tỷ lệ 1:36, chi tiết sắc nét chất liệu kim loại.',
        category: 'toy',
        image: 'https://product.hstatic.net/200000726533/product/mo-hinh-xe-porsche-911-gt3-rs-1-36-huadawei-silver__1__654d8a57bd6d48709a941b7997631211_1024x1024.jpg',
        stock: 8
    },
    {
        id: '9',
        name: 'Blind Box Gấu Bông Crayon Shin-chan',
        price: 290000,
        description: 'Hộp mù gấu bông Shin cậu bé bút chì phiên bản Fantasy V1 cực hiếm.',
        category: 'toy',
        image: 'https://product.hstatic.net/200000726533/product/hoi-blind-box-gau-bong-crayon-shin-chan-etchan-s-fantasy-v1-52toys__1__f208037150a649ef9ae1f541ce4995d8_1024x1024.jpg',
        stock: 40
    },
    {
        id: '10',
        name: 'Đồ chơi Pop It Thế Hệ Mới',
        price: 120000,
        description: 'Máy chơi Pop it điện tử nhiều cấp độ, giúp bé rèn luyện phản xạ nhanh.',
        category: 'toy',
        image: 'https://product.hstatic.net/200000726533/product/do-choi-pop-it-thr-hr-moi-nhieu-cap-do-tuosiqi__3__cad33de3e8e14a518575043f26018d7a_1024x1024.jpg',
        stock: 55
    },
    {
        id: '11',
        name: 'Rubik Hạt Xoay Nhiều Màu',
        price: 95000,
        description: 'Đồ chơi trí tuệ Rubik hạt xoay, thách thức tư duy logic cho mọi lứa tuổi.',
        category: 'toy',
        image: 'https://product.hstatic.net/200000726533/product/do-choi-tri-tue-rubik-hat-xoay-nhieu-mau__5__d5f19a3bedff42fc9e66eeea4a608770_1024x1024.jpg',
        stock: 45
    },
    {
        id: '12',
        name: 'Xe Điều Khiển Lamborghini Huracan',
        price: 850000,
        description: 'Xe điều khiển từ xa Lamborghini Huracan Sterrato tỷ lệ 1:14 chạy cực bốc.',
        category: 'toy',
        image: 'https://product.hstatic.net/200000726533/product/-hinh-xe-dieu-khien-lamborghini-huracan-sterrato-1-14-maisto-white__1__acd54040dc7d48809e97a35918859cd8_1024x1024.jpg',
        stock: 5
    },
    {
        id: '13',
        name: 'Xe Cẩu Hitachi Loading Shovel',
        price: 210000,
        description: 'Mô hình xe cẩu Hitachi Loading Shovel No.25 của Tomica, nhựa cao cấp bền bỉ.',
        category: 'toy',
        image: 'https://cdn.hstatic.net/products/200000726533/mo-hinh-xe-cau-hitachi-loading-shovel-no-25-tomica-xe-cau-hitachi__3__ac1ec32732f448408899c4451a39b4bb_1024x1024.jpg',
        stock: 12
    },
    {
        id: '14',
        name: 'Mega Space Molly 400% Ted 2',
        price: 4500000,
        description: 'Mô hình Mega Space Molly 400% phiên bản giới hạn Ted 2 của POP MART.',
        category: 'toy',
        image: 'https://product.hstatic.net/200000726533/product/mo-hinh-mega-space-molly-400-ted-2-pop-mart_2_b747a6b7f23f4f1d8f81551095b300da_1024x1024.jpg',
        stock: 3
    }
];

// Quản lý trạng thái
let products = (JSON.parse(localStorage.getItem('teddy_products')) || INITIAL_PRODUCTS).filter(p => p.category !== 'decoration');
const INITIAL_CATEGORIES = [
    { id: 'bear', name: 'Gấu bông 🧸' },
    { id: 'toy', name: 'Đồ chơi 🧩' }
];
let categories = JSON.parse(localStorage.getItem('teddy_categories')) || INITIAL_CATEGORIES;
let orders = JSON.parse(localStorage.getItem('teddy_orders')) || [];
let contacts = JSON.parse(localStorage.getItem('teddy_contacts')) || [];
let cart = JSON.parse(localStorage.getItem('teddy_cart')) || [];
let currentView = 'home';
let adminSubView = 'products';
let isAdminLoggedIn = localStorage.getItem('teddy_isAdminLoggedIn') === 'true';
let isUserLoggedIn = localStorage.getItem('teddy_isUserLoggedIn') === 'true';
let loggedInUser = JSON.parse(localStorage.getItem('teddy_user')) || null;
let editingProductId = null;
let editingCategoryId = null;
let activeCategory = 'all';
let searchKeyword = '';

// Khởi tạo khi trang web load
document.addEventListener('DOMContentLoaded', () => {
    initApp();
});

// Hệ thống Thông báo (Toast)
function showToast(message, type = 'info') {
    const container = document.getElementById('toast-container');
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    
    let icon = '<i class="fas fa-info-circle"></i>';
    if (type === 'success') icon = '<i class="fas fa-check-circle"></i>';
    if (type === 'error') icon = '<i class="fas fa-exclamation-circle"></i>';
    
    toast.innerHTML = `${icon} <span>${message}</span>`;
    container.appendChild(toast);
    
    setTimeout(() => {
        toast.style.opacity = '0';
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}

// Lưu dữ liệu vào LocalStorage
function saveData() {
    localStorage.setItem('teddy_products', JSON.stringify(products));
}

function saveCart() {
    localStorage.setItem('teddy_cart', JSON.stringify(cart));
    updateCartBadge();
    renderCart();
}

// Render dữ liệu trang chủ
function renderHome() {
    const productGrid = document.getElementById('product-grid');
    const newArrivalGrid = document.getElementById('new-arrival-grid');
    const discovery = document.getElementById('home-discovery');
    const title = document.getElementById('all-products-title');
    const catList = document.getElementById('home-category-list');
    
    if (!productGrid) return;
    
    productGrid.innerHTML = '';
    
    // Toggle discovery sections based on search
    if (searchKeyword) {
        if (discovery) discovery.style.display = 'none';
        if (catList) catList.style.display = 'none';
        if (title) title.innerText = `Kết quả tìm kiếm cho: "${searchKeyword}"`;
    } else {
        if (discovery) discovery.style.display = 'block';
        if (catList) catList.style.display = 'flex';
        if (title) title.innerText = 'Tất cả sản phẩm';
        
        // Render New Arrivals only if not searching
        if (newArrivalGrid) {
            newArrivalGrid.innerHTML = '';
            const newest = [...products].reverse().slice(0, 4);
            newest.forEach(p => {
                newArrivalGrid.appendChild(createProductCard(p));
            });
        }
    }
    
    let filtered = activeCategory === 'all' 
        ? products 
        : products.filter(p => p.category === activeCategory);
    
    if (searchKeyword) {
        filtered = filtered.filter(p => p.name.toLowerCase().includes(searchKeyword));
    }
    
    if (filtered.length === 0) {
        productGrid.innerHTML = `
            <div style="grid-column: 1/-1; text-align: center; padding: 50px; color: var(--slate-500);">
                <i class="fas fa-search fa-3x" style="margin-bottom: 20px; opacity: 0.2;"></i>
                <p>Không tìm thấy sản phẩm nào phù hợp.</p>
            </div>
        `;
    } else {
        filtered.forEach(p => {
            productGrid.appendChild(createProductCard(p));
        });
    }
}

function createProductCard(p) {
    const card = document.createElement('div');
    card.className = 'product-card';
    card.innerHTML = `
        <div class="product-image" onclick="openDetail('${p.id}')" style="cursor: pointer;">
            <img src="${p.image}" alt="${p.name}">
            <div class="stock-tag">Còn ${p.stock}</div>
        </div>
        <div class="product-info">
            <div class="product-cat">${p.category}</div>
            <h4 class="product-name" onclick="openDetail('${p.id}')" style="cursor: pointer;">${p.name}</h4>
            <p class="product-desc">${p.description}</p>
            <div class="product-footer">
                <span class="product-price">${p.price.toLocaleString()}đ</span>
                <button class="btn-add" onclick="addToCart('${p.id}')">
                    <i class="fas fa-plus"></i>
                </button>
            </div>
        </div>
    `;
    return card;
}

// Render dữ liệu quản trị
function renderAdmin() {
    const tableBody = document.getElementById('admin-table-body');
    if (!tableBody) return;
    
    tableBody.innerHTML = '';
    products.forEach(p => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td>
                <div style="display: flex; align-items: center; gap: 10px;">
                    <img src="${p.image}" style="width: 40px; height: 40px; border-radius: 8px; object-fit: cover;">
                    <span style="font-weight: bold;">${p.name}</span>
                </div>
            </td>
            <td style="text-transform: capitalize;">${p.category}</td>
            <td style="font-weight: bold; color: var(--blue-dark);">${p.price.toLocaleString()}đ</td>
            <td>
                <span style="background: ${p.stock < 5 ? '#fee2e2' : '#f0fdf4'}; color: ${p.stock < 5 ? '#ef4444' : '#16a34a'}; padding: 4px 10px; border-radius: 20px; font-size: 11px; font-weight: bold;">
                    ${p.stock} sản phẩm
                </span>
            </td>
            <td style="text-align: right;">
                <button class="btn-action" onclick="openEditModal('${p.id}')">
                    <i class="fas fa-edit"></i>
                </button>
                <button class="btn-action delete" onclick="deleteProduct('${p.id}')">
                    <i class="fas fa-trash"></i>
                </button>
            </td>
        `;
        tableBody.appendChild(tr);
    });
}

// Thao tác với giỏ hàng
function renderCart() {
    const cartItemsContainer = document.getElementById('cart-items');
    const cartTotalElement = document.getElementById('cart-total');
    
    if (cart.length === 0) {
        cartItemsContainer.innerHTML = `
            <div style="text-align: center; color: var(--slate-500); margin-top: 50px;">
                <i class="fas fa-shopping-basket fa-3x" style="margin-bottom: 15px; opacity: 0.3;"></i>
                <p>Giỏ hàng còn trống</p>
            </div>
        `;
        cartTotalElement.innerText = '0đ';
        return;
    }

    cartItemsContainer.innerHTML = '';
    let total = 0;

    cart.forEach(item => {
        const itemTotal = item.price * item.quantity;
        total += itemTotal;
        const itemDiv = document.createElement('div');
        itemDiv.className = 'cart-item';
        itemDiv.innerHTML = `
            <img src="${item.image}" alt="${item.name}">
            <div style="flex: 1;">
                <h5 style="margin-bottom: 5px; font-weight: bold;">${item.name}</h5>
                <div style="display: flex; justify-content: space-between; align-items: center;">
                    <div style="display: flex; align-items: center; gap: 10px; background: #f8fafc; padding: 5px 10px; border-radius: 8px;">
                        <button onclick="updateCartQuantity('${item.id}', -1)" style="border: none; background: none; cursor: pointer;"><i class="fas fa-minus fa-xs"></i></button>
                        <span style="font-weight: bold; font-size: 14px;">${item.quantity}</span>
                        <button onclick="updateCartQuantity('${item.id}', 1)" style="border: none; background: none; cursor: pointer;"><i class="fas fa-plus fa-xs"></i></button>
                    </div>
                    <span style="font-weight: bold; color: var(--blue-dark);">${itemTotal.toLocaleString()}đ</span>
                </div>
            </div>
            <button onclick="removeFromCart('${item.id}')" style="background: none; border: none; color: #ef4444; cursor: pointer;"><i class="fas fa-trash-alt"></i></button>
        `;
        cartItemsContainer.appendChild(itemDiv);
    });

    cartTotalElement.innerText = total.toLocaleString() + 'đ';
}

function updateCartQuantity(id, change) {
    const item = cart.find(i => i.id === id);
    if (!item) return;
    item.quantity += change;
    if (item.quantity <= 0) {
        cart = cart.filter(i => i.id !== id);
    }
    saveCart();
}

function removeFromCart(id) {
    cart = cart.filter(i => i.id !== id);
    saveCart();
    showToast('Đã xóa khỏi giỏ hàng', 'info');
}

function addToCart(id) {
    if (!isUserLoggedIn) {
        showToast('Vui lòng đăng nhập để sử dụng giỏ hàng', 'error');
        openUserAuthModal('login');
        return;
    }
    
    const product = products.find(p => p.id === id);
    if (!product) return;
    
    const existing = cart.find(item => item.id === id);
    if (existing) {
        existing.quantity += 1;
    } else {
        cart.push({ ...product, quantity: 1 });
    }
    
    saveCart();
    showToast(`Đã thêm "${product.name}" vào giỏ hàng`, 'success');
}

function updateCartBadge() {
    const badge = document.getElementById('cart-badge');
    if (badge) {
        badge.innerText = cart.length;
        badge.style.display = cart.length > 0 ? 'flex' : 'none';
    }
}

function deleteProduct(id) {
    products = products.filter(p => p.id !== id);
    saveData();
    renderAdmin();
    showToast('Đã xóa sản phẩm thành công', 'success');
}

// Logic Modal & Form
function openAddModal() {
    editingProductId = null;
    document.getElementById('modal-title').innerText = 'Thêm Sản Phẩm Mới';
    document.getElementById('product-form').reset();
    document.getElementById('product-modal').style.display = 'flex';
}

function openEditModal(id) {
    editingProductId = id;
    const p = products.find(prod => prod.id === id);
    if (!p) return;
    
    document.getElementById('modal-title').innerText = 'Cập Nhật Sản Phẩm';
    document.getElementById('f-name').value = p.name;
    document.getElementById('f-price').value = p.price;
    document.getElementById('f-stock').value = p.stock;
    
    // Update Select Category in Product Form
    const fCat = document.getElementById('f-category');
    if (fCat) {
        fCat.innerHTML = categories.map(c => `<option value="${c.id}">${c.name}</option>`).join('');
    }
    
    document.getElementById('f-category').value = p.category;
    document.getElementById('f-image').value = p.image;
    document.getElementById('f-description').value = p.description;
    
    document.getElementById('product-modal').style.display = 'flex';
}

function closeModal() {
    document.querySelectorAll('.modal').forEach(m => m.style.display = 'none');
}

function initApp() {
    renderHome();
    updateCartBadge();
    updateHeaderUI();
    setupEventListeners();
    renderCategories();
}

// Xử lý nộp Form Admin Product
function handleProductSubmit(e) {
    e.preventDefault();
    
    const productData = {
        name: document.getElementById('f-name').value,
        price: parseInt(document.getElementById('f-price').value),
        stock: parseInt(document.getElementById('f-stock').value),
        category: document.getElementById('f-category').value,
        image: document.getElementById('f-image').value,
        description: document.getElementById('f-description').value,
    };
    
    if (editingProductId) {
        const index = products.findIndex(p => p.id === editingProductId);
        products[index] = { ...products[index], ...productData };
        showToast('Cập nhật sản phẩm thành công', 'success');
    } else {
        const newProduct = {
            id: Date.now().toString(),
            ...productData
        };
        products.push(newProduct);
        showToast('Thêm sản phẩm mới thành công', 'success');
    }
    
    saveData();
    closeModal();
    renderAdmin();
    renderHome();
}

// Điều hướng & Auth
function updateHeaderUI() {
    const userAuthBtn = document.getElementById('btn-user-auth');
    if (isUserLoggedIn && loggedInUser) {
        userAuthBtn.innerHTML = `<span style="font-size: 14px; font-weight: bold; margin-right: 5px;">${loggedInUser.name.split(' ')[0]}</span><i class="fas fa-sign-out-alt"></i>`;
        userAuthBtn.title = "Đăng xuất";
        userAuthBtn.onclick = handleUserLogout;
    } else {
        userAuthBtn.innerHTML = `<i class="fas fa-user text-brand-pink-dark"></i>`;
        userAuthBtn.title = "Đăng nhập người dùng";
        userAuthBtn.onclick = () => openUserAuthModal('login');
    }
    
    const adminBtn = document.getElementById('btn-view-admin');
    if (isAdminLoggedIn) {
        adminBtn.style.background = 'var(--blue-dark)';
        adminBtn.style.color = 'white';
    } else {
        adminBtn.style.background = 'white';
        adminBtn.style.color = 'var(--slate-500)';
    }
}

function openUserAuthModal(tab = 'login') {
    switchAuthTab(tab);
    document.getElementById('user-auth-modal').style.display = 'flex';
}

function switchAuthTab(tab) {
    document.querySelectorAll('.auth-tab').forEach(t => {
        t.classList.toggle('active', t.dataset.tab === tab);
    });
    document.getElementById('user-login-form').style.display = tab === 'login' ? 'block' : 'none';
    document.getElementById('user-register-form').style.display = tab === 'register' ? 'block' : 'none';
}

function handleUserLogin(e) {
    e.preventDefault();
    const id = document.getElementById('u-login-id').value;
    const pass = document.getElementById('u-login-pass').value;
    
    let users = JSON.parse(localStorage.getItem('teddy_registered_users')) || [];
    let user = users.find(u => (u.email === id || u.phone === id) && u.password === pass);
    
    if (user) {
        isUserLoggedIn = true;
        loggedInUser = user;
        localStorage.setItem('teddy_isUserLoggedIn', 'true');
        localStorage.setItem('teddy_user', JSON.stringify(user));
        closeModal();
        updateHeaderUI();
        showToast(`Chào mừng quay trở lại, ${user.name}!`, 'success');
        renderCart();
    } else {
        showToast('Thông tin đăng nhập không chính xác', 'error');
    }
}

function handleUserRegister(e) {
    e.preventDefault();
    const name = document.getElementById('u-reg-name').value;
    const email = document.getElementById('u-reg-email').value;
    const phone = document.getElementById('u-reg-phone').value;
    const pass = document.getElementById('u-reg-pass').value;
    
    let users = JSON.parse(localStorage.getItem('teddy_registered_users')) || [];
    if (users.find(u => u.email === email || (phone && u.phone === phone))) {
        showToast('Email hoặc số điện thoại này đã được đăng ký', 'error');
        return;
    }
    
    const newUser = { name, email, phone, password: pass };
    users.push(newUser);
    localStorage.setItem('teddy_registered_users', JSON.stringify(users));
    
    showToast('Đăng ký thành công! Hãy đăng nhập.', 'success');
    
    // Auto-fill login form
    document.getElementById('u-login-id').value = email;
    document.getElementById('u-login-pass').value = pass;
    
    switchAuthTab('login');
}

function handleUserLogout() {
    isUserLoggedIn = false;
    loggedInUser = null;
    cart = []; // clear cart on logout
    localStorage.setItem('teddy_isUserLoggedIn', 'false');
    localStorage.removeItem('teddy_user');
    saveCart();
    updateHeaderUI();
    showToast('Đã đăng xuất tài khoản người dùng', 'info');
}

function handleAdminLogin(e) {
    e.preventDefault();
    const user = document.getElementById('user').value;
    const pass = document.getElementById('pass').value;
    
    if (user === 'admin' && pass === '123456') {
        isAdminLoggedIn = true;
        localStorage.setItem('teddy_isAdminLoggedIn', 'true');
        switchView('admin');
        showToast('Đăng nhập Admin thành công', 'success');
        updateHeaderUI();
    } else {
        showToast('Sai tài khoản hoặc mật khẩu Admin', 'error');
    }
}

function handleLogout() {
    isAdminLoggedIn = false;
    localStorage.setItem('teddy_isAdminLoggedIn', 'false');
    switchView('home');
    showToast('Đã đăng xuất quyền Admin', 'info');
    updateHeaderUI();
}

function switchAdminSubView(view) {
    adminSubView = view;
    document.querySelectorAll('.admin-tab').forEach(tab => {
        tab.classList.toggle('active', tab.innerText.toLowerCase().includes(view === 'products' ? 'sản phẩm' : (view === 'categories' ? 'danh mục' : (view === 'orders' ? 'đơn hàng' : (view === 'users' ? 'người dùng' : 'liên hệ')))));
    });
    
    document.querySelectorAll('.admin-sub-view').forEach(v => v.style.display = 'none');
    document.getElementById(`admin-${view}-section`).style.display = 'block';
    
    const btnAction = document.getElementById('admin-btn-action');
    const title = document.getElementById('admin-view-title');
    const desc = document.getElementById('admin-view-desc');

    if (view === 'products') {
        title.innerText = 'Quản lý kho hàng';
        desc.innerText = 'Chỉnh sửa và cập nhật danh sách sản phẩm của bạn';
        btnAction.style.display = 'flex';
        btnAction.onclick = openAddModal;
        renderAdmin();
    } else if (view === 'categories') {
        title.innerText = 'Quản lý danh mục';
        desc.innerText = 'Thêm mới hoặc chỉnh sửa các loại sản phẩm';
        btnAction.style.display = 'flex';
        btnAction.onclick = openAddCategoryModal;
        renderAdminCategories();
    } else if (view === 'orders') {
        title.innerText = 'Quản lý đơn hàng';
        desc.innerText = 'Theo dõi và cập nhật trạng thái đơn hàng của khách';
        btnAction.style.display = 'none';
        renderAdminOrders();
    } else if (view === 'users') {
        title.innerText = 'Quản lý người dùng';
        desc.innerText = 'Danh sách các tài khoản đã đăng ký trên hệ thống';
        btnAction.style.display = 'none';
        renderAdminUsers();
    } else if (view === 'contacts') {
        title.innerText = 'Quản lý liên hệ';
        desc.innerText = 'Các tin nhắn và góp ý từ khách hàng';
        btnAction.style.display = 'none';
        renderAdminContacts();
    }
}

function renderAdminCategories() {
    const body = document.getElementById('admin-categories-body');
    body.innerHTML = '';
    categories.forEach(c => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td>${c.name}</td>
            <td><code>${c.id}</code></td>
            <td style="text-align: right;">
                <button class="btn-action" onclick="openEditCategoryModal('${c.id}')"><i class="fas fa-edit"></i></button>
                <button class="btn-action delete" onclick="deleteCategory('${c.id}')"><i class="fas fa-trash"></i></button>
            </td>
        `;
        body.appendChild(tr);
    });
}

function renderAdminOrders() {
    const body = document.getElementById('admin-orders-body');
    body.innerHTML = '';
    orders.forEach(o => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td>#${o.id.slice(-6)}</td>
            <td>
                <div style="font-weight:bold;">${o.customer.name}</div>
                <div style="font-size:12px; color:var(--slate-500);">${o.customer.phone}</div>
            </td>
            <td style="font-weight:bold;">${o.total.toLocaleString()}đ</td>
            <td>
                <select onchange="updateOrderStatus('${o.id}', this.value)" style="padding: 5px; border-radius: 5px; border: 1px solid #e2e8f0; font-size: 12px;">
                    <option value="pending" ${o.status === 'pending' ? 'selected' : ''}>Chờ xử lý</option>
                    <option value="processing" ${o.status === 'processing' ? 'selected' : ''}>Đang đóng gói</option>
                    <option value="shipping" ${o.status === 'shipping' ? 'selected' : ''}>Đang giao</option>
                    <option value="completed" ${o.status === 'completed' ? 'selected' : ''}>Hoàn thành</option>
                    <option value="cancelled" ${o.status === 'cancelled' ? 'selected' : ''}>Đã hủy</option>
                </select>
            </td>
            <td>${new Date(o.date).toLocaleDateString('vi-VN')}</td>
            <td style="text-align: right;">
                <button class="btn-action" onclick="viewOrderDetail('${o.id}')"><i class="fas fa-eye"></i></button>
            </td>
        `;
        body.appendChild(tr);
    });
}

function renderAdminUsers() {
    const body = document.getElementById('admin-users-body');
    body.innerHTML = '';
    let users = JSON.parse(localStorage.getItem('teddy_registered_users')) || [];
    users.forEach(u => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td>${u.name}</td>
            <td>${u.email}</td>
            <td>Khách hàng</td>
            <td style="text-align: right;">
                <button class="btn-action delete" onclick="deleteUser('${u.email}')"><i class="fas fa-trash"></i></button>
            </td>
        `;
        body.appendChild(tr);
    });
}

function renderAdminContacts() {
    const body = document.getElementById('admin-contacts-body');
    body.innerHTML = '';
    contacts.forEach(c => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td>
                <div style="font-weight:bold;">${c.name}</div>
                <div style="font-size:12px; color:var(--slate-500);">${c.email}</div>
            </td>
            <td><p style="max-width: 300px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;">${c.message}</p></td>
            <td>${new Date(c.date).toLocaleDateString('vi-VN')}</td>
            <td style="text-align: right;">
                <button class="btn-action" onclick="viewContactDetail('${c.id}')"><i class="fas fa-envelope-open"></i></button>
            </td>
        `;
        body.appendChild(tr);
    });
}

function updateOrderStatus(id, status) {
    const index = orders.findIndex(o => o.id === id);
    if (index !== -1) {
        orders[index].status = status;
        localStorage.setItem('teddy_orders', JSON.stringify(orders));
        showToast('Đã cập nhật trạng thái đơn hàng', 'success');
    }
}

function openAddCategoryModal() {
    editingCategoryId = null;
    document.getElementById('cat-modal-title').innerText = 'Thêm Danh Mục Mới';
    document.getElementById('category-form').reset();
    document.getElementById('category-modal').style.display = 'flex';
}

function openEditCategoryModal(id) {
    editingCategoryId = id;
    const c = categories.find(cat => cat.id === id);
    if (!c) return;
    document.getElementById('cat-modal-title').innerText = 'Sửa Danh Mục';
    document.getElementById('cat-name').value = c.name;
    document.getElementById('cat-id').value = c.id;
    document.getElementById('category-modal').style.display = 'flex';
}

function deleteCategory(id) {
    if (confirm('Bạn có chắc muốn xóa danh mục này? Các sản phẩm trong danh mục sẽ không bị xóa.')) {
        categories = categories.filter(c => c.id !== id);
        localStorage.setItem('teddy_categories', JSON.stringify(categories));
        renderAdminCategories();
        showToast('Đã xóa danh mục', 'success');
    }
}

function switchView(view) {
    currentView = view;
    // Hide all views
    document.getElementById('home-view').style.display = 'none';
    document.getElementById('admin-container').style.display = 'none';
    document.getElementById('detail-view').style.display = 'none';
    document.getElementById('contact-view').style.display = 'none';
    
    // Show target view
    const target = document.getElementById(view + (view === 'admin' ? '-container' : '-view'));
    if (target) target.style.display = 'block';

    if (view === 'home') {
        renderCategories();
        renderHome();
    } else if (view === 'admin') {
        const adminPanel = document.getElementById('admin-panel');
        const loginView = document.getElementById('login-view');
        if (isAdminLoggedIn) {
            adminPanel.style.display = 'block';
            loginView.style.display = 'none';
            switchAdminSubView(adminSubView);
        } else {
            adminPanel.style.display = 'none';
            loginView.style.display = 'block';
        }
    }
    window.scrollTo(0, 0);
    updateHeaderUI();
}

function renderCategories() {
    const list = document.querySelector('.category-list');
    if (!list) return;
    list.innerHTML = `<button class="btn-cat ${activeCategory === 'all' ? 'active' : ''}" data-cat="all" onclick="setActiveCat('all')">Tất cả 🎉</button>`;
    categories.forEach(c => {
        list.innerHTML += `<button class="btn-cat ${activeCategory === c.id ? 'active' : ''}" data-cat="${c.id}" onclick="setActiveCat('${c.id}')">${c.name}</button>`;
    });
}

function handleCategorySubmit(e) {
    e.preventDefault();
    const name = document.getElementById('cat-name').value;
    const id = document.getElementById('cat-id').value;

    if (editingCategoryId) {
        const idx = categories.findIndex(c => c.id === editingCategoryId);
        categories[idx] = { id, name };
        showToast('Cập nhật danh mục thành công', 'success');
    } else {
        if (categories.find(c => c.id === id)) {
            showToast('Mã danh mục đã tồn tại', 'error');
            return;
        }
        categories.push({ id, name });
        showToast('Thêm danh mục mới thành công', 'success');
    }
    localStorage.setItem('teddy_categories', JSON.stringify(categories));
    closeModal();
    renderAdminCategories();
    renderCategories();
}

function deleteUser(email) {
    if (confirm('Bạn có chắc muốn xóa người dùng này?')) {
        let users = JSON.parse(localStorage.getItem('teddy_registered_users')) || [];
        users = users.filter(u => u.email !== email);
        localStorage.setItem('teddy_registered_users', JSON.stringify(users));
        renderAdminUsers();
        showToast('Đã xóa người dùng', 'success');
    }
}

function viewOrderDetail(id) {
    const order = orders.find(o => o.id === id);
    if (!order) return;
    alert(`Chi tiết đơn hàng #${id.slice(-6)}:\nKhách hàng: ${order.customer.name}\nTổng tiền: ${order.total.toLocaleString()}đ\nNgày đặt: ${new Date(order.date).toLocaleString()}\n\nSản phẩm:\n${order.items.map(i => `- ${i.name} x${i.quantity}`).join('\n')}`);
}

function viewContactDetail(id) {
    const contact = contacts.find(c => c.id === id);
    if (!contact) return;
    alert(`Tin nhắn từ ${contact.name} (${contact.email}):\n\n"${contact.message}"\n\nNgày gửi: ${new Date(contact.date).toLocaleString()}`);
}


function openDetail(id) {
    const p = products.find(prod => prod.id === id);
    if (!p) return;
    
    const content = document.getElementById('product-detail-content');
    content.innerHTML = `
        <div class="detail-gallery">
            <img src="${p.image}" class="main-image" alt="${p.name}">
            <div style="display: grid; grid-template-columns: repeat(4, 1fr); gap: 10px;">
                <img src="${p.image}" style="width: 100%; aspect-ratio:1; border-radius:10px; object-fit:cover;">
                <img src="https://images.unsplash.com/photo-1596461404969-9ae70f2830c1?auto=format&fit=crop&q=80&w=200" style="width: 100%; aspect-ratio:1; border-radius:10px; object-fit:cover;">
                <img src="https://images.unsplash.com/photo-1559454403-b8fb88521f11?auto=format&fit=crop&q=80&w=200" style="width: 100%; aspect-ratio:1; border-radius:10px; object-fit:cover;">
                <div style="background: var(--blue-light); border-radius:10px; display: flex; align-items:center; justify-content:center; font-weight:bold; color: var(--blue-dark); font-size:12px;">+3 Ảnh</div>
            </div>
        </div>
        <div class="detail-info">
            <div class="product-cat">${p.category}</div>
            <h2>${p.name}</h2>
            <div class="stars">
                <i class="fas fa-star"></i><i class="fas fa-star"></i><i class="fas fa-star"></i><i class="fas fa-star"></i><i class="fas fa-star-half-alt"></i>
                <span style="color: var(--slate-500); font-size: 14px; font-weight: normal; margin-left: 10px;">(4.5/5 - 128 đánh giá)</span>
            </div>
            <div class="detail-price">${p.price.toLocaleString()}đ</div>
            <p style="color: var(--slate-500); line-height: 1.8; margin-bottom: 30px;">${p.description}. Sản phẩm được làm từ chất liệu cao cấp, an toàn tuyệt đối cho làn da nhạy cảm của trẻ nhỏ.</p>
            
            <div style="display: flex; gap: 20px; align-items: center; margin-bottom: 40px;">
                <div style="display: flex; align-items: center; gap: 15px; background: white; border: 1px solid #e2e8f0; padding: 10px 20px; border-radius: 20px;">
                    <button style="border:none; background:none; cursor:pointer;"><i class="fas fa-minus"></i></button>
                    <span style="font-weight:bold; font-size:18px;">1</span>
                    <button style="border:none; background:none; cursor:pointer;"><i class="fas fa-plus"></i></button>
                </div>
                <button class="btn-primary" onclick="addToCart('${p.id}')" style="flex: 1; padding: 15px;">Thêm Vào Giỏ Hàng</button>
            </div>

            <div style="border-top: 1px solid #f1f5f9; padding-top: 30px;">
                <h4 style="margin-bottom: 20px;">Đánh giá nổi bật</h4>
                <div class="review-card">
                    <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:5px;">
                        <span style="font-weight:bold;">Nguyễn An</span>
                        <span style="font-size:12px; color:var(--slate-500);">2 ngày trước</span>
                    </div>
                    <div class="stars"><i class="fas fa-star"></i><i class="fas fa-star"></i><i class="fas fa-star"></i><i class="fas fa-star"></i><i class="fas fa-star"></i></div>
                    <p style="font-size:14px;">Gấu đẹp xỉu luôn, lông mềm mịn mà packaging cũng xịn xò lắm ạ. Sẽ quay lại ủng hộ shop!</p>
                </div>
            </div>
        </div>
    `;
    
    switchView('detail');
}

function setActiveCat(cat) {
    activeCategory = cat;
    document.querySelectorAll('.btn-cat').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.cat === cat);
    });
    renderHome();
}

// Checkout Workflow
function openCheckoutModal() {
    if (cart.length === 0) {
        showToast('Giỏ hàng trống, không thể thanh toán', 'error');
        return;
    }
    
    // Fill user info if logged in
    if (loggedInUser) {
        document.getElementById('c-name').value = loggedInUser.name || '';
        document.getElementById('c-email').value = loggedInUser.email || '';
        document.getElementById('c-phone').value = loggedInUser.phone || '';
    }
    
    renderOrderSummary();
    document.getElementById('cart-sidebar').classList.remove('open');
    document.getElementById('checkout-modal').style.display = 'flex';
}

function renderOrderSummary() {
    const summary = document.getElementById('order-summary');
    let total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    
    summary.innerHTML = `
        <div style="display: flex; justify-content: space-between; margin-bottom: 10px;">
            <span style="color: var(--slate-500);">Số mặt hàng:</span>
            <span style="font-weight: bold;">${cart.length}</span>
        </div>
        <div style="display: flex; justify-content: space-between; margin-bottom: 10px;">
            <span style="color: var(--slate-500);">Tổng tiền hàng:</span>
            <span style="font-weight: bold;">${total.toLocaleString()}đ</span>
        </div>
        <div style="display: flex; justify-content: space-between; padding-top: 10px; border-top: 1px dashed #e2e8f0;">
            <span style="font-weight: 800; color: var(--slate-800);">Tổng thanh toán:</span>
            <span style="font-weight: 800; color: var(--blue-dark); font-size: 20px;">${total.toLocaleString()}đ</span>
        </div>
    `;
}

function handleCheckoutSubmit(e) {
    e.preventDefault();
    
    const activeMethod = document.querySelector('.payment-method.active').dataset.method;
    let paymentDetail = '';
    
    if (activeMethod === 'bank') {
        const activeBank = document.querySelector('#bank-options .sub-option.active');
        if (!activeBank) {
            showToast('Vui lòng chọn ngân hàng', 'error');
            return;
        }
        paymentDetail = ` qua ${activeBank.innerText}`;
    } else if (activeMethod === 'card') {
        const activeCard = document.querySelector('#card-options .sub-option.active');
        if (!activeCard) {
            showToast('Vui lòng chọn loại thẻ', 'error');
            return;
        }
        paymentDetail = ` bằng thẻ ${activeCard.innerText}`;
    } else {
        paymentDetail = ' khi nhận hàng (COD)';
    }

    // Create Order object
    const newOrder = {
        id: Date.now().toString(),
        customer: {
            name: document.getElementById('c-name').value,
            email: document.getElementById('c-email').value,
            phone: document.getElementById('c-phone').value,
            address: document.getElementById('c-address').value
        },
        items: [...cart],
        total: cart.reduce((sum, item) => sum + (item.price * item.quantity), 0),
        status: 'pending',
        date: new Date().toISOString()
    };

    orders.push(newOrder);
    localStorage.setItem('teddy_orders', JSON.stringify(orders));

    // Success process
    showToast('Đặt hàng thành công! Cảm ơn bạn đã mua sắm.', 'success');
    
    // Clear cart
    cart = [];
    saveCart();
    closeModal();
    
    // Switch to home
    switchView('home');
}

// Gán sự kiện
function setupEventListeners() {
    // Search logic
    document.getElementById('search-input')?.addEventListener('input', (e) => {
        searchKeyword = e.target.value.toLowerCase();
        if (currentView !== 'home') switchView('home');
        renderHome();
    });

    document.getElementById('contact-form')?.addEventListener('submit', (e) => {
        e.preventDefault();
        const contact = {
            id: Date.now().toString(),
            name: e.target.querySelector('input[type="text"]').value,
            email: e.target.querySelector('input[type="email"]').value,
            message: e.target.querySelector('textarea').value,
            date: new Date().toISOString()
        };
        contacts.push(contact);
        localStorage.setItem('teddy_contacts', JSON.stringify(contacts));
        
        showToast('Cảm ơn bạn đã gửi góp ý! Chúng tôi sẽ phản hồi sớm.', 'success');
        e.target.reset();
        switchView('home');
    });

    // Categories
    document.querySelectorAll('.btn-cat').forEach(btn => {
        btn.addEventListener('click', () => {
            if (currentView !== 'home') switchView('home');
            setActiveCat(btn.dataset.cat);
        });
    });
    
    // Switch Header Actions
    document.getElementById('logo').addEventListener('click', () => switchView('home'));
    document.getElementById('btn-view-admin').addEventListener('click', () => {
        switchView(currentView === 'admin' ? 'home' : 'admin');
    });
    
    // Auth Modal Tabs
    document.querySelectorAll('.auth-tab').forEach(btn => {
        btn.addEventListener('click', () => switchAuthTab(btn.dataset.tab));
    });
    
    // Forms
    document.getElementById('login-form').addEventListener('submit', handleAdminLogin);
    document.getElementById('user-login-form').addEventListener('submit', handleUserLogin);
    document.getElementById('user-register-form').addEventListener('submit', handleUserRegister);
    document.getElementById('product-form').addEventListener('submit', handleProductSubmit);
    document.getElementById('category-form')?.addEventListener('submit', handleCategorySubmit);
    
    // Cart Sidebar toggle
    document.getElementById('btn-open-cart').addEventListener('click', () => {
        if (!isUserLoggedIn) {
            showToast('Hãy đăng nhập để xem giỏ hàng', 'error');
            openUserAuthModal('login');
            return;
        }
        document.getElementById('cart-sidebar').classList.add('open');
        renderCart();
    });
    document.getElementById('btn-close-cart').addEventListener('click', () => {
        document.getElementById('cart-sidebar').classList.remove('open');
    });
    
    // Checkout activation
    document.getElementById('btn-checkout-step').addEventListener('click', openCheckoutModal);
    document.getElementById('checkout-form').addEventListener('submit', handleCheckoutSubmit);
    
    // Payment selection logic
    document.querySelectorAll('.payment-method').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.payment-method').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            const method = btn.dataset.method;
            const bankOpts = document.getElementById('bank-options');
            const cardOpts = document.getElementById('card-options');
            
            bankOpts.classList.toggle('show', method === 'bank');
            cardOpts.classList.toggle('show', method === 'card');
        });
    });
    
    document.querySelectorAll('.sub-option').forEach(btn => {
        btn.addEventListener('click', () => {
            const parent = btn.parentElement;
            parent.querySelectorAll('.sub-option').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
        });
    });

    // Modals generic
    document.getElementById('admin-btn-action')?.addEventListener('click', openAddModal);
    document.querySelectorAll('.close-modal').forEach(btn => {
        btn.addEventListener('click', closeModal);
    });
    window.addEventListener('click', (e) => {
        if (e.target.classList.contains('modal')) closeModal();
        if (e.target === document.getElementById('cart-sidebar')) {
             document.getElementById('cart-sidebar').classList.remove('open');
        }
    });
}

