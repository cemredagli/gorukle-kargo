document.addEventListener("DOMContentLoaded", () => {
    const addressInput = document.getElementById("addressInput");
    const checkBtn = document.getElementById("checkBtn");
    const deliveryDayEl = document.getElementById("deliveryDay");
    const deliveryMetaEl = document.querySelector(".delivery-meta");
    const cleanAddressEl = document.getElementById("cleanAddress");
    const verifiedTextEl = document.querySelector(".verified-pill span");

    // Minel'in kurallarına göre kısaltmalar
    const abbreviations = {
        "mh": "Mahallesi", "mah": "Mahallesi", "mahalesi": "Mahallesi",
        "sk": "Sokak", "sok": "Sokak",
        "cd": "Caddesi", "cad": "Caddesi",
        "blv": "Bulvarı",
        "apt": "Apartmanı",
        "no": "No:", "n:": "No:",
        "k": "Kat:", "k:": "Kat:",
        "d": "Daire:", "d:": "Daire:",
        "pş": "Paşa", "ps": "Paşa"
    };

    // Minel'in kurallarına göre yazım düzeltmeleri
    const spellingFixes = {
        "nilufer": "Nilüfer", "nil.": "Nilüfer", "nil": "Nilüfer", "nlfr": "Nilüfer",
        "osm.gazi": "Osmangazi", "osmangzi": "Osmangazi", "osmangazi": "Osmangazi",
        "yildirim": "Yıldırım", "yldrm": "Yıldırım", "yıldırım": "Yıldırım",
        "mdnya": "Mudanya", "mudanya": "Mudanya",
        "gmlk": "Gemlik", "gemlik": "Gemlik",
        "inegol": "İnegöl", "inegöl": "İnegöl",
        "brs": "Bursa", "bursa": "Bursa",
        "gorukle": "Görükle", "görükle": "Görükle",
        "ozluce": "Özlüce", "özlüce": "Özlüce",
        "besevler": "Beşevler", "beşevler": "Beşevler",
        "ertugrul": "Ertuğrul", "ertuğrul": "Ertuğrul",
        "soganli": "Soğanlı", "soğanlı": "Soğanlı",
        "demirtaspasa": "Demirtaşpaşa", "demirtaşpaşa": "Demirtaşpaşa",
        "halitpasa": "Halitpaşa", "halitpaşa": "Halitpaşa",
        "100.yil": "Yüzüncüyıl", "100.yıl": "Yüzüncüyıl"
    };

    // Mahalleden ilçe bulma ve tahmini teslim süresi (iş günü)
    const mahalleToIlce = {
        "Görükle": "Nilüfer", "Özlüce": "Nilüfer", "Beşevler": "Nilüfer",
        "Ataevler": "Nilüfer", "İhsaniye": "Nilüfer", "Fethiye": "Nilüfer",
        "Karaman": "Nilüfer", "Konak": "Nilüfer", "Ertuğrul": "Nilüfer",
        "Balat": "Nilüfer", "Çamlıca": "Nilüfer", "Yüzüncüyıl": "Nilüfer",
        "Altınşehir": "Nilüfer", "Odunluk": "Nilüfer", "Kültür": "Nilüfer",
        "Soğanlı": "Osmangazi", "Hamitler": "Osmangazi", "Demirtaşpaşa": "Osmangazi",
        "Çekirge": "Osmangazi", "Emek": "Osmangazi",
        "Millet": "Yıldırım", "Yavuzselim": "Yıldırım", "Mimarsinan": "Yıldırım", "Duaçınarı": "Yıldırım",
        "Halitpaşa": "Mudanya",
        "Cumhuriyet": "Gemlik", "Manastır": "Gemlik",
        "Alanyurt": "İnegöl"
    };

    const ilceDeliveryDays = {
        "Nilüfer": 1,
        "Osmangazi": 1,
        "Yıldırım": 2,
        "Mudanya": 2,
        "Gemlik": 2,
        "İnegöl": 3
    };

    function cleanTurkishLower(text) {
        return text
            .replace(/I/g, "ı")
            .replace(/İ/g, "i")
            .toLowerCase();
    }

    function capitalizeTurkish(word) {
        if (!word) return "";
        const first = word[0];
        const upperFirst = first === "i" ? "İ" : first === "ı" ? "I" : first.toUpperCase();
        return upperFirst + word.slice(1);
    }

    function processAddress(raw) {
        // 1. Türkçe küçük harf
        let text = cleanTurkishLower(raw);

        // 2. Virgül, parantez ve "/" işaretlerini boşluğa çevir
        text = text.replace(/[,()\/]/g, " ");

        // 3. Bitişik yazılanları ayır (12.sk -> 12. sk, no4 -> no 4, k:3 -> k: 3)
        text = text.replace(/(\d+)\.(sk|sok|cd|cad|mh|mah)/g, "$1. $2");
        text = text.replace(/(\d+)(sk|sok|cd|cad|mh|mah)/g, "$1 $2");
        text = text.replace(/\b(no|k|d):?(\d+)/g, "$1: $2");
        text = text.replace(/\s+/g, " ").trim();

        const tokens = text.split(" ");
        let detectedIlce = "";
        let detectedMahalle = "";
        let hasBursa = false;

        const cleanedTokens = tokens.map(token => {
            const pure = token.replace(/\.$/, "");
            if (spellingFixes[token]) {
                const fixed = spellingFixes[token];
                if (fixed === "Bursa") hasBursa = true;
                if (ilceDeliveryDays[fixed]) detectedIlce = fixed;
                if (mahalleToIlce[fixed]) detectedMahalle = fixed;
                return fixed;
            }
            if (spellingFixes[pure]) {
                const fixed = spellingFixes[pure];
                if (fixed === "Bursa") hasBursa = true;
                if (ilceDeliveryDays[fixed]) detectedIlce = fixed;
                if (mahalleToIlce[fixed]) detectedMahalle = fixed;
                return fixed;
            }
            if (abbreviations[token]) return abbreviations[token];
            if (abbreviations[pure]) return abbreviations[pure];
            return capitalizeTurkish(token);
        });

        // 6. İlçe yazılmamışsa mahalleden bul
        if (!detectedIlce && detectedMahalle && mahalleToIlce[detectedMahalle]) {
            detectedIlce = mahalleToIlce[detectedMahalle];
        }

        let finalAddress = cleanedTokens.join(" ").replace(/\s+:/g, ":");
        if (detectedIlce && !finalAddress.includes(detectedIlce)) {
            finalAddress += `, ${detectedIlce}`;
        }
        if (!hasBursa && !finalAddress.includes("Bursa")) {
            finalAddress += " / Bursa";
        }

        const days = ilceDeliveryDays[detectedIlce] || 2;
        const today = new Date();
        today.setDate(today.getDate() + days);
        const gunAdi = today.toLocaleDateString("tr-TR", { weekday: "long" });
        const tarihStr = today.toLocaleDateString("tr-TR", { day: "numeric", month: "long" });

        const dayLabel = days === 1 ? `Yarın (${capitalizeTurkish(gunAdi)})` : `${days} İş Günü (${capitalizeTurkish(gunAdi)})`;

        return {
            clean: finalAddress,
            dayLabel,
            meta: `${tarihStr} • Tahmini ${days} İş Günü • ${detectedIlce || "Bursa"} Şube Dağıtım`,
            confidence: detectedIlce ? 98 : 85
        };
    }

    checkBtn.addEventListener("click", () => {
        const raw = addressInput.value.trim();
        if (!raw) {
            cleanAddressEl.textContent = "Lütfen önce bir teslimat adresi girin.";
            deliveryDayEl.textContent = "—";
            return;
        }
        const result = processAddress(raw);
        cleanAddressEl.textContent = result.clean;
        deliveryDayEl.textContent = result.dayLabel;
        deliveryMetaEl.textContent = result.meta;
        verifiedTextEl.textContent = `Doğrulandı %${result.confidence}`;
    });
});
