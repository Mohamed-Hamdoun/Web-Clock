let is24Hour = true;

function updateClock() {

  let now = new Date();

  let hours = now.getHours();
  let minutes = now.getMinutes();
  let seconds = now.getSeconds();

  let session = "";

  // نظام 12 ساعة
  if (!is24Hour) {

    session = hours >= 12 ? " PM" : " AM";

    hours = hours % 12 || 12;
  }

  // إضافة صفر لو الرقم صغير
  hours = String(hours).padStart(2, '0');
  minutes = String(minutes).padStart(2, '0');
  seconds = String(seconds).padStart(2, '0');

  // عرض الوقت
  document.getElementById("clock").innerHTML =
    `${hours}:${minutes}:${seconds}${session}`;

  // عرض التاريخ
  let options = {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  };

  document.getElementById("date").innerHTML =
    now.toLocaleDateString('en-US', options);
}

// تحديث كل ثانية
setInterval(updateClock, 1000);

updateClock();


// تغيير 12 / 24
function toggleFormat() {

  is24Hour = !is24Hour;

  updateClock();
}


// تعديل الوقت يدوي
function changeTime() {

  let newHour = prompt("ادخل الساعة:");
  let newMinute = prompt("ادخل الدقائق:");
  let newSecond = prompt("ادخل الثواني:");

  if (
    newHour !== null &&
    newMinute !== null &&
    newSecond !== null
  ) {

    document.getElementById("clock").innerHTML =
      `${String(newHour).padStart(2, '0')}:` +
      `${String(newMinute).padStart(2, '0')}:` +
      `${String(newSecond).padStart(2, '0')}`;
  }
}