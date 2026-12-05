(function () {
  const DB_NAME = "kojin_joho_quiz_media_v1";
  const STORE_NAME = "images";
  const API_KEY_STORAGE = "kojin_joho_gemini_api_key";

  // ===== IndexedDB で大容量の過去問写真を安全に保存 =====
  function openDb() {
    return new Promise((resolve, reject) => {
      if (!window.indexedDB) {
        return reject(new Error("IndexedDB unavailable"));
      }
      const req = indexedDB.open(DB_NAME, 1);
      req.onupgradeneeded = () => {
        const db = req.result;
        if (!db.objectStoreNames.contains(STORE_NAME)) {
          db.createObjectStore(STORE_NAME);
        }
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    });
  }

  async function saveImage(id, dataUrl) {
    try {
      const db = await openDb();
      await new Promise((resolve, reject) => {
        const tx = db.transaction(STORE_NAME, "readwrite");
        tx.objectStore(STORE_NAME).put(dataUrl, id);
        tx.oncomplete = () => resolve();
        tx.onerror = () => reject(tx.error);
      });
      return id;
    } catch (e) {
      // フォールバック：IndexedDB不可時はそのままdataUrlを返す
      console.warn("IndexedDB save fallback:", e);
      return dataUrl;
    }
  }

  async function getImage(idOrDataUrl) {
    if (!idOrDataUrl) return null;
    if (String(idOrDataUrl).startsWith("data:")) return idOrDataUrl;
    try {
      const db = await openDb();
      return await new Promise((resolve, reject) => {
        const tx = db.transaction(STORE_NAME, "readonly");
        const req = tx.objectStore(STORE_NAME).get(idOrDataUrl);
        req.onsuccess = () => resolve(req.result || null);
        req.onerror = () => reject(req.error);
      });
    } catch (e) {
      return null;
    }
  }

  async function deleteImage(idOrDataUrl) {
    if (!idOrDataUrl || String(idOrDataUrl).startsWith("data:")) return;
    try {
      const db = await openDb();
      await new Promise((resolve, reject) => {
        const tx = db.transaction(STORE_NAME, "readwrite");
        tx.objectStore(STORE_NAME).delete(idOrDataUrl);
        tx.oncomplete = () => resolve();
        tx.onerror = () => reject(tx.error);
      });
    } catch (e) {
      // ignore
    }
  }

  // ===== Canvas でスマホ撮影写真を軽量リサイズ＆JPEG圧縮 =====
  function compressImageFile(file, maxSide = 1400, quality = 0.82) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onerror = () => reject(new Error("画像の読み込みに失敗しました"));
      reader.onload = () => {
        const img = new Image();
        img.onerror = () => reject(new Error("画像形式を解釈できませんでした"));
        img.onload = () => {
          let w = img.naturalWidth || img.width;
          let h = img.naturalHeight || img.height;
          if (w > maxSide || h > maxSide) {
            if (w >= h) {
              h = Math.round((h * maxSide) / w);
              w = maxSide;
            } else {
              w = Math.round((w * maxSide) / h);
              h = maxSide;
            }
          }
          const canvas = document.createElement("canvas");
          canvas.width = w;
          canvas.height = h;
          const ctx = canvas.getContext("2d");
          ctx.fillStyle = "#ffffff";
          ctx.fillRect(0, 0, w, h);
          ctx.drawImage(img, 0, 0, w, h);
          const dataUrl = canvas.toDataURL("image/jpeg", quality);
          resolve({
            dataUrl,
            base64: dataUrl.split(",")[1],
            mimeType: "image/jpeg",
            width: w,
            height: h
          });
        };
        img.src = String(reader.result);
      };
      reader.readAsDataURL(file);
    });
  }

  // ===== テキストから問題文・4選択肢・正解・解説を自動分割 =====
  function parseRawQuestionText(rawText) {
    const text = String(rawText || "")
      .replace(/\r\n/g, "\n")
      .replace(/[ \t]+/g, " ")
      .trim();

    if (!text) {
      return { stem: "", choices: ["", "", "", ""], answerIndex: 0, explanation: "" };
    }

    // 正解・解説セクションの切り出し
    let bodyPart = text;
    let explanation = "";
    let answerIndex = 0;

    const expMatch = text.match(/(?:^|\n)\s*(?:【?\s*(?:解説|解答・解説|ポイント)\s*】?)\s*[:：]?\s*([\s\S]+)$/);
    if (expMatch) {
      explanation = expMatch[1].trim();
      bodyPart = text.slice(0, expMatch.index).trim();
    }

    const ansMatch = text.match(/(?:正解|解答|答え)\s*[:：]?\s*([アイウエ1-4１-４①-④A-Da-d])/);
    if (ansMatch) {
      const ch = ansMatch[1];
      if ("ア1１①Aa".includes(ch)) answerIndex = 0;
      else if ("イ2２②Bb".includes(ch)) answerIndex = 1;
      else if ("ウ3３③Cc".includes(ch)) answerIndex = 2;
      else if ("エ4４④Dd".includes(ch)) answerIndex = 3;
      // 本文末尾に正解行があれば除く
      bodyPart = bodyPart.replace(/(?:^|\n)\s*(?:【?\s*(?:正解|解答|答え)\s*】?)\s*[:：]?[^\n]*$/m, "").trim();
    }

    // 4択の選択肢マーカーを検出（ア/イ/ウ/エ、1/2/3/4、①〜④、A〜D）
    const markerPatterns = [
      /(?:^|\n)\s*[ア]\s*[.．、:：)）\s]/,
      /(?:^|\n)\s*[①]\s*/,
      /(?:^|\n)\s*[(（]?[1１][)）\.．、:：\s]/,
      /(?:^|\n)\s*[(（]?[AＡ][)）\.．、:：\s]/
    ];

    let stem = bodyPart;
    let choices = ["", "", "", ""];

    const splitters = [
      { regex: /(?:^|\n)\s*([アイウエ])\s*[.．、:：)）]?\s+/g, order: ["ア", "イ", "ウ", "エ"] },
      { regex: /(?:^|\n)\s*([①②③④])\s*/g, order: ["①", "②", "③", "④"] },
      { regex: /(?:^|\n)\s*[(（]?([1-4１-４])[)）\.．、:：]\s*/g, order: ["1", "2", "3", "4"] },
      { regex: /(?:^|\n)\s*[(（]?([A-DＡ-Ｄ])[)）\.．、:：]\s*/g, order: ["A", "B", "C", "D"] }
    ];

    for (const sp of splitters) {
      const matches = [];
      let m;
      sp.regex.lastIndex = 0;
      while ((m = sp.regex.exec(bodyPart)) !== null) {
        const normalized = m[1].replace(/[１-４Ａ-Ｄ]/g, (c) => String.fromCharCode(c.charCodeAt(0) - 0xfee0));
        if (sp.order.includes(normalized)) {
          matches.push({ idx: m.index, end: m.index + m[0].length, label: normalized });
        }
      }
      if (matches.length >= 2) {
        // 最初の選択肢開始前を問題文とする
        stem = bodyPart.slice(0, matches[0].idx).trim();
        const extracted = [];
        for (let i = 0; i < matches.length && extracted.length < 4; i++) {
          const start = matches[i].end;
          const end = i + 1 < matches.length ? matches[i + 1].idx : bodyPart.length;
          extracted.push(bodyPart.slice(start, end).replace(/\n+/g, " ").trim());
        }
        while (extracted.length < 4) extracted.push("");
        choices = extracted.slice(0, 4);
        break;
      }
    }

    // マーカーが見つからなかった場合、改行区切りで5行以上あれば先頭を問題文・次4行を選択肢に仮割り当て
    if (choices.every((c) => !c)) {
      const lines = bodyPart.split("\n").map((l) => l.trim()).filter(Boolean);
      if (lines.length >= 5) {
        stem = lines.slice(0, lines.length - 4).join("\n");
        choices = lines.slice(-4);
      }
    }

    // 課題Ⅰ/Ⅱの簡易自動推定
    const part2Hints = /セキュリティ|ランサムウェア|ウイルス|マルウェア|暗号|公開鍵|ファイアウォール|WAF|IDS|IPS|EDR|バックアップ|UPS|シュレッダー|クリアデスク|入退室|Pマーク|プライバシーマーク|ISMS|JIS Q 15001|SQLインジェクション|XSS|フィッシング|多要素認証|ログ|NTP/;
    const guessedPart = part2Hints.test(text) ? "part2" : "part1";

    return { stem, choices, answerIndex, explanation, part: guessedPart };
  }

  // ===== Gemini Vision API で写真から複数問を構造化抽出 =====
  function getApiKey() {
    try {
      return localStorage.getItem(API_KEY_STORAGE) || "";
    } catch (e) {
      return "";
    }
  }

  function setApiKey(key) {
    try {
      const trimmed = String(key || "").trim();
      if (trimmed) localStorage.setItem(API_KEY_STORAGE, trimmed);
      else localStorage.removeItem(API_KEY_STORAGE);
    } catch (e) {
      // ignore
    }
  }

  async function extractQuestionsWithGemini(compressedImages, apiKey, modelName = "gemini-2.5-flash") {
    if (!apiKey) {
      throw new Error("Gemini APIキーを入力してください。");
    }
    if (!compressedImages || compressedImages.length === 0) {
      throw new Error("画像を選択してください。");
    }

    const promptText = `あなたは個人情報保護士認定試験の専門講師です。
添付された過去問題集の写真（複数枚の場合は問題ページと解答・解説ページなど）を読み取り、写っている問題をすべて構造化JSON配列として抽出してください。

出力ルール：
- 必ずJSON配列（[...]）のみを出力し、前後の説明文やマークダウン装飾は書かないでください。
- 各要素は以下のスキーマにしてください：
  {
    "part": "part1" または "part2"（個人情報保護法・マイナンバー法は "part1"、安全管理措置・情報セキュリティ・Pマーク・オフィス/システム対策は "part2"）,
    "category": 次の9つから最も近い1つを選択：
      part1: "法体系・用語の定義", "取得・利用目的・適正管理", "第三者提供・委託・越境移転", "開示請求・加工情報・罰則", "マイナンバー法"
      part2: "脅威と情報セキュリティ基礎", "組織的・人的安全管理とマネジメント", "オフィスセキュリティ（物理的対策）", "情報システムセキュリティ（技術的対策）",
    "frequency": 2 または 3,
    "stem": "問題文（問番号は除き自然な日本語で）",
    "choices": ["選択肢1", "選択肢2", "選択肢3", "選択肢4"],
    "answerIndex": 正解のインデックス（0〜3の整数。写真に解答が写っていない場合は法律・セキュリティ知識に基づき最も適切な正解を推定）,
    "explanation": "なぜその選択肢が正解（または不適切）なのかの簡潔で分かりやすい解説",
    "choiceNotes": ["○/× 各選択肢の短い解説1", "2", "3", "4"],
    "tip": "試験で狙われるひっかけ・暗記ポイント（1文）",
    "lawRef": "根拠条文や関連規格（例：個人情報保護法 第26条、JIS Q 15001 等）"
  }
- 写真の選択肢がア〜エ、1〜4、①〜④などの場合は、先頭の記号（「ア.」「①」等）を取り除いて choices に格納してください。
- 選択肢が4つ未満の場合は、写っている分だけ入れてください。`;

    const parts = [{ text: promptText }];
    compressedImages.forEach((img) => {
      parts.push({
        inline_data: {
          mime_type: img.mimeType || "image/jpeg",
          data: img.base64
        }
      });
    });

    const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(modelName)}:generateContent?key=${encodeURIComponent(apiKey)}`;
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        contents: [{ parts }],
        generationConfig: {
          temperature: 0.1,
          responseMimeType: "application/json"
        }
      })
    });

    if (!res.ok) {
      let detail = `HTTP ${res.status}`;
      try {
        const errJson = await res.json();
        if (errJson.error && errJson.error.message) detail = errJson.error.message;
      } catch (e) {}
      throw new Error(`Gemini APIエラー: ${detail}`);
    }

    const data = await res.json();
    const text = data?.candidates?.[0]?.content?.parts?.map((p) => p.text || "").join("") || "";
    const cleaned = text.replace(/^```json\s*/i, "").replace(/```$/i, "").trim();

    let parsed;
    try {
      parsed = JSON.parse(cleaned);
    } catch (e) {
      const m = cleaned.match(/\[[\s\S]*\]/);
      if (!m) throw new Error("AIの出力をJSONとして読み取れませんでした。もう一度お試しください。");
      parsed = JSON.parse(m[0]);
    }

    if (!Array.isArray(parsed) || parsed.length === 0) {
      throw new Error("写真から問題を検出できませんでした。文字がはっきり写る写真でお試しください。");
    }

    return parsed.map((q) => ({
      part: q.part === "part2" ? "part2" : "part1",
      category: q.category || (q.part === "part2" ? "脅威と情報セキュリティ基礎" : "法体系・用語の定義"),
      frequency: q.frequency || 2,
      stem: String(q.stem || "").trim(),
      choices: Array.isArray(q.choices) ? q.choices.map((c) => String(c).trim()).slice(0, 4) : ["", "", "", ""],
      answerIndex: typeof q.answerIndex === "number" && q.answerIndex >= 0 && q.answerIndex <= 3 ? q.answerIndex : 0,
      explanation: String(q.explanation || "").trim(),
      choiceNotes: Array.isArray(q.choiceNotes) ? q.choiceNotes.map((c) => String(c).trim()) : [],
      tip: String(q.tip || "").trim(),
      lawRef: String(q.lawRef || "写真取り込み過去問").trim()
    }));
  }

  // ===== ブラウザ内OCR（Tesseract.js を必要時のみ遅延読み込み） =====
  function loadTesseract() {
    if (window.Tesseract) return Promise.resolve(window.Tesseract);
    return new Promise((resolve, reject) => {
      const script = document.createElement("script");
      script.src = "https://cdn.jsdelivr.net/npm/tesseract.js@5/dist/tesseract.min.js";
      script.async = true;
      script.onload = () => {
        if (window.Tesseract) resolve(window.Tesseract);
        else reject(new Error("OCRライブラリの初期化に失敗しました"));
      };
      script.onerror = () =>
        reject(new Error("OCRライブラリの読み込みに失敗しました（オンライン環境でお試しいただくか、スマホのテキスト認識コピーを貼り付けてください）"));
      document.head.appendChild(script);
    });
  }

  async function runBrowserOcr(dataUrl, onProgress) {
    const Tesseract = await loadTesseract();
    const res = await Tesseract.recognize(dataUrl, "jpn", {
      logger: (m) => {
        if (onProgress && m.status) {
          const pct = typeof m.progress === "number" ? Math.round(m.progress * 100) : null;
          onProgress(m.status, pct);
        }
      }
    });
    return (res && res.data && res.data.text ? res.data.text : "").trim();
  }

  window.PhotoImporter = {
    saveImage,
    getImage,
    deleteImage,
    compressImageFile,
    parseRawQuestionText,
    getApiKey,
    setApiKey,
    extractQuestionsWithGemini,
    runBrowserOcr
  };
})();
