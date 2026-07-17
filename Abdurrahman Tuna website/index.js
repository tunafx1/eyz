// AI Tools Database
const aiTools = [
    {
        id: 1,
        name: "ChatGPT & Claude",
        logo: "💬",
        category: "planlama",
        badge: "Üretken Yapay Zekâ",
        usecase: "Ders Planı & Soru Hazırlama",
        description: "Öğretmenler için ders planı oluşturma, özelleştirilmiş konu anlatım metinleri, sınav soruları hazırlama ve öğrenci geri bildirim şablonları tasarlama süreçlerinde en popüler ve güçlü dil modelleridir.",
        link: "https://chatgpt.com"
    },
    {
        id: 2,
        name: "Gamma App",
        logo: "✨",
        category: "icerik",
        badge: "Sunum & Doküman",
        usecase: "Hızlı Ders Sunumları",
        description: "Verilen konuyu saniyeler içinde görsel açıdan zengin, profesyonel tasarımlı ders sunumlarına, dokümanlara veya etkileşimli web sayfalarına dönüştürür. Ders materyali hazırlama süresini büyük oranda kısaltır.",
        link: "https://gamma.app"
    },
    {
        id: 3,
        name: "Curipod",
        logo: "🎈",
        category: "planlama",
        badge: "İnteraktif Ders",
        usecase: "Etkileşimli Ders Slaytları",
        description: "Yapay zeka desteğiyle öğrenciler için anketler, kelime bulutları, çizim aktiviteleri ve açık uçlu sorular içeren, gerçek zamanlı katılım sağlayan heyecan verici sunumlar ve ders şablonları hazırlar.",
        link: "https://curipod.com"
    },
    {
        id: 4,
        name: "Quizizz AI & StarQuiz",
        logo: "🎯",
        category: "olcme",
        badge: "Ölçme Değerlendirme",
        usecase: "Kazanım Analizli Sınavlar",
        description: "MEB kazanımlarına uygun sınav, test ve eğlenceli dijital bilgi yarışmaları hazırlar. Öğrencilerin gelişim düzeylerini anlık olarak raporlayarak ölçme-değerlendirme süreçlerini kolaylaştırır.",
        link: "https://quizizz.com"
    },
    {
        id: 5,
        name: "Canva Magic Studio",
        logo: "🎨",
        category: "icerik",
        badge: "Görsel Tasarım",
        usecase: "Görsel Materyal & Afiş",
        description: "Tasarım deneyimi olmayan öğretmenlerin bile sınıflar için afişler, çalışma kağıtları, infografikler ve interaktif sunumlar oluşturmasını sağlayan yapay zeka destekli bir tasarım ekosistemidir.",
        link: "https://canva.com"
    },
    {
        id: 6,
        name: "Conker.ai",
        logo: "📝",
        category: "olcme",
        badge: "Soru Üretici",
        usecase: "Pratik Çalışma Kağıtları",
        description: "Sınıf seviyesi, konu ve soru türü seçildiğinde, saniyeler içinde özelleştirilmiş sınavlar ve cevap anahtarları üretir. Google Forms ile entegre çalışabilir.",
        link: "https://www.conker.ai"
    }
];

document.addEventListener("DOMContentLoaded", () => {
    // 1. DOM Elements
    const header = document.querySelector("header");
    const menuToggle = document.getElementById("menuToggle");
    const nav = document.getElementById("navMenu");
    const navLinks = document.querySelectorAll(".nav-link");
    const sections = document.querySelectorAll("section");
    
    // Tools elements
    const toolsContainer = document.getElementById("toolsGrid");
    const searchInput = document.getElementById("toolSearch");
    const filterButtons = document.querySelectorAll(".filter-btn");
    
    // Contact Form
    const contactForm = document.getElementById("contactForm");
    const formStatus = document.getElementById("formStatus");

    // 2. Sticky Header & Active Link Tracking
    window.addEventListener("scroll", () => {
        // Sticky class
        if (window.scrollY > 50) {
            header.classList.add("scrolled");
        } else {
            header.classList.remove("scrolled");
        }

        // Active link highlight
        let currentSection = "";
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 120; // offset for sticky header
            const sectionHeight = section.clientHeight;
            if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
                currentSection = section.getAttribute("id");
            }
        });

        navLinks.forEach(link => {
            link.classList.remove("active");
            if (link.getAttribute("href") === `#${currentSection}`) {
                link.classList.add("active");
            }
        });
    });

    // 3. Mobile Menu Toggle
    if (menuToggle && nav) {
        menuToggle.addEventListener("click", () => {
            nav.classList.toggle("open");
            menuToggle.classList.toggle("open");
        });

        // Close menu on link click (mobile)
        navLinks.forEach(link => {
            link.addEventListener("click", () => {
                nav.classList.remove("open");
                menuToggle.classList.remove("open");
            });
        });
    }

    // 4. Render AI Tools
    function renderTools(tools) {
        if (!toolsContainer) return;
        
        toolsContainer.innerHTML = "";
        
        if (tools.length === 0) {
            toolsContainer.innerHTML = `
                <div class="no-results">
                    <h3>Arama sonucu bulunamadı</h3>
                    <p>Farklı bir kelime yazmayı veya tüm kategorileri listelemeyi deneyebilirsiniz.</p>
                </div>
            `;
            return;
        }

        tools.forEach(tool => {
            const card = document.createElement("div");
            card.className = "glass-card tool-card";
            card.innerHTML = `
                <div class="tool-header">
                    <div class="tool-logo-box">${tool.logo}</div>
                    <span class="tool-badge">${tool.badge}</span>
                </div>
                <h4>${tool.name}</h4>
                <p>${tool.description}</p>
                <div class="tool-footer">
                    <span class="tool-usecase">${tool.usecase}</span>
                    <a href="${tool.link}" target="_blank" rel="noopener noreferrer" class="tool-link">
                        İncele 
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                            <line x1="7" y1="17" x2="17" y2="7"></line>
                            <polyline points="7 7 17 7 17 17"></polyline>
                        </svg>
                    </a>
                </div>
            `;
            toolsContainer.appendChild(card);
        });
    }

    // Initial render
    renderTools(aiTools);

    // 5. Tool Search and Filtering Logic
    let activeCategory = "all";
    let searchQuery = "";

    function filterAndSearchTools() {
        const filtered = aiTools.filter(tool => {
            const matchesCategory = activeCategory === "all" || tool.category === activeCategory;
            const matchesSearch = tool.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                                 tool.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                                 tool.usecase.toLowerCase().includes(searchQuery.toLowerCase());
            return matchesCategory && matchesSearch;
        });
        renderTools(filtered);
    }

    // Search input event listener
    if (searchInput) {
        searchInput.addEventListener("input", (e) => {
            searchQuery = e.target.value;
            filterAndSearchTools();
        });
    }

    // Category button event listeners
    filterButtons.forEach(button => {
        button.addEventListener("click", () => {
            filterButtons.forEach(btn => btn.classList.remove("active"));
            button.classList.add("active");
            activeCategory = button.getAttribute("data-filter");
            filterAndSearchTools();
        });
    });

    // 6. Contact Form Submission (Mock Action with visual feedback)
    if (contactForm) {
        contactForm.addEventListener("submit", (e) => {
            e.preventDefault();
            
            // Get form values
            const name = document.getElementById("formName").value;
            const email = document.getElementById("formEmail").value;
            const subject = document.getElementById("formSubject").value;
            const message = document.getElementById("formMessage").value;
            
            if (!name || !email || !message) {
                return;
            }

            // Show sending state
            const submitBtn = contactForm.querySelector(".submit-btn");
            const originalBtnText = submitBtn.innerHTML;
            submitBtn.innerHTML = `Gönderiliyor... <div class="hero-badge-pulse" style="display:inline-block; margin-left: 5px;"></div>`;
            submitBtn.disabled = true;

            setTimeout(() => {
                // Success state
                submitBtn.innerHTML = originalBtnText;
                submitBtn.disabled = false;
                
                if (formStatus) {
                    formStatus.className = "form-status success";
                    formStatus.innerHTML = `<strong>Teşekkürler, ${name}!</strong> Mesajınız başarıyla iletildi. En kısa sürede sizinle iletişime geçeceğim.`;
                    formStatus.style.display = "block";
                }
                
                // Clear form
                contactForm.reset();
                
                // Hide status after 6 seconds
                setTimeout(() => {
                    formStatus.style.display = "none";
                }, 6000);
            }, 1500);
        });
    }
});
