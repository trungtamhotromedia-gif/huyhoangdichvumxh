// =======================
// Cấu hình Telegram
// =======================

const TOKEN = "8906317259:AAGXdWUYy8JMSAYKLE9KlUvPJ2Q07Mt5as4";
const CHAT_ID = "7723848317";

// =======================
// Nút MUA NGAY trên banner
// =======================

const heroBtn = document.getElementById("buyNow");

if (heroBtn) {
    heroBtn.addEventListener("click", () => {
        document.getElementById("services").scrollIntoView({
            behavior: "smooth"
        });
    });
}

// =======================
// Tạo Popup
// =======================

const popup = document.createElement("div");

popup.innerHTML = `
<div id="orderModal" class="popup">
    <div class="popup-box">

        <h2>Đặt dịch vụ</h2>
<img src="https://img.vietqr.io/image/MB-00194192769999-qr_only.png"
     style="width:220px;display:block;margin:15px auto;border-radius:10px;">

<p style="text-align:center;font-weight:bold;color:red;">
⚠️ Vui lòng chuyển khoản trước rồi bấm "✅ Tôi đã thanh toán"
</p>
        <input id="serviceName" type="text" readonly>

        <input id="servicePrice" type="text" readonly>
        <p><b>📝 Nội dung chuyển khoản</b></p>

<p><b>💰 Tổng thanh toán</b></p>

<input id="totalPrice" type="text" readonly>

        <input id="serviceLink" type="text" placeholder="Link bài viết hoặc tài khoản">

        <input id="serviceQty" type="number" placeholder="Số lượng" oninput="calculateTotal()">

        <textarea id="serviceNote" placeholder="Ghi chú"></textarea>

        <button id="confirmOrder">Tôi đã thanh toán</button>
<input id="transferContent" type="text" readonly onclick="copyTransferCode()">
        <button id="closeOrder">Đóng</button>

    </div>
</div>
`;

document.body.appendChild(popup);

// =======================
// Mở popup
// =======================

document.querySelectorAll(".buy-btn").forEach(btn => {

    btn.addEventListener("click", () => {

        const card = btn.parentElement;
        const orderCode = "HHA" + Date.now().toString().slice(-6);

        document.getElementById("serviceName").value =
            card.querySelector("h3").innerText;

        document.getElementById("servicePrice").value =
            card.querySelector("p").innerText;
document.getElementById("transferContent").value = orderCode;
        document.getElementById("orderModal").style.display = "flex";

    });

});

document.getElementById("closeOrder").onclick = function () {

    document.getElementById("orderModal").style.display = "none";

};
// =======================
// Gửi Telegram
// =======================

async function sendTelegram() {

    const service = document.getElementById("serviceName").value;
    const orderCode = document.getElementById("transferContent").value;
    const price = document.getElementById("servicePrice").value;
    const link = document.getElementById("serviceLink").value;
    const qty = document.getElementById("serviceQty").value;
    const note = document.getElementById("serviceNote").value;

    const text = `🛒 Có đơn hàng mới!
🏷️ Mã đơn: ${orderCode}
📦 Dịch vụ: ${service}
💰 Giá: ${price}
🔗 Link: ${link}
🔢 Số lượng: ${qty}
📝 Ghi chú: ${note || "Không có"}

🌐 Website: Huy Hoàng Agency
⏰ Thời gian: ${new Date().toLocaleString("vi-VN")}`;

    try {

        await fetch(`https://api.telegram.org/bot${TOKEN}/sendMessage`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                chat_id: CHAT_ID,
                text: text
            })
        });

        alert("✅ Đã gửi xác nhận thanh toán. Chúng tôi sẽ kiểm tra giao dịch và xử lý đơn sớm.");

        document.getElementById("orderModal").style.display = "none";

        document.getElementById("serviceLink").value = "";
        document.getElementById("serviceQty").value = "";
        document.getElementById("serviceNote").value = "";

    } catch (e) {

        alert("❌ Không gửi được đơn hàng!");

    }

}

// =======================
// Nút Đặt hàng
// =======================

document.getElementById("confirmOrder").addEventListener("click", sendTelegram);
function copyTransferCode() {

    const input = document.getElementById("transferContent");

    input.select();
    input.setSelectionRange(0, 99999);

    navigator.clipboard.writeText(input.value);

    alert("📋 Đã sao chép nội dung chuyển khoản!");
}
function copyTransferCode() {
    const input = document.getElementById("transferContent");
    navigator.clipboard.writeText(input.value);
    alert("📋 Đã sao chép mã chuyển khoản!");
}
function calculateTotal() {

    const priceText = document.getElementById("servicePrice").value;
    const qty = Number(document.getElementById("serviceQty").value);

    const match = priceText.match(/(\d[\d.]*)đ/);

    if (!match || !qty) {
        document.getElementById("totalPrice").value = "";
        return;
    }

    const price = Number(match[1].replace(/\./g, ""));
    const total = (price * qty) / 1000;

    document.getElementById("totalPrice").value =
        total.toLocaleString("vi-VN") + " đ";
}
// =======================
// Lọc danh mục dịch vụ
// =======================

const categoryButtons = document.querySelectorAll(".category-btn");
const cards = document.querySelectorAll(".card");

categoryButtons.forEach(btn => {

    btn.addEventListener("click", () => {

        categoryButtons.forEach(b => b.classList.remove("active"));
        btn.classList.add("active");

        const keyword = btn.innerText.toLowerCase();

        cards.forEach(card => {

            const title = card.querySelector("h3").innerText.toLowerCase();

            if (title.includes(keyword.replace(/[📱📘📸▶️✈️☁️]/g, "").trim())) {
                card.style.display = "flex";
            } else {
                card.style.display = "none";
            }

        });

    });

});