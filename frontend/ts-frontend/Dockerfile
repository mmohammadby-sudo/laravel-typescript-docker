FROM node:20-alpine

WORKDIR /app

# نسخ ملفات الـ package أولاً لتسريع البناء
COPY package.json package-lock.json ./

# تثبيت المكتبات (هذا هو السطر المفقود تأثيره)
RUN npm install

# نسخ بقية الملفات
COPY . .

EXPOSE 5173

# تشغيل السيرفر مع السماح بالاتصال الخارجي
CMD ["npm", "run", "dev", "--", "--host"]