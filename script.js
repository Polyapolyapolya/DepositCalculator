document.addEventListener('DOMContentLoaded', function () {

  const depositSlider = document.getElementById('depositSlider');
  const depositValue = document.getElementById('depositValue');
  const rateInput = document.getElementById('rate');
  const termInput = document.getElementById('term');
  const capitalizationToggle = document.getElementById('capitalization');
  const capitalizationLabel = document.getElementById('capitalizationLabel');
  const capitalizationOptions = document.getElementById('capitalizationOptions');
  const capPeriodSelect = document.getElementById('capPeriod');
  const calculateBtn = document.getElementById('calculateBtn');
  const resultBox = document.getElementById('result');

  // Элементы результата
  const initialAmountEl = document.getElementById('initialAmount');
  const earnedPercentEl = document.getElementById('earnedPercent');
  const finalAmountEl = document.getElementById('finalAmount');

  // Обновление отображения суммы при движении ползунка
  depositSlider.addEventListener('input', function () {
    const value = parseInt(this.value).toLocaleString('ru-RU');
    depositValue.textContent = `${value} ₽`;
  });

  // Переключение отображения опций капитализации
  capitalizationToggle.addEventListener('change', function () {
    if (this.checked) {
      capitalizationLabel.textContent = 'С капитализацией';
      capitalizationOptions.style.display = 'block';
    } else {
      capitalizationLabel.textContent = 'Без капитализации';
      capitalizationOptions.style.display = 'none';
    }
  });

  // Расчёт
  calculateBtn.addEventListener('click', function () {
    const P = parseFloat(depositSlider.value);
    const I = parseFloat(rateInput.value);
    const t = parseInt(termInput.value);
    const K = 365; // дней в году
    let S = 0; // начисленные проценты
    let finalAmount = P;

    if (capitalizationToggle.checked) {
      // Сложные проценты — капитализация
      const period = parseInt(capPeriodSelect.value);
      let currentAmount = P;
      let totalDays = 0;

      while (totalDays + period <= t) {
        const interest = (currentAmount * I * period / K) / 100;
        currentAmount += interest;
        totalDays += period;
      }

      // Остаток дней без капитализации
      if (totalDays < t) {
        const remainingDays = t - totalDays;
        const interest = (currentAmount * I * remainingDays / K) / 100;
        currentAmount += interest;
      }

      S = currentAmount - P;
      finalAmount = currentAmount;

    } else {
      // Простые проценты
      S = (P * I * t / K) / 100;
      finalAmount = P + S;
    }

    // Форматирование чисел
    const formatter = new Intl.NumberFormat('ru-RU', {
      style: 'currency',
      currency: 'RUB',
      minimumFractionDigits: 2
    });

    initialAmountEl.textContent = formatter.format(P);
    earnedPercentEl.textContent = formatter.format(S);
    finalAmountEl.textContent = formatter.format(finalAmount);

    // Показываем блок с результатом
    resultBox.style.display = 'block';
  });

});