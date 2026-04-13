onload = () => {
    const c = setTimeout(() => {
        // Xóa class này để bắt đầu chạy hoạt ảnh CSS (mọc hoa)
        document.body.classList.remove("not-loaded");
        clearTimeout(c);

        // Bắt đầu hiệu ứng phấn hoa sau khi hoa đã nở xong (~3.5s)
        setTimeout(startPollenEffect, 3500);
    }, 1000);
};

function startPollenEffect() {
    const centers = document.querySelectorAll('.flower__white-circle');
    centers.forEach((center, idx) => {
        // Mỗi hoa bắt đầu bốc phấn lệch nhau một chút
        setTimeout(() => {
            // Phun phấn liên tục mỗi 500-900ms
            const interval = 500 + Math.random() * 400;
            setInterval(() => spawnPollen(center), interval);
        }, idx * 200);
    });
}

function spawnPollen(center) {
    const count = Math.floor(Math.random() * 3) + 1; // 1-3 hạt mỗi lần
    for (let i = 0; i < count; i++) {
        setTimeout(() => {
            const p = document.createElement('div');
            p.className = 'pollen-particle';

            const size    = Math.random() * 3 + 2;           // 2–5 px
            const driftX  = (Math.random() - 0.5) * 60;     // bay lệch trái/phải
            const riseY   = 50 + Math.random() * 50;        // bay lên 50–100 px
            const dur     = 2 + Math.random() * 1.5;        // tồn tại 2–3.5s
            const startX  = (Math.random() - 0.5) * 10;    // xuất phát lệch nhẹ

            p.style.cssText = `
                width: ${size}px;
                height: ${size}px;
                left: calc(50% + ${startX}px);
                top: 50%;
                animation-duration: ${dur}s;
                --drift-x: ${driftX}px;
                --rise-y: ${riseY}px;
            `;

            center.appendChild(p);
            // Xóa sau khi animation xong
            setTimeout(() => p.remove(), dur * 1000 + 200);
        }, i * 180);
    }
}
