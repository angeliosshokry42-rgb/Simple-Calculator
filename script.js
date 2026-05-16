// جلب شاشة العرض من الـ HTML باستخدام الـ ID
let display = document.getElementById('display');

/**
 * إضافة الأرقام أو العمليات الحسابية إلى الشاشة
 * @param {string} val - القيمة المراد إضافتها (رقم أو رمز)
 */
function appendValue(val) {
    display.value += val;
}

/**
 * مسح الشاشة بالكامل عند الضغط على زر (C)
 */
function clearDisplay() {
    display.value = '';
}

/**
 * حذف آخر رقم فقط عند الضغط على زر الحذف (⌫)
 */
function deleteLast() {
    display.value = display.value.slice(0, -1);
}

/**
 * حساب الناتج النهائي عند الضغط على زر (=)
 */
function calculate() {
    try {
        // التأكد من أن الشاشة ليست فارغة قبل الحساب
        if (display.value !== "") {
            // دالة eval تقوم بحساب النص الرياضي تلقائياً
            display.value = eval(display.value);
        }
    } catch (error) {
        // في حال كتابة عملية غير صحيحة (مثل رقمين وراء بعض) يظهر خطأ
        display.value = 'Error';
    }
}