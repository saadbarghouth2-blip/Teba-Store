# EmailJS Templates

- `admin-notification.html`: القالب الذي يصل إلى بريد الإدارة عند وصول طلب جديد من الموقع.
- `auto-reply.html`: قالب الرد التلقائي الذي يصل إلى العميل بعد إرسال الطلب.

ملاحظات سريعة:
- القالب الإداري يمكن استخدامه مع `template_qhcke04`.
- الرد التلقائي يفضَّل له `Template ID` منفصل داخل EmailJS ثم ربطه كـ `Linked Auto-Reply Template`.
- لو أردت أن يعمل الرد التلقائي، اجعل `To Email` فيه = `{{customer_email}}`.
