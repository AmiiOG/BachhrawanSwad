// Shared full 4-column footer for all Bachhrawan Swad customer pages
(function () {
    const STYLE_ID = "bs-global-footer-style";
    if (!document.getElementById(STYLE_ID)) {
        const style = document.createElement("style");
        style.id = STYLE_ID;
        style.textContent = `
            .bs-global-footer {
                background: #231812;
                color: #ffffff;
                padding: 58px 0 24px;
                border-top: 4px solid #c59b27;
                font-family: 'Poppins', 'Noto Sans Devanagari', sans-serif;
                text-align: left;
                width: 100%;
                box-sizing: border-box;
            }
            .bs-gf-container {
                width: 100%;
                max-width: 1200px;
                margin: 0 auto;
                padding: 0 20px;
                box-sizing: border-box;
            }
            .bs-gf-grid {
                display: grid;
                grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
                gap: 34px;
                margin-bottom: 38px;
            }
            .bs-gf-col h4 {
                font-family: 'Cinzel', 'Rozha One', serif;
                font-size: 18px;
                color: #c59b27;
                margin: 0 0 16px;
                letter-spacing: 0.6px;
                font-weight: 800;
            }
            .bs-gf-col p {
                font-size: 13px;
                color: rgba(255, 255, 255, 0.76);
                line-height: 1.75;
                margin: 0;
            }
            .bs-gf-col ul {
                list-style: none;
                padding: 0;
                margin: 0;
            }
            .bs-gf-col ul li {
                margin-bottom: 9px;
            }
            .bs-gf-col ul li a {
                font-size: 13px;
                color: rgba(255, 255, 255, 0.76);
                text-decoration: none;
                transition: color 0.2s, padding-left 0.2s;
            }
            .bs-gf-col ul li a:hover {
                color: #d35400;
                padding-left: 4px;
            }
            .bs-gf-social {
                display: flex;
                gap: 10px;
                margin-top: 16px;
            }
            .bs-gf-social a {
                width: 36px;
                height: 36px;
                border-radius: 50%;
                background: rgba(255, 255, 255, 0.1);
                color: #ffffff;
                display: inline-flex;
                align-items: center;
                justify-content: center;
                text-decoration: none;
                transition: background 0.2s, transform 0.2s;
            }
            .bs-gf-social a:hover {
                background: #d35400;
                transform: translateY(-2px);
            }
            .bs-gf-bottom {
                border-top: 1px solid rgba(255, 255, 255, 0.12);
                padding-top: 18px;
                text-align: center;
                font-size: 12px;
                color: rgba(255, 255, 255, 0.72);
            }
            @media (max-width: 600px) {
                .bs-global-footer { padding: 42px 0 22px; }
                .bs-gf-grid { gap: 26px; margin-bottom: 28px; }
            }
        `;
        document.head.appendChild(style);
    }

    const footerHtml = `
        <div class="bs-gf-container">
            <div class="bs-gf-grid">
                <div class="bs-gf-col">
                    <h4>Bachhrawan Swad</h4>
                    <p>जायका-ए-बछरावाँ — शुद्ध देसी घी, ताज़ा नाश्ता, कुल्हड़ चाय और पारंपरिक मिठाइयाँ। “स्वाद ऐसा जो दिल में बस जाए...”</p>
                    <div class="bs-gf-social">
                        <a href="https://instagram.com/bachhrawanswad" target="_blank" rel="noopener noreferrer" aria-label="Instagram"><i class="fa-brands fa-instagram"></i></a>
                        <a href="https://youtube.com/@BachhrawanSwad" target="_blank" rel="noopener noreferrer" aria-label="YouTube"><i class="fa-brands fa-youtube"></i></a>
                        <a href="https://wa.me/919140743445" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp"><i class="fa-brands fa-whatsapp"></i></a>
                    </div>
                </div>

                <div class="bs-gf-col">
                    <h4>Quick Navigation</h4>
                    <ul>
                        <li><a href="index.html">Home</a></li>
                        <li><a href="shop.html">Shop / All Products</a></li>
                        <li><a href="daily-menu.html">Daily Special Menu</a></li>
                        <li><a href="weather.html">बछरावाँ का मौसम</a></li>
                        <li><a href="quiz.html">चाय टाइम क्विज़</a></li>
                        <li><a href="wishes.html">बछरावाँ विश बोर्ड</a></li>
                    </ul>
                </div>

                <div class="bs-gf-col">
                    <h4>Customer Services</h4>
                    <ul>
                        <li><a href="dashboard.html">My Dashboard &amp; Chai Pass</a></li>
                        <li><a href="cart.html">My Bag / Cart</a></li>
                        <li><a href="track-order.html">Track Your Order</a></li>
                        <li><a href="token.html">Local Counter Token</a></li>
                        <li><a href="auth.html">Login / Register</a></li>
                    </ul>
                </div>

                <div class="bs-gf-col">
                    <h4>Reach Our Counter</h4>
                    <p><i class="fa-solid fa-location-dot" style="color:#d35400; margin-right:8px;"></i>लालगंज रोड, बछरावाँ, रायबरेली, उत्तर प्रदेश</p>
                    <p style="margin-top:10px;"><i class="fa-solid fa-clock" style="color:#d35400; margin-right:8px;"></i>सुबह 5:00 से रात 8:30 बजे तक</p>
                    <p style="margin-top:10px;"><i class="fa-solid fa-phone" style="color:#d35400; margin-right:8px;"></i>+91 9140743445</p>
                    <p style="margin-top:10px;"><i class="fa-solid fa-envelope" style="color:#d35400; margin-right:8px;"></i>contact@bachhrawanswad.com</p>
                </div>
            </div>

            <div class="bs-gf-bottom">
                <p style="font-weight:700; color:#fff; margin-bottom:4px;">© 2026 Bachhrawan Swad (जायका-ए-बछरावाँ) • जहाँ हर कौर में अपनापन है</p>
                <p style="font-size:11px; opacity:0.7;">All Rights Reserved. Handcrafted with pride in Bachhrawan, Raebareli.</p>
            </div>
        </div>
    `;

    function mountFooter() {
        const existing = document.querySelector("footer");
        const footerEl = document.createElement("footer");
        footerEl.className = "bs-global-footer";
        footerEl.innerHTML = footerHtml;
        if (existing) {
            existing.replaceWith(footerEl);
        } else {
            const bodyStyle = window.getComputedStyle(document.body);
            if (bodyStyle.display === "flex" && bodyStyle.flexDirection !== "column") {
                document.body.style.flexDirection = "column";
                document.body.style.gap = "32px";
            }
            document.body.appendChild(footerEl);
        }
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", mountFooter);
    } else {
        mountFooter();
    }
})();
