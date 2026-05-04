const meals = [
  {
    key: "lunch",
    label: "昼食",
    time: document.querySelector("#lunchTime"),
    text: document.querySelector("#lunchText"),
    skipped: document.querySelector("#lunchSkipped"),
    block: document.querySelector("#lunchSkipped").closest(".meal-block"),
    color: "#496f9f",
    fallbackSize: 3.1,
  },
  {
    key: "snack",
    label: "間食",
    time: document.querySelector("#snackTime"),
    text: document.querySelector("#snackText"),
    skipped: document.querySelector("#snackSkipped"),
    block: document.querySelector("#snackSkipped").closest(".meal-block"),
    color: "#c7973a",
    fallbackSize: 1.1,
  },
];

const appetiteMultipliers = {
  slow: 1.15,
  normal: 1,
  fast: 0.86,
};

const foodDictionary = [
  { name: "ラーメン", words: ["ラーメン"], category: "脂質多めの主食", score: 4.2 },
  { name: "カレー", words: ["カレー"], category: "脂質多めの主食", score: 4.0 },
  { name: "丼もの", words: ["丼", "牛丼", "親子丼", "カツ丼"], category: "主食多め", score: 3.8 },
  { name: "揚げ物", words: ["揚げ", "唐揚げ", "フライ", "天ぷら"], category: "脂質多め", score: 3.4 },
  { name: "焼肉", words: ["焼肉", "ステーキ"], category: "たんぱく質と脂質", score: 3.6 },
  { name: "ピザ", words: ["ピザ"], category: "脂質多めの主食", score: 3.7 },
  { name: "おにぎり", words: ["おにぎり"], category: "主食", score: 1.9 },
  { name: "ごはん", words: ["ごはん", "ご飯", "米", "ライス"], category: "主食", score: 2.2 },
  { name: "パン", words: ["パン", "トースト"], category: "主食", score: 1.9 },
  { name: "クロワッサン", words: ["クロワッサン"], category: "脂質多めの主食", score: 2.7 },
  { name: "パスタ", words: ["パスタ", "スパゲッティ"], category: "主食", score: 3.0 },
  { name: "麺類", words: ["うどん", "そば"], category: "主食", score: 2.3 },
  { name: "餅", words: ["餅", "もち"], category: "主食", score: 2.5 },
  { name: "肉", words: ["肉", "ハンバーグ", "ソーセージ"], category: "たんぱく質", score: 2.2 },
  { name: "魚", words: ["魚", "鮭", "サバ", "まぐろ", "ツナ"], category: "たんぱく質", score: 1.9 },
  { name: "卵", words: ["卵", "たまご", "玉子", "オムレツ"], category: "たんぱく質", score: 1.3 },
  { name: "大豆食品", words: ["豆腐", "納豆"], category: "たんぱく質", score: 1.3 },
  { name: "乳製品", words: ["チーズ", "ヨーグルト"], category: "乳製品", score: 1.1 },
  { name: "野菜", words: ["野菜", "サラダ"], category: "軽め", score: 0.7 },
  { name: "汁物", words: ["味噌汁", "みそ汁", "スープ"], category: "軽め", score: 0.6 },
  { name: "果物", words: ["果物", "フルーツ", "バナナ", "りんご"], category: "軽め", score: 0.9 },
  { name: "チョコ", words: ["チョコ", "チョコレート"], category: "甘い間食", score: 1.2 },
  { name: "ケーキ", words: ["ケーキ"], category: "甘い間食", score: 1.8 },
  { name: "マカロン", words: ["マカロン"], category: "甘い間食", score: 1.0 },
  { name: "アイス", words: ["アイス"], category: "甘い間食", score: 1.4 },
  { name: "クッキー", words: ["クッキー", "ビスケット"], category: "甘い間食", score: 1.2 },
  { name: "チップス", words: ["トルティーヤチップス", "ポテトチップス", "チップス"], category: "脂質多めの間食", score: 1.8 },
  { name: "飲み物", words: ["ジュース", "カフェラテ", "ラテ", "ミルクティー"], category: "飲み物", score: 0.9 },
  { name: "スイーツ", words: ["スイーツ", "お菓子", "菓子", "甘いもの", "デザート"], category: "甘い間食", score: 1.5 },
  { name: "しょっぱい菓子", words: ["しょっぱい菓子", "スナック菓子", "スナック"], category: "脂質多めの間食", score: 1.7 },
  { name: "甘い飲み物", words: ["甘い飲み物"], category: "飲み物", score: 0.9 },
  { name: "軽食", words: ["軽食"], category: "軽めの主食", score: 1.8 },
  { name: "ナッツ", words: ["ナッツ", "アーモンド", "くるみ"], category: "脂質多めの間食", score: 1.6 },
  { name: "プロテイン", words: ["プロテイン"], category: "たんぱく質", score: 1.2 },
];

const japaneseNumberMap = {
  一: 1,
  二: 2,
  三: 3,
  四: 4,
  五: 5,
  六: 6,
  七: 7,
  八: 8,
  九: 9,
};

const form = document.querySelector("#mealForm");
const resetButton = document.querySelector("#resetButton");
const predictionTime = document.querySelector("#predictionTime");
const confidenceText = document.querySelector("#confidenceText");
const fullnessScore = document.querySelector("#fullnessScore");
const dinnerHint = document.querySelector("#dinnerHint");
const reasonList = document.querySelector("#reasonList");
const timeline = document.querySelector("#timeline");
const appetiteLevel = document.querySelector("#appetiteLevel");
const stepsInput = document.querySelector("#stepsInput");
const exerciseInput = document.querySelector("#exerciseInput");
const sittingInput = document.querySelector("#sittingInput");
const stepsValue = document.querySelector("#stepsValue");
const exerciseValue = document.querySelector("#exerciseValue");
const sittingValue = document.querySelector("#sittingValue");
const sittingLabels = ["低め", "普通", "高め"];
const foodToggles = document.querySelectorAll(".food-toggle");

function toMinutes(value) {
  const [hours, minutes] = value.split(":").map(Number);
  return hours * 60 + minutes;
}

function formatTime(totalMinutes) {
  const minutesInDay = 24 * 60;
  const normalized = ((Math.round(totalMinutes / 5) * 5) % minutesInDay + minutesInDay) % minutesInDay;
  const hours = Math.floor(normalized / 60).toString().padStart(2, "0");
  const minutes = (normalized % 60).toString().padStart(2, "0");
  return `${hours}:${minutes}`;
}

function parseQuantityNear(text, index) {
  const nearby = text.slice(Math.max(0, index - 8), index + 16);
  const numberMatch = nearby.match(/(\d+(?:\.\d+)?)\s*(個|こ|枚|本|杯|皿|つ|切れ|袋|パック)?/);
  if (numberMatch) return Math.min(5, Math.max(0.4, Number(numberMatch[1])));

  const japaneseMatch = nearby.match(/([一二三四五六七八九])\s*(個|こ|枚|本|杯|皿|つ|切れ|袋|パック)/);
  if (japaneseMatch) return japaneseNumberMap[japaneseMatch[1]];

  if (/半分|1\/2|半/.test(nearby)) return 0.5;
  if (/少し|ちょっと|小さめ|軽め/.test(nearby)) return 0.65;
  if (/大盛|大きめ|多め|たくさん|いっぱい|がっつり/.test(nearby)) return 1.45;
  return 1;
}

function getWholeTextQuantityMultiplier(text) {
  let multiplier = 1;
  if (/少し|ちょっと|小さめ|軽め/.test(text)) multiplier *= 0.8;
  if (/半分|1\/2/.test(text)) multiplier *= 0.65;
  if (/大盛|大きめ|多め|たくさん|いっぱい|がっつり|満腹/.test(text)) multiplier *= 1.25;
  return multiplier;
}

function analyzeMealText(text, fallbackSize) {
  const normalized = text.replace(/\s+/g, "");
  if (!normalized) {
    return {
      size: fallbackSize,
      matchedFoods: [],
      usedFallback: true,
    };
  }

  const matchedFoods = [];
  const matchedScore = foodDictionary.reduce((total, item) => {
    const matchedWord = item.words.find((word) => normalized.includes(word));
    if (!matchedWord) return total;

    const index = normalized.indexOf(matchedWord);
    const quantity = parseQuantityNear(normalized, index);
    const score = item.score * quantity;
    matchedFoods.push({
      name: item.name,
      category: item.category,
      quantity,
      score,
    });
    return total + score;
  }, 0);

  const commaCount = (text.match(/[、,]/g) || []).length;
  const lengthScore = Math.min(normalized.length / 18, 2.4);
  const fallbackBase = matchedFoods.length ? 0.4 : fallbackSize;
  const wholeTextMultiplier = getWholeTextQuantityMultiplier(normalized);
  const rawSize = (fallbackBase + matchedScore + commaCount * 0.25 + lengthScore * 0.45) * wholeTextMultiplier;

  return {
    size: Math.max(0.6, Math.min(10, rawSize)),
    matchedFoods,
    usedFallback: matchedFoods.length === 0,
  };
}

function getDictionaryFood(name) {
  return foodDictionary.find((item) => item.name === name);
}

function getSelectedFoods(meal) {
  return [...meal.block.querySelectorAll(".food-toggle")]
    .map((button) => {
      const quantity = Number(button.dataset.quantity || 0);
      const item = getDictionaryFood(button.dataset.food);
      if (!quantity || !item) return null;

      return {
        name: item.name,
        category: item.category,
        quantity,
        score: item.score * quantity,
      };
    })
    .filter(Boolean);
}

function analyzeMeal(meal) {
  const textAnalysis = analyzeMealText(meal.text.value, meal.fallbackSize);
  const selectedFoods = getSelectedFoods(meal);

  if (!selectedFoods.length) return textAnalysis;

  const selectedScore = selectedFoods.reduce((total, food) => total + food.score, 0);
  const textScore = textAnalysis.usedFallback ? 0 : textAnalysis.size;
  const size = Math.max(0.6, Math.min(10, 0.4 + selectedScore + textScore * 0.7));

  return {
    size,
    matchedFoods: [...selectedFoods, ...textAnalysis.matchedFoods],
    usedFallback: false,
  };
}

function getMealCurve(meal) {
  const analysis = analyzeMeal(meal);
  const minutes = toMinutes(meal.time.value);
  const digestionHours = (2.3 + analysis.size * 0.48) * appetiteMultipliers[appetiteLevel.value];
  return {
    ...meal,
    size: analysis.size,
    analysis,
    minutes,
    emptyAt: minutes + digestionHours * 60,
  };
}

function syncSkippedInputs() {
  meals.forEach((meal) => {
    meal.time.disabled = meal.skipped.checked;
    meal.text.disabled = meal.skipped.checked;
    meal.block.querySelectorAll(".food-toggle").forEach((button) => {
      button.disabled = meal.skipped.checked;
    });
    meal.time.closest("label").classList.toggle("is-disabled", meal.skipped.checked);
    meal.text.closest("label").classList.toggle("is-disabled", meal.skipped.checked);
    meal.block.querySelector(".food-picker").classList.toggle("is-disabled", meal.skipped.checked);
  });
}

function getActivityProfile() {
  const steps = Number(stepsInput.value);
  const exerciseMinutes = Number(exerciseInput.value);
  const sitting = Number(sittingInput.value);
  const stepsScore = (steps - 6000) / 1000;
  const exerciseScore = exerciseMinutes / 12;
  const sittingPenalty = (sitting - 1) * 2.4;
  const score = stepsScore + exerciseScore - sittingPenalty;
  const shift = Math.max(-75, Math.min(110, score * 8));

  return {
    steps,
    exerciseMinutes,
    sitting,
    score,
    shift,
  };
}

function updateActivityLabels(profile = getActivityProfile()) {
  stepsValue.textContent = `${profile.steps.toLocaleString("ja-JP")}歩`;
  exerciseValue.textContent = `${profile.exerciseMinutes}分`;
  sittingValue.textContent = sittingLabels[profile.sitting];
}

function calculatePrediction() {
  syncSkippedInputs();

  const eatenMeals = meals.filter((meal) => !meal.skipped.checked);
  if (eatenMeals.length === 0) {
    predictionTime.textContent = "--:--";
    confidenceText.textContent = "食事が入力されていないため、予測できません。";
    fullnessScore.textContent = "0 / 100";
    dinnerHint.textContent = "判定なし";
    timeline.innerHTML = "";
    reasonList.innerHTML = "<li>昼食・間食のどちらかを食べた扱いにすると予測します。</li>";
    updateActivityLabels();
    return;
  }

  const curves = eatenMeals.map(getMealCurve).sort((a, b) => a.minutes - b.minutes);
  const latestMeal = curves.reduce((latest, meal) => (meal.minutes > latest.minutes ? meal : latest), curves[0]);
  const activityProfile = getActivityProfile();
  const activityShift = activityProfile.shift;
  const prediction = latestMeal.emptyAt - activityShift;
  const dinnerStart = 18 * 60;
  const deltaFromDinner = prediction - dinnerStart;
  const filledInputs = curves.filter((meal) => meal.analysis.matchedFoods.length || meal.text.value.trim()).length;
  const confidence = filledInputs >= 2 ? "選択内容からの予測" : "内容が少ないため標準量を多めに使用";

  predictionTime.textContent = formatTime(prediction);
  confidenceText.textContent = `${latestMeal.label}の影響が一番強そうです。${confidence}です。`;
  fullnessScore.textContent = `${Math.min(100, Math.round(latestMeal.size * 10))} / 100`;

  if (deltaFromDinner < -45) {
    dinnerHint.textContent = "18時前に空腹";
  } else if (deltaFromDinner <= 45) {
    dinnerHint.textContent = "18時頃が良さそう";
  } else {
    dinnerHint.textContent = `${Math.round(deltaFromDinner / 5) * 5}分遅め`;
  }

  renderTimeline(curves);
  updateActivityLabels(activityProfile);
  renderReasons(curves, prediction, activityProfile);
}

function renderTimeline(curves) {
  timeline.innerHTML = curves
    .map((meal) => {
      const width = Math.max(14, Math.min(100, (meal.size / 8.5) * 100));
      return `
        <div class="timeline-row">
          <b>${meal.label}</b>
          <div class="track" style="--fill: ${width}%; --bar-color: ${meal.color}">
            <span></span>
          </div>
          <small>${formatTime(meal.emptyAt)}</small>
        </div>
      `;
    })
    .join("");
}

function renderReasons(curves, prediction, activityProfile) {
  const latest = curves[curves.length - 1];
  const heaviest = curves.reduce((top, meal) => (meal.size > top.size ? meal : top), curves[0]);
  const activityShift = activityProfile.shift;
  const detectedText = heaviest.analysis.matchedFoods.length
    ? heaviest.analysis.matchedFoods
        .slice(0, 3)
        .map((food) => `${food.name}${food.quantity !== 1 ? `×${food.quantity}` : ""}`)
        .join("、")
    : "食品辞書にない内容";
  const dictionaryText = heaviest.analysis.matchedFoods.length
    ? `${heaviest.label}では「${detectedText}」を検出し、量も含めて重さを見積もりました。`
    : `${heaviest.label}は食品辞書で細かく判定できなかったため、文字量と標準量から控えめに見積もりました。`;
  const activityText =
    activityShift > 5
      ? `歩数${activityProfile.steps.toLocaleString("ja-JP")}歩、運動${activityProfile.exerciseMinutes}分として、予測を少し早めました。`
      : activityShift < -5
        ? `座りっぱなし度が${sittingLabels[activityProfile.sitting]}なので、予測を少し遅めました。`
        : "活動量は標準に近いものとして計算しています。";

  const reasons = [
    `${latest.label}が最後の食事なので、${formatTime(latest.emptyAt)}前後まで満腹感が残る想定です。`,
    dictionaryText,
    `${heaviest.label}の内容が一番重めに見えるため、消化時間を長めに見ています。`,
    activityText,
    `家の夕食が18:00なら、${formatTime(prediction)}前後に食べ始めると無理が少なそうです。`,
  ];

  reasonList.innerHTML = reasons.map((reason) => `<li>${reason}</li>`).join("");
}

form.addEventListener("input", calculatePrediction);
foodToggles.forEach((button) => {
  button.dataset.label = button.textContent;
  button.dataset.quantity = "0";
  button.setAttribute("aria-pressed", "false");
  button.addEventListener("click", () => {
    const nextQuantity = (Number(button.dataset.quantity) + 1) % 4;
    button.dataset.quantity = String(nextQuantity);
    button.classList.toggle("is-selected", nextQuantity > 0);
    button.setAttribute("aria-pressed", String(nextQuantity > 0));
    button.textContent = nextQuantity > 1 ? `${button.dataset.label} ×${nextQuantity}` : button.dataset.label;
    calculatePrediction();
  });
});

resetButton.addEventListener("click", () => {
  meals[0].time.value = "12:30";
  meals[0].text.value = "";
  meals[0].skipped.checked = false;
  meals[1].time.value = "15:30";
  meals[1].text.value = "";
  meals[1].skipped.checked = false;
  stepsInput.value = "6000";
  exerciseInput.value = "20";
  sittingInput.value = "1";
  appetiteLevel.value = "normal";
  foodToggles.forEach((button) => {
    button.dataset.quantity = "0";
    button.classList.remove("is-selected");
    button.setAttribute("aria-pressed", "false");
    button.textContent = button.dataset.label;
  });
  calculatePrediction();
});

calculatePrediction();
